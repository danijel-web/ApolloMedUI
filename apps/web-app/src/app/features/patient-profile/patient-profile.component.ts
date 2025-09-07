import { Component, OnInit, HostListener } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatChipsModule } from '@angular/material/chips';
import { MatMenuModule } from '@angular/material/menu';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { FormsModule } from '@angular/forms';
import { PatientService, PatientDto, PatientAppointment } from '../../services/patient/patient.service';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SharedUiModule } from '../../shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { PatientBasicInfoComponent } from './components/patient-basic-info/patient-basic-info.component';
import { ContactsOrganizationsComponent } from './components/contacts-organizations/contacts-organizations.component';
import { DisclusuresConsentsComponent } from './components/disclusures-consents/disclusures-consents.component';
import { ExpressionsOfWillComponent } from './components/expressions-of-will/expressions-of-will.component';
import { ResponsibleNursesDoctorsComponent } from './components/responsible-nurses-doctors/responsible-nurses-doctors.component';
import { ClientGroupsComponent } from './components/client-groups/client-groups.component';
import { ProhibitionsComponent } from './components/prohibitions/prohibitions.component';
import { PrescriptionRelatedRestrictionsComponent } from './components/prescription-related-restrictions/prescription-related-restrictions.component';
import { OtherInfoComponent } from './components/other-info/other-info.component';

@Component({
  selector: 'app-patient-profile',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
    TranslateModule,
    FormsModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatChipsModule,
    MatMenuModule,
    MatDividerModule,
    MatTableModule,
    MatProgressSpinnerModule,
    PatientBasicInfoComponent,
    ContactsOrganizationsComponent,
    DisclusuresConsentsComponent,
    ExpressionsOfWillComponent,
    ResponsibleNursesDoctorsComponent,
    ClientGroupsComponent,
    ProhibitionsComponent,
    PrescriptionRelatedRestrictionsComponent,
    OtherInfoComponent
  ],
  templateUrl: './patient-profile.component.html',
  styleUrls: ['./patient-profile.component.css']
})
export class PatientProfileComponent implements OnInit {
  patientId: string | null = null;
  eventId: string | null = null;
  patient: PatientDto | null = null;
  isLoading: boolean = false;
  error: string | null = null;
  appointments: PatientAppointment[] = [];
  patientImageUrl: string | null = null;
  screenWidth: number;

  // Tab menu state
  menuItems = [
    "PATIENT_BASIC_INFORMATION",
    "CONTACTS_AND_ORGANIZATIONS",
    "DISCLOSURES_AND_CONSENTS",
    "EXPRESSIONS_OF_WILL",
    "RESPONSIBLE_NURSES_AND_DOCTORS",
    "CLIENT_GROUPS",
    "PROHIBITIONS",
    "PRESCRIPTION_RELATED_RESTRICTIONS",
    "OTHER_INFORMATION"
  ];
  selectedMenuIndex = 0;

  selectMenu(index: number): void {
    this.selectedMenuIndex = index;
  }

  constructor(
    private route: ActivatedRoute,
    private patientService: PatientService,
    private router: Router
  ) { }

  @HostListener('window:resize', ['$event'])
 onResize(event: any) {
  this.screenWidth = event.target.innerWidth;
 }

  ngOnInit(): void {
    this.screenWidth = window.innerWidth;
    this.patientId = this.route.snapshot.paramMap.get('patientId');
    this.eventId = this.route.snapshot.paramMap.get('eventId') ? this.route.snapshot.paramMap.get('eventId') : '';
    if (this.patientId) {
      this.loadPatientData();
    } else {
      this.error = 'Patient ID is required';
    }

  }

  private loadPatientData(): void {
    this.isLoading = true;
    this.error = null;

    this.patientService.getPatientBrief(this.patientId!).subscribe({
      next: (data) => {
        this.patient = data;
        this.loadAppointments();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading patient data:', error);
        this.error = 'Failed to load patient data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  private loadAppointments(): void {
    if (!this.patientId) return;

    // console.log('Loading appointments for patientId:', this.patientId);
    this.patientService.getPatientAppointments(this.patientId).subscribe({
      next: (data) => {
        // console.log('Appointments data received:', JSON.stringify(data));
        this.appointments = data;
        console.log("patient appointment: " + this.appointments)
        // console.log('Appointments array after assignment:', JSON.stringify(this.appointments));
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
      }
    });
  }

  viewPatientReview () {
		if (this.patientId) {
			this.eventId ? this.router.navigate(['/patient-review', this.patientId, this.eventId]) : this.router.navigate(['/patient-review', this.patientId]);
		}
	}

  calculateAge(birthday: string): number {
    const birthDate = new Date(birthday);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }

  onImageSelected(file: File): void {
    console.log('Image selected:', file);
    // Here you would typically upload the image to your server
    // For now, we'll just log the file
    // You can implement the upload logic here
  }

  onImageRemoved(): void {
    console.log('Image removed');
    this.patientImageUrl = null;
    // Here you would typically remove the image from your server
  }
} 