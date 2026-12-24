import { DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { TranslateService } from '@ngx-translate/core';

export type AppLanguage = 'pl' | 'en';
export type AppTheme = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class PreferencesService {

  private readonly document = inject(DOCUMENT);
  private readonly translate = inject(TranslateService);
  private readonly title = inject(Title);

  readonly language = signal<AppLanguage>(this.initialLanguage());
  readonly theme = signal<AppTheme>(this.initialTheme());

  init(): void {
    this.applyLanguage(this.language());
  }

  setLanguage(language: AppLanguage): void {
    this.language.set(language);
    this.write('lang', language);
    this.applyLanguage(language);
  }

  toggleTheme(): void {
    const theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(theme);
    this.write('theme', theme);
    this.document.documentElement.dataset['theme'] = theme;
  }

  private applyLanguage(language: AppLanguage): void {
    this.document.documentElement.lang = language;
    this.translate.use(language).subscribe(() => this.title.setTitle(this.translate.instant('meta.title')));
  }

  private initialLanguage(): AppLanguage {
    const saved = this.read('lang');
    if (saved === 'pl' || saved === 'en') {
      return saved;
    }
    return navigator.language.toLowerCase().startsWith('pl') ? 'pl' : 'en';
  }

  private initialTheme(): AppTheme {
    const forced = this.document.documentElement.dataset['theme'];
    if (forced === 'dark' || forced === 'light') {
      return forced;
    }
    return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private read(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private write(key: string, value: string): void {
    try {
      localStorage.setItem(key, value);
    } catch {
    }
  }
}
