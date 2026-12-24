import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Profile } from '../../../models/profile.model';
import { ScrollToDirective } from '../../directives/scroll-to.directive';
import { MonthYearPipe } from '../../pipes/profile.pipes';
import { PreferencesService } from '../../services/preferences.service';

interface Bar {
  anchor: string;
  label: string;
  start: Date;
  end?: Date;
  left: number;
  width: number;
}

const DAY = 86_400_000;
const CERTIFICATE_GROUP_DAYS = 100;

@Component({
  selector: 'career-timeline',
  templateUrl: './career-timeline.component.html',
  styleUrl: './career-timeline.component.scss',
  imports: [TranslatePipe, ScrollToDirective, MonthYearPipe],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CareerTimelineComponent {

  readonly profile = input.required<Profile>();
  readonly lang = inject(PreferencesService).language;

  private readonly now = new Date();

  private readonly from = computed(() =>
    Math.min(...[...this.profile().education!, ...this.profile().professionalExperiences!].map(item => item.startDate!.getTime())));

  readonly work = computed(() => this.profile().professionalExperiences!
    .map(item => this.bar(item.id!, item.shortPlace!, item.startDate!, item.endDate)).reverse());

  readonly study = computed(() => this.profile().education!
    .map(item => this.bar(item.id!, item.shortTitle!, item.startDate!, item.endDate)).reverse());

  readonly certificates = computed(() => {
    const dates = this.profile().courses!.map(course => course.date!).sort((a, b) => a.getTime() - b.getTime());
    const groups: { date: Date; count: number; left: number }[] = [];
    for (const date of dates) {
      const last = groups.at(-1);
      if (last && date.getTime() - last.date.getTime() < CERTIFICATE_GROUP_DAYS * DAY) {
        last.count++;
      } else {
        groups.push({ date, count: 1, left: this.position(date) });
      }
    }
    return groups;
  });

  readonly years = computed(() => {
    const first = new Date(this.from()).getFullYear() + 1;
    const count = this.now.getFullYear() - first + 1;
    return Array.from({ length: count }, (_, i) => first + i)
      .map(year => ({ year, left: this.position(new Date(year, 0, 1)) }))
      .filter(tick => tick.left < 91);
  });

  private bar(anchor: string, label: string, start: Date, end?: Date): Bar {
    const left = this.position(start);
    return { anchor, label, start, end, left, width: this.position(end ?? this.now) - left };
  }

  private position(date: Date): number {
    return (date.getTime() - this.from()) / (this.now.getTime() - this.from()) * 100;
  }
}
