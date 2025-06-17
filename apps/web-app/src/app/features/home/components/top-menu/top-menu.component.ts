import { Component, computed, Input } from '@angular/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { PermissionService } from '@shared/services/permission.service';

@Component({
  selector: 'app-top-menu',
  imports: [SharedUiModule, TranslateModule, RouterLink],
  templateUrl: './top-menu.component.html',
  styleUrls: ['./top-menu.component.css']
})
export class TopMenuComponent {
  @Input() currentPage: string = "";

  constructor(private permissionService: PermissionService){}

  topMenu = [
        { icon: 'visibility', label: 'PATIENT_OVERVIEW', requiredPermission: 'PatientOverview.Read', route: '/patient-overview', value: 'patient-overview' },
    { icon: 'mark_email_unread', label: 'PATIENT_MESSAGES', badge: 3, route: '/patient-form', requiredPermission: 'PatientMessage.Read', value: 'patient-form' },
    { icon: 'chat', label: 'DOCTOR_MESSAGES', requiredPermission: 'DoctorMessage.Read', value: 'doctor-messages' },
    { icon: 'schedule', label: 'WORK_HOURS', requiredPermission: 'WorkHours.Read', value: 'work-hours'  },
    { icon: 'calendar_today', label: 'CALENDAR', requiredPermission: 'Calendar.Read', value: 'calendar' },
    { icon: 'settings', label: 'SETTINGS', value: 'settings'  }, // No permission required
    { icon: 'folder', label: 'HEALTH_PORTAL', requiredPermission: 'HealthPortal.Read' , value: 'health-portal'}
  ];

  filteredTopMenu = computed(() => {
    const currentPermissions = this.permissionService.userPermissions();
    return this.topMenu;
    return this.topMenu.filter(item =>
      !item.requiredPermission || currentPermissions.includes(item.requiredPermission)
    );
  });
}