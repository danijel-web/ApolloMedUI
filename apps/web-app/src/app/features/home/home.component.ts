import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';
import { MatMenuModule } from '@angular/material/menu';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink } from '@angular/router'; // Added missing RouterLink import
import { HomeService } from '../../services/api/home.service'; // Use relative path for service
import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse } from '@shared/models/api-error-response.model'; // Keep relative path
import { ApiResponse } from '@shared/models/api-response.model'; // Keep relative path

@Component({
  selector: 'app-home', // Keep existing selector
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatBadgeModule,
    MatDividerModule,
    MatMenuModule,
    MatExpansionModule,
    MatToolbarModule,
    RouterLink // Added RouterLink to imports
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  private homeService = inject(HomeService); // Inject the service

  // Properties to display results or errors from API call
  apiMessage: string | null = null;
  apiError: string | null = null;
  isLoading: boolean = false;

  // Existing mock data
  workList = [
    { time: '09:00 AM', name: 'Juha Lahtinen – 240545-123Y', type: 'Remote Appointment' },
    { time: '09:45 AM', name: 'Kaarina Mäkinen – 210637-963A', type: 'Remote Appointment' },
    { time: '10:30 AM', name: 'Antti Virtanen – 060526-741B', type: 'Visit' },
    { time: '11:15 AM', name: 'Mari Hiltunen – 060526-741B', type: 'Call' },
    { time: '01:00 PM', name: 'Petri Niemi – 060526-741B', type: 'Consultation' },
    { time: '02:15 PM', name: 'Laura Leppänen – 151139-258J', type: 'Remote Appointment' }
  ];

  recentPatients = [
    'Olavi Virtanen – 240545-23Y',
    'Juhani Korhonen – 010132-44Y',
    'Riikka Mäkelä – 150242-56K',
    'Mikko Nieminen – 300630-789P',
    'Aino Salminen – 010141-321N'
  ];

  notes = [
    { title: 'Follow-up needed', content: 'Patient reported ongoing symptoms.' },
    { title: 'Lab Results Reviewed', content: 'Blood test values normal.' },
    { title: 'Referral Sent', content: 'Sent to neurology for evaluation.' }
  ];

  isLoggedIn = true; // Note: This might need to be driven by AuthService later
  userName = 'Dr. Virtanen'; // Note: This might need to be driven by AuthService later

  // Original logout method (can be updated later to use AuthService)
  logout() {
    console.log('Logout clicked');
  }

  // Method to call the API endpoint
  callApi(): void {
    this.isLoading = true;
    this.apiMessage = null;
    this.apiError = null;

    this.homeService.getWelcomeMessage().subscribe({
      next: (response: ApiResponse<string>) => {
        this.apiMessage = response.data ?? 'No message received.';
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        console.error('API call failed:', error);
        if (error.error && typeof error.error === 'object' && 'message' in error.error && 'statusCode' in error.error) {
           const apiError = error.error as ApiErrorResponse;
           this.apiError = `Error ${apiError.statusCode}: ${apiError.message}`;
        } else {
          this.apiError = `An error occurred (Status: ${error.status} ${error.statusText})`;
        }
        this.isLoading = false;
      }
    });
  }
}