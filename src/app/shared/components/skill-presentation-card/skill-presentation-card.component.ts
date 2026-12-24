import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Skill, SkillUsage } from '../../../models/skill.model';
import { RevealDirective } from '../../directives/reveal.directive';
import { ScrollToDirective } from '../../directives/scroll-to.directive';
import { SkillHelper } from '../../helpers/skill.helper';
import { SkillIconComponent } from '../skill-icon/skill-icon.component';

@Component({
  selector: 'skill-presentation-card',
  templateUrl: 'skill-presentation-card.component.html',
  styleUrls: ['./skill-presentation-card.component.scss'],
  standalone: true,
  imports: [TranslatePipe, SkillIconComponent, RevealDirective, ScrollToDirective]
})
export class SkillPresentationCardComponent {

  readonly level = SkillHelper.getLevel;
  readonly kindIcon = { work: 'pi-briefcase', project: 'pi-code', publication: 'pi-book', study: 'pi-graduation-cap', course: 'pi-verified' };

  @Input() title?: string;
  @Input() skills?: Skill[] = [];
  @Input() selectedSkill?: Skill;
  @Input() mainSkill?: Skill;
  @Input() usages?: SkillUsage[] = [];
  @Input() type?: 'all' | 'main' = 'all';

  @Output() skillSelect = new EventEmitter<Skill>();
}
