import { inject, Pipe, PipeTransform } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { DateUtils } from '../utils/date.utils';

function plural(translate: TranslateService, key: string, n: number, lang: string): string {
  return translate.instant(`${key}.${new Intl.PluralRules(lang).select(n)}`, { n });
}

@Pipe({ name: 'plural', pure: false })
export class PluralPipe implements PipeTransform {
  private readonly translate = inject(TranslateService);

  transform(n: number, key: string, lang: string): string {
    return plural(this.translate, key, n, lang);
  }
}

@Pipe({ name: 'monthYear' })
export class MonthYearPipe implements PipeTransform {
  transform(date: Date, lang: string): string {
    return DateUtils.monthYear(date, lang);
  }
}

@Pipe({ name: 'duration', pure: false })
export class DurationPipe implements PipeTransform {
  private readonly translate = inject(TranslateService);

  transform(start: Date, end: Date | undefined, lang: string): string {
    const months = DateUtils.monthsBetween(start, end ?? new Date());
    const years = Math.floor(months / 12);
    const rest = months % 12;
    return [
      years ? plural(this.translate, 'duration.y', years, lang) : '',
      rest ? plural(this.translate, 'duration.m', rest, lang) : ''
    ].filter(Boolean).join(' ');
  }
}
