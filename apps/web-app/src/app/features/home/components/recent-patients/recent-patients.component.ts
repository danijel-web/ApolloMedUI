import { Component, Input, OnInit, HostListener } from '@angular/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { AppInputComponent } from 'apps/web-app/src/app/shared/components/app-input/app-input.component';
import { RouterModule } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { PatientService } from '../../../../services/patient/patient.service';
import { ShortcutService } from 'apps/web-app/src/app/services/shortcut/shortcut.service';
import { HomeService } from '../../../../services/api/home.service';


@Component({
  selector: 'app-recent-patients',
  imports: [SharedUiModule, TranslateModule, AppInputComponent, RouterModule],
  templateUrl: './recent-patients.component.html',
  styleUrl: './recent-patients.component.css'

})
export class RecentPatientsComponent implements OnInit {

  constructor(
		private route: ActivatedRoute,
		private router: Router,
    private patientService: PatientService,
    private shortcutService: ShortcutService,
    private homeService: HomeService

	) {}
  isLoading: boolean = false;
  error: string | null = null;

  screenWidth: number;
  expandedIndex: number | null = null;

  actions = [];
  userId: string | null = null;


  private _searchPatient = '';
  get searchPatient() {
    return this._searchPatient;
  }
  set searchPatient(value: string) {
    this._searchPatient = value;
    if (this.userId) {
      this.getRecentPatients(this._searchPatient);
    }
  }

  patientData: any[] = [];

  onToggleExpand(idx: number) {
    this.expandedIndex = this.expandedIndex === idx ? null : idx;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    
    // Get current user first, then load recent patients and shortcuts
    this.homeService.getCurrentUser().subscribe({
      next: (user) => {
        this.userId = user.userId;
        this.getRecentPatients(this.searchPatient);
        this.loadShortcuts();
      },
      error: (err) => {
        console.error('Error getting current user:', err);
        this.error = "Failed to load user information. Please try again later.";
      }
    });
  }

  private loadShortcuts(): void {
    this.shortcutService.getShortcutList().subscribe({
      next: (res: any) => {
        const allShortcuts = res.data.map((item: any) => ({
          icon: item.icon,
          destination: item.screenUrl,
          isActive: false,
          name: item.name
        }));

        if (this.userId) {
          this.shortcutService.getShortcutListByUser(this.userId).subscribe({
            next: (userRes: any) => {
              const userShortcuts = userRes.data;
              // Update isActive for shortcuts that exist in user's list
              this.actions = allShortcuts.map(shortcut => ({
                ...shortcut,
                isActive: userShortcuts.some((userShortcut: any) => 
                  userShortcut.screenUrl === shortcut.destination
                )
              }));
            },
            error: (err) => {
              console.error('Error loading user shortcuts:', err);
              this.actions = allShortcuts;
            }
          });
        }
      },
      error: (err) => {
        console.error('Error loading shortcuts:', err);
      }
    });
  }

  getRecentPatients(searchPatient: string) {
    if (!this.userId) {
      console.error('User ID not available');
      return;
    }

    this.isLoading = true;
    this.error = null;
    
    this.patientService.getRecentPatients(this.userId, searchPatient).subscribe({
      next: (response) => {
        // Transform the API response to match the expected format
        this.patientData = response.items?.map((item: any) => ({
          name: item.patientName || item.fullName,
          patientId: item.patientId,
          count: '0' // Since these are recent patients with closed appointments, count is 0
        })) || [];
        this.isLoading = false;
      },
      error: (error) => {
        console.log('Error loading recent patients:', error);
        this.error = "Failed to load recent patients. Please try again later.";
        this.isLoading = false;
      }
    })
  }


  get recentPatientsHeight(): string {
    var actionHeight = 0;
    if(this.actions.length > 4) {
      actionHeight = 0;
    } else if (this.actions.length > 0 && this.actions.length < 4) {
      actionHeight = this.screenWidth > 1536 ? 100.78 : 
      this.screenWidth > 1280 && this.screenWidth < 1536 ? 92.78 : 
      this.screenWidth > 1024 && this.screenWidth < 1280 ? 80.78 : 
      this.screenWidth > 1000 && this.screenWidth < 1024 ? 89.78 : 0;
    } else {
      actionHeight = this.screenWidth > 1536 ? 118.78 : 
      this.screenWidth > 1280 && this.screenWidth < 1536 ? 110.78 : 
      this.screenWidth > 1024 && this.screenWidth < 1280 ? 98.78 : 
      this.screenWidth > 1000 && this.screenWidth < 1024 ? 107.78 : 0;
    }

    if( this.screenWidth > 1536) {
      return 'calc(100vh - 545px + ' + actionHeight + 'px)';
    } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
      return 'calc(100vh - 520px + ' + actionHeight + 'px)';
    } else if (this.screenWidth > 1024 && this.screenWidth < 1280) {
      return 'calc(100vh - 473px + ' + actionHeight + 'px)';
    } else if (this.screenWidth > 1000 && this.screenWidth < 1024) {
      return 'calc(100vh - 460px + ' + actionHeight + 'px)';
    } else {
      return 'calc(100vh - 495px + ' + actionHeight + 'px)';
    }
  }

  createVisit(patientId: string) {
		// Set flag so closing the form returns to home screen
		localStorage.setItem('shortcut_destination', 'recent_patients');
		this.router.navigate(['/patient', patientId, 'create-appointment']);
	}

	viewPatient(patientId: string) {
			this.router.navigate(['/patient-review', patientId]);
	}
}
