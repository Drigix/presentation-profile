import {Component, Input} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {Language} from '../../../models/language.model';

@Component({
  selector: 'language-presentation-card-component',
  templateUrl: 'language-presentation-card.component.html',
  styleUrls: ['./language-presentation-card.component.scss'],
  standalone: true,
  imports: [TranslatePipe]
})
export class LanguagePresentationCardComponent {

  @Input() language?: Language;

}
