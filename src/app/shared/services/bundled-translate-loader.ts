import { Injectable } from '@angular/core';
import { TranslateLoader, TranslationObject } from '@ngx-translate/core';
import { Observable, of } from 'rxjs';
import en from '../../../assets/i18n/en.json';
import pl from '../../../assets/i18n/pl.json';

@Injectable()
export class BundledTranslateLoader implements TranslateLoader {

  getTranslation(lang: string): Observable<TranslationObject> {
    return of(lang === 'en' ? en : pl);
  }
}
