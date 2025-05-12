import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard'; // Use relative path
import { HomeComponent } from './features/home/home.component'; // Use relative path
import { DashboardComponent } from './features/dashboard/dashboard.component'; // Use relative path
import { MainLayoutComponent } from './layout/main-layout/main-layout.component'; // Use relative path
import { PatientFormComponent } from './features/home/components/patient-form/patient-form.component';

export const routes: Routes = [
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
            }
        ]
    },
];
