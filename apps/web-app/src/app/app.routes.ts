import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard'; // Use relative path
import { HomeComponent } from './features/home/home.component'; // Use relative path
import { DashboardComponent } from './features/dashboard/dashboard.component'; // Use relative path
import { MainLayoutComponent } from './layout/main-layout/main-layout.component'; // Use relative path
import { PatientFormComponent } from './features/home/components/patient-form/patient-form.component';
import { PatientOverviewComponent } from './features/patient-overview/patient-overview.component';
import { PatientBriefComponent } from './features/patient-brief/patient-brief.component';
import { PatientReviewComponent } from './features/patient-review/patient-review.component';
import { PatientCreateAppointmentComponent } from './features/patient-create-appointment/patient-create-appointment.component';
import { ShortcutComponent } from './features/shortcut/shortcut.component';
import { Component } from '@angular/core';

// Simple auth callback component
@Component({
  template: '<p>Processing authentication...</p>',
  standalone: true
})
export class AuthCallbackComponent {}

export const routes: Routes = [
    {
        path: 'auth-callback',
        component: AuthCallbackComponent
    },
    {
        path: '',
        component: MainLayoutComponent,
        canActivate: [authGuard],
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
            },
            {
                path: 'patient-overview',
                component: PatientOverviewComponent,
            },
            {
                path: 'patient-brief/:patientId',
                component: PatientBriefComponent,
            },
            {
                path: 'patient-review/:patientId',
                component: PatientReviewComponent,
            },
            {
                path: 'patient-review/:patientId/:eventId',
                component: PatientReviewComponent,
            },
            {
                path: 'patient/:patientId/create-appointment',
                component: PatientCreateAppointmentComponent,
            },
            {
                path: 'patient/create-appointment',
                component: PatientCreateAppointmentComponent,
            },
            {
                path: 'shortcuts',
                component: ShortcutComponent,
            }
        ]
    },
];
