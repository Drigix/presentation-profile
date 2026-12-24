import {Component, inject} from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {ContactComponent} from './layouts/contact/contact.component';
import {MenuComponent} from './layouts/menu/menu-component';
import {NavbarComponent} from './layouts/navbar/navbar.component';
import {MainComponent} from './pages/main.component';
import {ScrollToDirective} from './shared/directives/scroll-to.directive';
import {ProfileHelper} from './shared/helpers/profile.helper';
import {PreferencesService} from './shared/services/preferences.service';

@Component({
  selector: 'app-root',
  imports: [TranslatePipe, ScrollToDirective, MenuComponent, NavbarComponent, MainComponent, ContactComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  readonly profile = ProfileHelper.buildProfile();

  constructor() {
    inject(PreferencesService).init();
  }
}
