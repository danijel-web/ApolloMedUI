import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
// import { AuthGuard } from './guards/auth-guard'; // Import class-based guard (old)
import { authGuard } from './guards/auth-guard'; // Import functional guard (new)
import { HomeComponent } from './components/core/home-component/home-component';

export const routes: Routes = [
    { 
        path: '', 
        component: HomeComponent,
        canActivate: [authGuard] // Use functional guard
    },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [authGuard], // Use functional guard
    }
];
