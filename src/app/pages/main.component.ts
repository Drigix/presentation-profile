import {Component, Input} from '@angular/core';
import {Profile} from '../models/profile.model';
import {Skill, SkillLevel, SkillUsage} from '../models/skill.model';
import {COMMON_IMPORTS, CUSTOM_COMPONENTS} from '../shared/component-imports';
import {SkillHelper} from '../shared/helpers/skill.helper';

@Component({
  selector: 'main-view',
  templateUrl: 'main.component.html',
  standalone: true,
  styleUrls: ['./main.component.scss'],
  imports: [COMMON_IMPORTS, CUSTOM_COMPONENTS]
})
export class MainComponent {

  readonly levels: SkillLevel[] = ['strong', 'good', 'basic'];

  selectedSkill?: Skill;
  skillUsages: SkillUsage[] = [];

  @Input()
  set profile(profile: Profile | undefined) {
    this._profile = profile;
    const firstSkill = profile?.skillGroupByCategory?.[0].skills?.[0];
    if (firstSkill) {
      this.onSkillSelect(firstSkill);
    }
  }

  get profile(): Profile | undefined {
    return this._profile;
  }

  private _profile?: Profile;

  onSkillSelect(skill: Skill): void {
    this.selectedSkill = skill;
    this.skillUsages = SkillHelper.getUsages(skill.code!, this._profile!);
  }
}
