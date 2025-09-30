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

    // Check URL query parameter first (highest priority - from OAuth redirect)
    const urlParams = new URLSearchParams(window.location.search);
    const urlLang = urlParams.get('lang');

    if (urlLang) {
      console.log('🔗 Language from URL parameter:', urlLang);
      // URL parameter takes highest priority
      this.translate.use(urlLang);
      this.translationService.switchLanguage(urlLang);
      
      // Remove the lang parameter from URL to keep it clean
      urlParams.delete('lang');
      const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
      window.history.replaceState({}, '', newUrl);
      return;
    }

    // Fallback to cookie
    const langCookie = document.cookie
      .split('; ')
      .find(row => row.startsWith('.LangSelection='));

    const langCode = langCookie
      ? decodeURIComponent(langCookie.split('=')[1]).match(/c=([a-zA-Z-]+)/)?.[1]
      : null;

    if (langCode) {
      // Cookie language takes precedence - update both TranslateService and localStorage
      this.translate.use(langCode);
      this.translationService.switchLanguage(langCode);
    } else {
      // No cookie - use localStorage if available, otherwise fallback
      const storedLang = localStorage.getItem('selectedLang');
      const finalLangCode = storedLang || this.fallbackLang;
      this.translate.use(finalLangCode);
      this.translationService.setLanguageOnly(finalLangCode);
    }
  }
}
