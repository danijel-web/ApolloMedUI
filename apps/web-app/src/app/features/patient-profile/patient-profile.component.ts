import { Component, OnInit, HostListener, AfterViewInit, OnDestroy, ElementRef, ViewChild, Renderer2, ViewChildren, QueryList } from '@angular/core';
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
export class PatientProfileComponent implements OnInit, AfterViewInit, OnDestroy {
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
    private router: Router,
    private renderer: Renderer2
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

  saveCurrentTab(): void {
    try {
      switch (this.selectedMenuIndex) {
        case 0: // Patient Basic Info
          if (this.patientBasicInfoComponent && this.patientBasicInfoComponent.savePatientInfo) {
            this.patientBasicInfoComponent.savePatientInfo();
          }
          break;
        case 1: // Contacts and Organizations
          if (this.contactsOrganizationsComponent && this.contactsOrganizationsComponent.saveContactsOrganizations) {
            this.contactsOrganizationsComponent.saveContactsOrganizations();
          }
          break;
        case 2: // Disclosures and Consents
          if (this.disclusuresConsentsComponent && this.disclusuresConsentsComponent.save) {
            this.disclusuresConsentsComponent.save();
          }
          break;
        case 3: // Expressions of Will
          if (this.expressionsOfWillComponent && this.expressionsOfWillComponent.save) {
            this.expressionsOfWillComponent.save();
          }
          break;
        case 4: // Responsible Nurses and Doctors
          if (this.responsibleNursesDoctorsComponent && this.responsibleNursesDoctorsComponent.save) {
            this.responsibleNursesDoctorsComponent.save();
          }
          break;
        case 5: // Client Groups
          if (this.clientGroupsComponent && this.clientGroupsComponent.save) {
            this.clientGroupsComponent.save();
          }
          break;
        case 6: // Prohibitions
          if (this.prohibitionsComponent && this.prohibitionsComponent.save) {
            this.prohibitionsComponent.save();
          }
          break;
        case 7: // Prescription Related Restrictions
          if (this.prescriptionRelatedRestrictionsComponent && this.prescriptionRelatedRestrictionsComponent.save) {
            this.prescriptionRelatedRestrictionsComponent.save();
          }
          break;
        case 8: // Other Info
          if (this.otherInfoComponent && this.otherInfoComponent.save) {
            this.otherInfoComponent.save();
          }
          break;
        default:
          console.warn('Unknown tab index:', this.selectedMenuIndex);
      }
    } catch (error) {
      console.error('Error saving current tab:', error);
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

  get patientProfileHeight(): string {
    // Keep original height calculation to maintain proper sizing
    if (this.screenWidth > 1536) {
      return 'calc(100vh - 320px)';
    } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
      return 'calc(100vh - 295px)';
    } else if (this.screenWidth > 1024 && this.screenWidth < 1280) {
      return 'calc(100vh - 280px)';
    } else if (this.screenWidth > 785 && this.screenWidth < 1024) {
      return 'calc(100vh - 270px)';
    } else if (this.screenWidth > 768 && this.screenWidth < 785) {
      return 'calc(100vh - 270px)';
    } else {
      return 'calc(100vh - 280px)';
    }
  }

  get contentAreaHeight(): string {
    // Button area height: padding (22px * 2) + divider (0.9px) + margin (22px) + button height (32px) = ~98px
    const buttonAreaHeight = 98;
    
    if (this.screenWidth > 1536) {
      return `calc(100vh - 320px - ${buttonAreaHeight}px)`;
    } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
      return `calc(100vh - 295px - ${buttonAreaHeight}px)`;
    } else if (this.screenWidth > 1024 && this.screenWidth < 1280) {
      return `calc(100vh - 280px - ${buttonAreaHeight}px)`;
    } else if (this.screenWidth > 785 && this.screenWidth < 1024) {
      return `calc(100vh - 270px - ${buttonAreaHeight}px)`;
    } else if (this.screenWidth > 768 && this.screenWidth < 785) {
      return `calc(100vh - 270px - ${buttonAreaHeight}px)`;
    } else {
      return `calc(100vh - 280px - ${buttonAreaHeight}px)`;
    }
  }

  @ViewChild('draggableContent', { static: false }) draggableContentRef!: ElementRef;
  
  // ViewChild references for tab components to access their save methods
  @ViewChild(PatientBasicInfoComponent, { static: false }) patientBasicInfoComponent!: PatientBasicInfoComponent;
  @ViewChild(ContactsOrganizationsComponent, { static: false }) contactsOrganizationsComponent!: ContactsOrganizationsComponent;
  @ViewChild(DisclusuresConsentsComponent, { static: false }) disclusuresConsentsComponent!: DisclusuresConsentsComponent;
  @ViewChild(ExpressionsOfWillComponent, { static: false }) expressionsOfWillComponent!: ExpressionsOfWillComponent;
  @ViewChild(ResponsibleNursesDoctorsComponent, { static: false }) responsibleNursesDoctorsComponent!: ResponsibleNursesDoctorsComponent;
  @ViewChild(ClientGroupsComponent, { static: false }) clientGroupsComponent!: ClientGroupsComponent;
  @ViewChild(ProhibitionsComponent, { static: false }) prohibitionsComponent!: ProhibitionsComponent;
  @ViewChild(PrescriptionRelatedRestrictionsComponent, { static: false }) prescriptionRelatedRestrictionsComponent!: PrescriptionRelatedRestrictionsComponent;
  @ViewChild(OtherInfoComponent, { static: false }) otherInfoComponent!: OtherInfoComponent;

