import { Component, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './services/auth/auth.service';
import { Title } from '@angular/platform-browser';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `<router-outlet></router-outlet>`,
})
export class AppComponent implements OnInit{
  
  private authService: AuthService = inject(AuthService);
  private platformId = inject(PLATFORM_ID);
  private titleService: Title = inject(Title);

  async ngOnInit(): Promise<void> {
    this.titleService.setTitle('Apollo Med | Admin');

    if (isPlatformBrowser(this.platformId)) {
       // Initialize authentication first
       await this.authService.initializeAuth();

       // Hide the initial static loader from index.html
       const loaderElement = document.getElementById('app-initial-loader');
       if (loaderElement) {
         // loaderElement.style.display = 'none'; // Or fade out, then remove
         loaderElement.remove(); // Remove it completely once Angular is ready
       }
    }
  }
}
