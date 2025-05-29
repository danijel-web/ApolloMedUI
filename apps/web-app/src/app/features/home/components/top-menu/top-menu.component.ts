import { Component, computed } from '@angular/core';
import { SharedUiModule } from 'apps/web-app/src/app/core/shared-ui/shared-ui/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { RouterLink } from '@angular/router';
import { PermissionService } from '@shared/services/permission.service';

@Component({
  selector: 'app-top-menu',
  imports: [SharedUiModule, TranslateModule, RouterLink],
  templateUrl: './top-menu.component.html'
})
export class TopMenuComponent {

  constructor(private permissionService: PermissionService){}

  topMenu = [
    { icon: 'visibility', label: 'PATIENT_OVERVIEW', requiredPermission: 'PatientOverview.Read' },
    { icon: 'mark_email_unread', label: 'PATIENT_MESSAGES', badge: 3, route: '/patient-form', requiredPermission: 'PatientMessage.Read' },
    { icon: 'chat', label: 'DOCTOR_MESSAGES', requiredPermission: 'DoctorMessage.Read' },
    { icon: 'schedule', label: 'WORK_HOURS', requiredPermission: 'WorkHours.Read' },
    { icon: 'calendar_today', label: 'CALENDAR', requiredPermission: 'Calendar.Read' },
    { icon: 'settings', label: 'SETTINGS' }, // No permission required
    { icon: 'folder', label: 'HEALTH_PORTAL', requiredPermission: 'HealthPortal.Read' }
  ];

  filteredTopMenu = computed(() => {
    const currentPermissions = this.permissionService.userPermissions();
    return this.topMenu.filter(item =>
      !item.requiredPermission || currentPermissions.includes(item.requiredPermission)
    );
  });
}