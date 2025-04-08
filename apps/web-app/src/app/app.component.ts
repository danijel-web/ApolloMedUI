import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { AuthService } from './services/auth/auth.service';
import { RouterOutlet } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent implements OnInit {

  private authService: AuthService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  private titleService: Title = inject(Title);

  async ngOnInit(): Promise<void> {
    this.titleService.setTitle('Apollo Med | Client');

    if (isPlatformBrowser(this.platformId)) {
       await this.authService.initializeAuth(); 
    }
  }
}