import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth/auth.service';
import { MatMenuModule } from '@angular/material/menu';
import { RouterModule, RouterOutlet } from '@angular/router';
import { MatSidenavModule } from '@angular/material/sidenav';
import { SidenavComponent } from '../sidenav/sidenav.component';
import { MatDividerModule } from '@angular/material/divider'; // Import MatDividerModule
import { MainService } from '../../services/main/main.service';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatMenuModule,
    MatSidenavModule,
    SidenavComponent,
    MatDividerModule ,
    
  
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  languages = [
    { code: 'en', label: 'English', flag: 'https://flagcdn.com/gb.svg' },
    { code: 'fi', label: 'Suomi', flag: 'https://flagcdn.com/fi.svg' }
  ];

  constructor(
    private mainService: MainService,
    public translate: TranslateService // <-- make public for template access
  ) {}
  
  private authService: AuthService = inject(AuthService);

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get userName(): string {
    return this.authService.getUserName() ?? "User";
  }

  logout(): void {
    this.authService.logout();
  }
  changeLanguage(lang: string) {
    this.translate.use(lang); // <-- switch language
  }
  toggleSidenav(): void {
    this.mainService.toggleSidenav(); // Use the service to toggle the state
  }
}