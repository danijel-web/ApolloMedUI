import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth/auth.service';
import { SharedUiModule } from '../../shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';
import { TranslationService } from '@shared/services/translation.service';
import { RouterLink } from '@angular/router';
import { AppInputComponent } from '../../shared/components/app-input/app-input.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
    TranslateModule,
    MatMenuModule,
    RouterLink,
    AppInputComponent
  ],
  templateUrl: './header.component.html'
})
export class HeaderComponent {

  private authService: AuthService = inject(AuthService);
  constructor(private translationService: TranslationService ){}

  get languages() {
    return this.translationService.getLanguages();
  }

  get selectedLang(): string {
    return this.translationService.getCurrentLang();
  }

  get currentFlag(): string {
    console.log("flag", this.translationService.getCurrentFlag())
    return this.translationService.getCurrentFlag();
  }

  switchLanguage(langCode: string): void {
    this.translationService.switchLanguage(langCode);
  }

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get userName(): string {
    return this.authService.getUserName() ?? 'User';
  }

  logout(): void {
    this.authService.logout();
  }

  goToProfile(): void {
    console.log('Navigating to profile...');
  }

  goToSettings(): void {
    console.log('Navigating to settings...');
  }

  logoClick() {
    localStorage.setItem('lastMenuValue', '');
    localStorage.setItem('menuShow', 'true');
    localStorage.setItem('iconShow', 'false');
  }
}
