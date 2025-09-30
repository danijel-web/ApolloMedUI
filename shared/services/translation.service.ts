import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateService } from '@ngx-translate/core';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {

  private defaultLang = 'fi';
  private supportedLanguages = [
    { code: 'en', label: 'English', flag: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS22aB2z-OoNp8WxYNynZh2X3sy7V6zVsRCYw&s' },
    { code: 'fi', label: 'Suomi', flag: 'https://flagpedia.net/data/flags/w1600/fi.png' }
  ];

  selectedLang: string = this.defaultLang;

  constructor(
    private translate: TranslateService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    if (isPlatformBrowser(this.platformId)) {
      console.log('🍪 All cookies:', document.cookie);
      console.log('🔗 Full URL:', window.location.href);
      console.log('🔗 URL hash:', window.location.hash);
      console.log('📦 localStorage selectedLang:', localStorage.getItem('selectedLang'));

      // PRIORITY 1: Check URL hash fragment (survives OAuth redirects)
      const hash = window.location.hash;
      console.log('🔍 Checking hash for language...');
      if (hash && hash.includes('lang=')) {
        const match = hash.match(/lang=([a-zA-Z-]+)/);
        if (match) {
          const hashLang = match[1];
          console.log('✅ TranslationService - Language from URL hash:', hashLang);
          this.selectedLang = hashLang;
          localStorage.setItem('selectedLang', hashLang);
          this.translate.use(hashLang);
          
          // Clean up hash
          window.location.hash = '';
          return;
        }
      } else {
        console.log('⚠️ No language in hash');
      }

      // PRIORITY 2: Check URL query parameter
      const urlParams = new URLSearchParams(window.location.search);
      const urlLang = urlParams.get('lang');

      if (urlLang) {
        console.log('🔗 TranslationService - Language from URL parameter:', urlLang);
        this.selectedLang = urlLang;
        localStorage.setItem('selectedLang', urlLang);
        this.translate.use(urlLang);
        
        // Clean up URL
        urlParams.delete('lang');
        const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '');
        window.history.replaceState({}, '', newUrl);
        return;
      }

      // Fallback: Check IdentityServer cookie (may not work cross-origin)
      const langCookie = document.cookie
        .split('; ')
        .find(row => row.startsWith('.LangSelection='));

      const cookieLangCode = langCookie
        ? decodeURIComponent(langCookie.split('=')[1]).match(/c=([a-zA-Z-]+)/)?.[1]
        : null;
      
      console.log('🌐 TranslationService - .LangSelection cookie found:', langCookie);
      console.log('🌐 TranslationService - Extracted language:', cookieLangCode);

      if (cookieLangCode) {
        const validCookieLang = this.supportedLanguages.find(lang => lang.code === cookieLangCode)?.code;
        if (validCookieLang) {
          this.selectedLang = validCookieLang;
          localStorage.setItem('selectedLang', validCookieLang);
          console.log('✅ Using cookie language:', validCookieLang);
        } else {
          this.selectedLang = this.defaultLang;
          console.log('⚠️ Invalid cookie language, using default:', this.defaultLang);
        }
      } else {
        console.log('⚠️ No language cookie found, checking localStorage');
        const storedLang = localStorage.getItem('selectedLang');
        const validLang = this.supportedLanguages.find(lang => lang.code === storedLang)?.code;

        if (validLang) {
          this.selectedLang = validLang;
          console.log('📦 Using localStorage language:', validLang);
        } else {
          this.selectedLang = this.defaultLang;
          localStorage.setItem('selectedLang', this.defaultLang);
          console.log('🔄 Using default language:', this.defaultLang);
        }
      }

      console.log('🎯 Final language set to:', this.selectedLang);
      this.translate.use(this.selectedLang);

    } else {
      this.translate.use(this.defaultLang);
    }
  }

  getLanguages() {
    return this.supportedLanguages;
  }

  getCurrentLang(): string {
    return this.selectedLang;
  }

  getCurrentFlag(): string {
    const selected = this.supportedLanguages.find(lang => lang.code === this.selectedLang);
    return selected ? selected.flag : this.supportedLanguages.find(lang => lang.code === this.defaultLang)?.flag || this.supportedLanguages[0].flag;
  }

  switchLanguage(langCode: string): void {
    this.selectedLang = langCode;
    this.translate.use(langCode);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('selectedLang', langCode);
      
      const cookieValue = `c=${langCode}|uic=${langCode}`;
      const expires = new Date();
      expires.setFullYear(expires.getFullYear() + 1); // 1 year expiry
      document.cookie = `.LangSelection=${encodeURIComponent(cookieValue)}; expires=${expires.toUTCString()}; path=/; SameSite=Lax`;
    }
  }

  setLanguageOnly(langCode: string): void {
    this.selectedLang = langCode;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('selectedLang', langCode);
    }
  }
}
