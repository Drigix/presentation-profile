import {CommonModule} from '@angular/common';
import {TranslatePipe} from '@ngx-translate/core';
import {LanguagePresentationCardComponent} from './components/language-presentation-card/language-presentation-card.component';
import {LanguageSelectComponent} from './components/language-select/language-select.component';
import {PresentationCardComponent} from './components/presentation-card/presentation-card.component';
import {SkillIconComponent} from './components/skill-icon/skill-icon.component';
import {SkillPresentationCardComponent} from './components/skill-presentation-card/skill-presentation-card.component';
import {RevealDirective} from './directives/reveal.directive';
import {ScrollToDirective} from './directives/scroll-to.directive';
import {DurationPipe, MonthYearPipe, PluralPipe} from './pipes/profile.pipes';

export const COMMON_IMPORTS =
  [CommonModule, TranslatePipe, RevealDirective, ScrollToDirective, MonthYearPipe, DurationPipe, PluralPipe];

export const SKILL_COMPONENTS = [SkillIconComponent];

export const CUSTOM_COMPONENTS = [PresentationCardComponent, SkillPresentationCardComponent, LanguagePresentationCardComponent];

export const LANGUAGE_COMPONENTS = [LanguageSelectComponent];
