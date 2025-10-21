import { Component, computed, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { PermissionService } from '@shared/services/permission.service';

@Component({
  selector: 'app-top-menu',
  imports: [SharedUiModule, TranslateModule],
  templateUrl: './top-menu.component.html',
  styleUrls: ['./top-menu.component.scss']
})
export class TopMenuComponent implements OnInit {
  @Input() currentPage: string = "";

  menuShow: boolean = true;
  iconShow: boolean = false;
  activeMenuValue: string = '';

  constructor(
    private permissionService: PermissionService,
    private router: Router
  ) {}

  topMenu = [
    { icon: 'visibility', label: 'PATIENT_OVERVIEW', requiredPermission: 'PatientRecord.Read', route: '/patient-overview', value: 'patient-overview' },
    { icon: 'mark_email_unread', label: 'PATIENT_MESSAGES', badge: 3, route: '/patient-messages', requiredPermission: 'Chat.Read', value: 'patient-messages' },
    { icon: 'chat', label: 'DOCTOR_MESSAGES', badge: 0, route: '/doctor-messages', requiredPermission: 'Chat.Read', value: 'doctor-messages' },
    { icon: 'schedule', label: 'WORK_HOURS', route: '/work-hours', requiredPermission: 'Appointment.Read', value: 'work-hours'  },
    { icon: 'calendar_today', label: 'CALENDAR', route: '/calendar', requiredPermission: 'Appointment.Read', value: 'calendar' },
    { icon: 'settings', label: 'SETTINGS', route: '/settings', value: 'settings'  }, // No permission required
    // Health Portal removed until backend support is available
  ];

  filteredTopMenu = computed(() => {
    // const currentPermissions = this.permissionService.userPermissions();
    // return this.topMenu.filter(item =>
    //   !item.requiredPermission || currentPermissions.includes(item.requiredPermission)
    // );
    return this.topMenu;
  })

  ngOnInit() {
    this.menuShow = localStorage.getItem('menuShow') === 'false' ? false : true;
    this.iconShow = localStorage.getItem('iconShow') === 'true' ? true : false;

    if (this.currentPage === 'patient-overview') {
      this.menuShow = true;
      this.iconShow = false;
      this.saveMenuState();
    }

    // Get last active menu value from localStorage
    this.activeMenuValue = localStorage.getItem('lastMenuValue'); // fallback if not set
  }

  saveMenuState() {
    localStorage.setItem('menuShow', String(this.menuShow));
    localStorage.setItem('iconShow', String(this.iconShow));
  }

  topMenuClick(item: any) {
    localStorage.setItem('lastMenuValue', item.value);

    if(item.value === "patient-overview") {
      this.menuShow = true;
      this.iconShow = false;
    } else {
      this.menuShow = false;
      this.iconShow = true;
    }
    this.saveMenuState();
    setTimeout(() => {
      this.router.navigate([item.route]);
    });
  }

  onArrowClick() {
    this.menuShow = !this.menuShow;
    this.iconShow = true;
    this.saveMenuState();
  }
}