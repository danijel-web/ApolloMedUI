// filepath: f:\Paid Project\Apollo Med\Apollo Med Frontend\apps\admin-portal\src\app\layout\main-layout\client.routes.ts
import { Routes } from '@angular/router';
import { DashboardComponent } from '../components/dashboard/dashboard.component';
import { UserManagementComponent } from '../components/user-management/user-management.component';
import { AuditLogsComponent } from '../components/audit-logs/audit-logs.component';

export const clientRoutes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'user-management/users', component:  UserManagementComponent},
  { path: 'audit-log', component:  AuditLogsComponent},
];