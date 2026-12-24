import {registerLocaleData} from '@angular/common';
import localePl from '@angular/common/locales/pl';
import {ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection} from '@angular/core';
import {provideTranslateLoader, provideTranslateService} from '@ngx-translate/core';
import {BundledTranslateLoader} from './shared/services/bundled-translate-loader';

registerLocaleData(localePl);

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({eventCoalescing: true}),
    provideTranslateService({
      fallbackLang: 'pl',
      loader: provideTranslateLoader(BundledTranslateLoader)
    })
  ]
};
