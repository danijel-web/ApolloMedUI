import { Component, Inject, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AuthService } from './services/auth/auth.service';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { LanguageService } from '@shared/services/language.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent implements OnInit {

  private languageService = inject(LanguageService);
  private authService: AuthService = inject(AuthService);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  private titleService: Title = inject(Title);

  async ngOnInit(): Promise<void> {

    this.titleService.setTitle('Apollo Med | Client');

    if (isPlatformBrowser(this.platformId)) {

      await this.authService.initializeAuth();
      this.languageService.initLanguageFromCookie();
    }
  }
}