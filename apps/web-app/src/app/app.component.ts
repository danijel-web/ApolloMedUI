import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { AuthService } from './services/auth/auth.service';
import { RouterOutlet } from '@angular/router';
import { NgIf, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  title = 'web-app';
  private authService: AuthService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get userName(): string {
    return this.authService.getUserName() ?? "No username";
  }
  async ngOnInit(): Promise<void> {
    // Reverting to initializing here as APP_INITIALIZER proved problematic
    console.log('AppComponent ngOnInit');
    if (isPlatformBrowser(this.platformId)) {
       console.log('AppComponent ngOnInit - Running in browser, attempting auth init...');
       await this.authService.initializeAuth(); // RESTORED
       console.log('AppComponent ngOnInit - Auth init attempt finished.');
    }
  }
  logout(): void {
    this.authService.logout();
  }
}