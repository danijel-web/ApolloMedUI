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
      const storedLang = localStorage.getItem('selectedLang');
      const validLang = this.supportedLanguages.find(lang => lang.code === storedLang)?.code;

      if (validLang) {
        this.selectedLang = validLang;
      } else {
        this.selectedLang = this.defaultLang;
        localStorage.setItem('selectedLang', this.defaultLang); // ?? Save it immediately on first visit
      }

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
    console.log("selectedLang", this.selectedLang)
    const selected = this.supportedLanguages.find(lang => lang.code === this.selectedLang);
    console.log("selected", selected);
    return selected ? selected.flag : this.supportedLanguages.find(lang => lang.code === this.defaultLang)?.flag || this.supportedLanguages[0].flag;
  }

  switchLanguage(langCode: string): void {
    this.selectedLang = langCode;
    this.translate.use(langCode);

    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('selectedLang', langCode);
    }
  }

  setLanguageOnly(langCode: string): void {
    this.selectedLang = langCode;
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem('selectedLang', langCode);
    }
  }
}
