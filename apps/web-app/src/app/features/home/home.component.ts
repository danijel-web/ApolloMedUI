import { Component, computed, Inject, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HomeService } from '../../services/api/home.service';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse } from '@shared/models/api-error-response.model';
import { ApiResponse } from '@shared/models/api-response.model';
import { SharedUiModule } from '../../core/shared-ui/shared-ui/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { Title } from '@angular/platform-browser';
import { LanguageService } from '@shared/services/language.service';
import { HasPermissionDirective } from '@shared/directives/has-permission.directive';
import { PermissionService } from '@shared/services/permission.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
    RouterLink,
    TranslateModule,
    FormsModule,
    HasPermissionDirective
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  private homeService = inject(HomeService);
  private languageService = inject(LanguageService);
  private authService: AuthService = inject(AuthService);
  private titleService: Title = inject(Title);
  private permissionService: PermissionService = inject(PermissionService);

  apiMessage: string | null = null;
  apiError: string | null = null;
  isLoading: boolean = false;
  

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  async ngOnInit(): Promise<void> {

    this.titleService.setTitle('Apollo Med | Client');

    if (isPlatformBrowser(this.platformId)) {

      await this.authService.initializeAuth();
      this.languageService.initLanguageFromCookie();
    }
  }

  isLoggedIn = true;
  userName = 'Dr. Virtanen';

  topMenu = [
    { icon: 'visibility', label: 'PATIENT_OVERVIEW', requiredPermission: 'Appointment.Read' },
    { icon: 'mark_email_unread', label: 'PATIENT_MESSAGES', badge: 3,route: '/patient-form', requiredPermission: 'Appointment.Read' },
    { icon: 'chat', label: 'DOCTOR_MESSAGES', requiredPermission: 'Appointment.Read' },
    { icon: 'schedule', label: 'WORK_HOURS', requiredPermission: 'Appointment.Update' },
    { icon: 'calendar_today', label: 'CALENDAR', requiredPermission: 'Appointment.Create' },
    { icon: 'settings', label: 'SETTINGS', requiredPermission: 'Appointment.Cancel' },
    { icon: 'folder', label: 'HEALTH_PORTAL' }
  ];

  filteredTopMenu = computed(() => {

    const currentPermissions = this.permissionService.userPermissions(); // Signal or getter
    console.log('Current permissions:', this.permissionService.userPermissions()); // not .value

    var check = this.topMenu.filter(item =>
      !item.requiredPermission || currentPermissions.includes(item.requiredPermission)
    );
    debugger


    return check;
  });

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
    { icon: 'assignment', label: 'REFERRAL' },
    { icon: 'science', label: 'LAB_ORDER' },
    { icon: 'description', label: 'CERTIFICATES' },
    { icon: 'receipt', label: 'PRESCRIPTION' },
    { icon: 'image', label: 'IMAGING' },
    { icon: 'medication', label: 'MEDICATION' }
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