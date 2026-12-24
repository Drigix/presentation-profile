import {ChangeDetectionStrategy, Component, input} from '@angular/core';
import {Skill} from '../../../models/skill.model';

@Component({
  selector: 'skill-icon',
  template: `
    @if (skill().img; as img) {
      <img [src]="img" alt="" width="18" height="18">
    } @else {
      <i class="pi {{ skill().icon }}" aria-hidden="true"></i>
    }
  `,
  styles: `
    :host { display: inline-grid; place-items: center; flex: none; width: 26px; height: 26px; border-radius: 6px; background: #fff; color: #1d6b57; }
    img { width: 18px; height: 18px; object-fit: contain; }
    i { font-size: 15px; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class SkillIconComponent {
  readonly skill = input.required<Skill>();
}
