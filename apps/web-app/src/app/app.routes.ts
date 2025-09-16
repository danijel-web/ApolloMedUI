import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard'; // Use relative path
import { permissionGuard } from '@shared/guards/permission.guard'; // Import permission guard
import { RoleGuard } from './guards/role.guard'; // Import role guard
import { HomeComponent } from './features/home/home.component'; // Use relative path
import { DashboardComponent } from './features/dashboard/dashboard.component'; // Use relative path
import { MainLayoutComponent } from './layout/main-layout/main-layout.component'; // Use relative path
import { PatientFormComponent } from './features/home/components/patient-form/patient-form.component';
import { PatientOverviewComponent } from './features/patient-overview/patient-overview.component';
import { PatientBriefComponent } from './features/patient-brief/patient-brief.component';
import { PatientReviewComponent } from './features/patient-review/patient-review.component';
import { PatientProfileComponent } from './features/patient-profile/patient-profile.component';
import { PatientCreateAppointmentComponent } from './features/patient-create-appointment/patient-create-appointment.component';
import { ShortcutComponent } from './features/shortcut/shortcut.component';
import { AuthCallbackComponent } from './components/auth-callback/auth-callback.component';
import { NoAccessComponent } from './features/error-pages/no-access/no-access.component';
import { InsufficientPermissionsComponent } from './features/error-pages/insufficient-permissions/insufficient-permissions.component';
import { MessageBoxComponent } from './features/message-box/message-box.component';
import { WorkHoursComponent } from './features/work-hours/work-hours.component';
import { CalendarComponent } from './features/calendar/calendar.component';
import { SettingsComponent } from './features/settings/settings.component';

export const routes: Routes = [
    {
        path: 'auth-callback',
        component: AuthCallbackComponent
    },
    {
        path: 'no-access',
        component: NoAccessComponent
    },
    {
        path: 'insufficient-permissions',
        component: InsufficientPermissionsComponent
    },
    {
        path: '',
        component: MainLayoutComponent,
        // canActivate: [authGuard, RoleGuard],
        children: [
            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'home'
            },
            {
                path: 'home',
                component: HomeComponent,
            },
            {
                path: 'dashboard',
                component: DashboardComponent,
            },
            {
                path: 'patient-form',
                component: PatientFormComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Create'] }
            },
            {
                path: 'patient-overview',
                component: PatientOverviewComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'patient-overview/:appointmentId',
                component: PatientOverviewComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'doctor-messages',
                component: MessageBoxComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'patient-messages',
                component: MessageBoxComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'work-hours',
                component: WorkHoursComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'calendar',
                component: CalendarComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'settings',
                component: SettingsComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'patient-brief/:patientId',
                component: PatientBriefComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'patient-review/:patientId',
                component: PatientReviewComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'patient-review/:patientId/:eventId',
                component: PatientReviewComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['PatientRecord.Read'] }
            },
            {
                path: 'patient-profile/:patientId',
                component: PatientProfileComponent,
            },
            {
                path: 'patient-profile/:patientId/:eventId',
                component: PatientProfileComponent,
            },
            {
                path: 'patient/:patientId/create-appointment',
                component: PatientCreateAppointmentComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['Appointment.Create'] }
            },
            {
                path: 'patient/create-appointment',
                component: PatientCreateAppointmentComponent,
                // canActivate: [permissionGuard],
                // data: { permissions: ['Appointment.Create'] }
            },
            {
                path: 'shortcuts',
                component: ShortcutComponent,
            }
        ]
    },
];
