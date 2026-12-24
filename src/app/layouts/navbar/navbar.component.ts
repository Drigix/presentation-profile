import {Component, inject, Input} from '@angular/core';
import {Profile} from '../../models/profile.model';
import {COMMON_IMPORTS} from '../../shared/component-imports';
import {CareerTimelineComponent} from '../../shared/components/career-timeline/career-timeline.component';
import {PreferencesService} from '../../shared/services/preferences.service';
import {DateUtils} from '../../shared/utils/date.utils';

@Component({
  selector: 'navbar',
  templateUrl: 'navbar.component.html',
  standalone: true,
  imports: [COMMON_IMPORTS, CareerTimelineComponent],
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent {

  @Input() profile?: Profile;

  readonly lang = inject(PreferencesService).language;

  get yearsOfExperience(): number {
    const starts = this.profile!.professionalExperiences!.map(item => item.startDate!.getTime());
    return DateUtils.fullYearsSince(new Date(Math.min(...starts)));
  }
}
