import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private fallbackLang = 'fi';

  constructor(
    private translate: TranslateService,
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

    this.translate.use(langCode || this.fallbackLang);
  }
}
