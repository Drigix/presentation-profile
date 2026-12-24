import {TestBed} from '@angular/core/testing';
import {App} from './app';
import {appConfig} from './app.config';
import {CONST_SKILLS} from './models/skill.const';
import {ProfileHelper} from './shared/helpers/profile.helper';
import {SkillHelper} from './shared/helpers/skill.helper';
import {PreferencesService} from './shared/services/preferences.service';
import {DateUtils} from './shared/utils/date.utils';
import en from '../assets/i18n/en.json';
import pl from '../assets/i18n/pl.json';

function render() {
  const fixture = TestBed.createComponent(App);
  fixture.detectChanges();
  return {fixture, page: fixture.nativeElement as HTMLElement};
}

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({imports: [App], providers: appConfig.providers}).compileComponents();
  });

  afterEach(() => localStorage.clear());

  it('shows the name and every section', () => {
    const {page} = render();
    expect(page.querySelector('h1')?.textContent).toContain('Michał Ławinski');
    for (const id of ['experience', 'skills', 'projects', 'publications', 'education', 'certificates', 'about', 'contact']) {
      expect(page.querySelector(`#${id}`)).withContext(id).not.toBeNull();
    }
  });

  it('has a target for every in-page link', () => {
    const {page} = render();
    const links = Array.from(page.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'));
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      const id = link.getAttribute('href')!.slice(1);
      expect(page.querySelector(`[id="${id}"]`)).withContext(id).not.toBeNull();
    }
  });

  it('leaves no untranslated key in either language', () => {
    const {fixture, page} = render();
    for (const language of ['pl', 'en'] as const) {
      TestBed.inject(PreferencesService).setLanguage(language);
      fixture.detectChanges();
      expect(document.documentElement.lang).toBe(language);
      const keys = Object.keys(pl).join('|');
      expect(page.innerHTML).not.toMatch(new RegExp(`[>"]\\s*(${keys})\\.[a-zA-Z.]+\\d*\\s*[<"]`));
    }
  });

  it('shows where the picked technology was used', () => {
    const {fixture, page} = render();
    const kafka = Array.from(page.querySelectorAll<HTMLButtonElement>('.chip')).find(chip => chip.textContent!.includes('Kafka'))!;
    kafka.click();
    fixture.detectChanges();
    expect(kafka.getAttribute('aria-pressed')).toBe('true');
    expect(page.querySelector('.usage')!.textContent).toContain('ENTE');
  });
});

describe('profile data', () => {
  const profile = ProfileHelper.buildProfile();

  it('backs every skill with at least one place it was used', () => {
    for (const skill of CONST_SKILLS) {
      expect(SkillHelper.getUsages(skill.code!, profile).length).withContext(skill.code!).toBeGreaterThan(0);
    }
  });

  it('puts every skill in exactly one group', () => {
    const grouped = profile.skillGroupByCategory!.flatMap(group => group.skills!.map(skill => skill.code!));
    expect(grouped.sort()).toEqual(CONST_SKILLS.map(skill => skill.code!).sort());
  });

  it('keeps both translation files in step', () => {
    // Polski ma więcej form liczby mnogiej, więc few/many pomijamy.
    const keys = (node: object, path = ''): string[] => Object.entries(node).flatMap(([key, value]) =>
      typeof value === 'object' ? keys(value, `${path}${key}.`) : /^(few|many)$/.test(key) ? [] : [`${path}${key}`]);
    expect(keys(pl).sort()).toEqual(keys(en).sort());
  });

  it('counts only completed years', () => {
    expect(DateUtils.fullYearsSince(new Date(2022, 5, 1), new Date(2026, 4, 31))).toBe(3);
    expect(DateUtils.fullYearsSince(new Date(2022, 5, 1), new Date(2026, 5, 1))).toBe(4);
  });
});