  private _dragHandler: any;
  private _menuDragHandler: any;
  private _menuMouseMoveHandler: any;
  private _menuMouseLeaveHandler: any;
  private _contentDragHandler: any;
  private _contentMouseMoveHandler: any;
  private _contentMouseLeaveHandler: any;

  ngAfterViewInit(): void {
    // Horizontal menu drag-to-scroll for < 770px
    if (window.innerWidth < 770) {
      const menu = document.querySelector('.draggable-horizontal-menu') as HTMLElement;
      if (menu) {
        let isDown = false;
        let startX: number, scrollLeft: number;
        const mouseDownHandler = (e: MouseEvent) => {
          isDown = true;
          menu.classList.add('active-drag');
          startX = e.pageX - menu.offsetLeft;
          scrollLeft = menu.scrollLeft;
        };
        const mouseLeaveHandler = () => {
          isDown = false;
          menu.classList.remove('active-drag');
        };
        const mouseUpHandler = () => {
          isDown = false;
          menu.classList.remove('active-drag');
        };
        const mouseMoveHandler = (e: MouseEvent) => {
          if (!isDown) return;
          e.preventDefault();
          const x = e.pageX - menu.offsetLeft;
          const walk = (x - startX);
          menu.scrollLeft = scrollLeft - walk;
        };
        menu.addEventListener('mousedown', mouseDownHandler);
        menu.addEventListener('mouseleave', mouseLeaveHandler);
        menu.addEventListener('mouseup', mouseUpHandler);
        menu.addEventListener('mousemove', mouseMoveHandler);
        this._menuDragHandler = mouseUpHandler;
        this._menuMouseMoveHandler = mouseMoveHandler;
        this._menuMouseLeaveHandler = mouseLeaveHandler;
        window.addEventListener('mouseup', mouseUpHandler);
      }
    }

    // Right content area drag-to-scroll (horizontal)
    if (this.draggableContentRef && this.draggableContentRef.nativeElement) {
      const content = this.draggableContentRef.nativeElement as HTMLElement;
      let isDown = false;
      let startX: number, scrollLeft: number;
      const mouseDownHandler = (e: MouseEvent) => {
        // Only allow drag if content is scrollable horizontally
        if (content.scrollWidth <= content.clientWidth) return;
        isDown = true;
        content.classList.add('active-drag');
        startX = e.pageX - content.offsetLeft;
        scrollLeft = content.scrollLeft;
      };
      const mouseLeaveHandler = () => {
        isDown = false;
        content.classList.remove('active-drag');
      };
      const mouseUpHandler = () => {
        isDown = false;
        content.classList.remove('active-drag');
      };
      const mouseMoveHandler = (e: MouseEvent) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - content.offsetLeft;
        const walk = (x - startX);
        content.scrollLeft = scrollLeft - walk;
      };
      content.addEventListener('mousedown', mouseDownHandler);
      content.addEventListener('mouseleave', mouseLeaveHandler);
      content.addEventListener('mouseup', mouseUpHandler);
      content.addEventListener('mousemove', mouseMoveHandler);
      window.addEventListener('mouseup', mouseUpHandler);
      this._contentDragHandler = mouseUpHandler;
      this._contentMouseMoveHandler = mouseMoveHandler;
      this._contentMouseLeaveHandler = mouseLeaveHandler;
    }
  }

  ngOnDestroy(): void {
    if (window.innerWidth < 770) {
      const menu = document.querySelector('.draggable-horizontal-menu') as HTMLElement;
      if (menu) {
        menu.removeEventListener('mousedown', this._menuDragHandler);
        menu.removeEventListener('mouseleave', this._menuMouseLeaveHandler);
        menu.removeEventListener('mouseup', this._menuDragHandler);
        menu.removeEventListener('mousemove', this._menuMouseMoveHandler);
        window.removeEventListener('mouseup', this._menuDragHandler);
      }
    }
    // Remove right content area drag listeners
    if (this.draggableContentRef && this.draggableContentRef.nativeElement) {
      const content = this.draggableContentRef.nativeElement as HTMLElement;
      content.removeEventListener('mousedown', this._contentDragHandler);
      content.removeEventListener('mouseleave', this._contentMouseLeaveHandler);
      content.removeEventListener('mouseup', this._contentDragHandler);
      content.removeEventListener('mousemove', this._contentMouseMoveHandler);
      window.removeEventListener('mouseup', this._contentDragHandler);
    }
  }
} 