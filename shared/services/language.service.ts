import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';
import { TranslationService } from './translation.service';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private fallbackLang = 'fi';

  constructor(
    private translate: TranslateService,
    private translationService: TranslationService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  initLanguageFromCookie(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const langCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('.LangSelection='));

    const langCode = langCookie
      ? decodeURIComponent(langCookie.split('=')[1]).match(/c=([a-zA-Z-]+)/)?.[1]
      : null;

    const finalLangCode = langCode || this.fallbackLang;
    this.translate.use(finalLangCode);
    
    // Also update the TranslationService to keep the flag in sync
    this.translationService.setLanguageOnly(finalLangCode);
  }
}
