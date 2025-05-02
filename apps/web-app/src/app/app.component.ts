import { Component, Inject, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AuthService } from './services/auth/auth.service';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { TranslationService } from '@shared/services/translation.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent implements OnInit {

  private authService: AuthService = inject(AuthService);
  private titleService: Title = inject(Title);
  private translationService: TranslationService = inject(TranslationService);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  async ngOnInit(): Promise<void> {
    this.titleService.setTitle('Apollo Med | Client');
    if (isPlatformBrowser(this.platformId)) {
      await this.authService.initializeAuth();
    }
  }
}