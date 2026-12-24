import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { Course } from '../../../models/course.model';
import { Education } from '../../../models/education.model';
import { ProfessionalExperience } from '../../../models/professional-experience.model';
import { Project } from '../../../models/project.model';
import { Publication } from '../../../models/publication.model';
import { RevealDirective } from '../../directives/reveal.directive';
import { DurationPipe, MonthYearPipe } from '../../pipes/profile.pipes';
import { PreferencesService } from '../../services/preferences.service';
import { BasecallingSignalComponent } from '../basecalling-signal/basecalling-signal.component';
import { SkillIconComponent } from '../skill-icon/skill-icon.component';

@Component({
  selector: 'presentation-card',
  templateUrl: 'presentation-card.component.html',
  styleUrls: ['./presentation-card.component.scss'],
  standalone: true,
  imports: [CommonModule, TranslatePipe, RevealDirective, MonthYearPipe, DurationPipe, SkillIconComponent, BasecallingSignalComponent]
})
export class PresentationCardComponent {

  readonly lang = inject(PreferencesService).language;

  @Input() education?: Education;
  @Input() professionalExperience?: ProfessionalExperience;
  @Input() course?: Course;
  @Input() project?: Project;
  @Input() publication?: Publication;
  @Input() viewType?: 'education' | 'professionalExperience' | 'course' | 'project' | 'publication';
  @Input() featured = false;
  @Input() order = 0;

  opened = false;

  open(dialog: HTMLDialogElement): void {
    this.opened = true;
    dialog.showModal();
  }

  closeOnBackdrop(event: MouseEvent, dialog: HTMLDialogElement): void {
    if (event.target === dialog) {
      dialog.close();
    }
  }
}
