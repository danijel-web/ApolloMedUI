import { Component, computed, Input } from '@angular/core';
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
    { icon: 'visibility', label: 'PATIENT_OVERVIEW' },
    { icon: 'mark_email_unread', label: 'PATIENT_MESSAGES', badge: 3, route: '/patient-form' },
    { icon: 'chat', label: 'DOCTOR_MESSAGES' },
    { icon: 'schedule', label: 'WORK_HOURS' },
    { icon: 'calendar_today', label: 'CALENDAR' },
    { icon: 'settings', label: 'SETTINGS' },
    { icon: 'folder', label: 'HEALTH_PORTAL' }
  ];

  // filteredTopMenu = computed(() => {

  //   const currentPermissions = this.permissionService.userPermissions(); // Signal or getter
  //   console.log('Current permissions:', this.permissionService.userPermissions()); // not .value

  //   return this.topMenu.filter(item =>
  //     !item.requiredPermission || currentPermissions.includes(item.requiredPermission)
  //   );
  // });
}
