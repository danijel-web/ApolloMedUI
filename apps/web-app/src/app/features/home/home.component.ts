import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // Added missing RouterLink import
import { HomeService } from '../../services/api/home.service'; // Use relative path for service
import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse } from '@shared/models/api-error-response.model'; // Keep relative path
import { ApiResponse } from '@shared/models/api-response.model'; // Keep relative path
import { SharedUiModule } from '../../core/shared-ui/shared-ui/angular-material.module';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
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

  topMenu = [
    { icon: 'visibility', label: 'Patient Overview' },
    { icon: 'mark_email_unread', label: 'Patient Messages', badge: 3 },
    { icon: 'chat', label: 'Doctor Messages' },
    { icon: 'schedule', label: 'Work Hours' },
    { icon: 'calendar_today', label: 'Calendar' },
    { icon: 'settings', label: 'Settings' },
    { icon: 'folder', label: 'Health Portal' }
  ];

  workList = [
    {
      time: '09:00 AM',
      name: 'Juha Lahtinen – 240545-123Y',
      id: '240545-123Y',
      type: 'Remote Appointment'
    },
    {
      time: '09:45 AM',
      name: 'Kaarina Mäkinen – 210637-963A',
      id: '210637-963A',
      type: 'Remote Appointment'
    },
    {
      time: '10:30 AM',
      name: 'Antti Virtanen – 060526-741B',
      id: '060526-741B',
      type: 'Visit'
    },
    {
      time: '11:15 AM',
      name: 'Mari Hiltunen – 060526-741B',
      id: '060526-741B',
      type: 'Call'
    },
    {
      time: '01:00 PM',
      name: 'Petri Niemi – 060526-741B',
      id: '060526-741B',
      type: 'Consultation'
    },
    {
      time: '02:15 PM',
      name: 'Laura Leppänen – 151139-258J',
      id: '151139-258J',
      type: 'Remote Appointment'
    }
  ];

  actions = [
    { icon: 'assignment', label: 'Referral' },
    { icon: 'science', label: 'Lab Order' },
    { icon: 'description', label: 'Certificates' },
    { icon: 'receipt', label: 'Prescription' },
    { icon: 'image', label: 'Imaging' },
    { icon: 'medication', label: 'Medication' }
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

  isLoggedIn = true;
  userName = 'Dr. Virtanen';

  logout() {
    console.log('Logout clicked');
  }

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