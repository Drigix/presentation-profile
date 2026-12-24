import {Component, inject} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {AppLanguage, PreferencesService} from '../../services/preferences.service';

@Component({
  selector: 'language-select',
  templateUrl: 'language-select.component.html',
  styleUrls: ['./language-select.component.scss'],
  standalone: true,
  imports: [TranslatePipe]
})
export class LanguageSelectComponent {

  readonly preferences = inject(PreferencesService);
  readonly languages: AppLanguage[] = ['pl', 'en'];
}
