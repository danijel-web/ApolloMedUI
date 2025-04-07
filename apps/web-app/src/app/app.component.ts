import { Component, inject, OnInit } from '@angular/core';
import { AuthService } from './auth.service';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgIf],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  private authService: AuthService = inject(AuthService);

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get userName(): string {
    return this.authService.getUserName() ?? "No username";
  }
  async ngOnInit(): Promise<void> {
    // Initialize the authentication service when the app loads
    await this.authService.initializeAuth();
  }
  logout(): void {
    this.authService.logout();
  }
}