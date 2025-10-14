import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { SharedUiModule } from '../../shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TranslationService } from '@shared/services/translation.service';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SharedUiModule,
    TranslateModule,
    MatMenuModule,
    MatInputModule,
    MatFormFieldModule,
    RouterLink,
  ],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {
  private authService: AuthService = inject(AuthService);
  
  constructor(
    private translationService: TranslationService,
    private router: Router
  ) {}

  // Search modal properties
  isSearchModalOpen: boolean = false;
  currentSearchTerm: string = '';

  get languages() {
    return this.translationService.getLanguages();
  }

  get selectedLang(): string {
    return this.translationService.getCurrentLang();
  }

  get currentFlag(): string {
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

  // Search functionality methods
  onSearchInputClick() {
    this.isSearchModalOpen = true;
  }

  onSearchInputChange(value: string) {
    this.currentSearchTerm = value;
  }

  onCloseSearchModal() {
    this.isSearchModalOpen = false;
  }

}
