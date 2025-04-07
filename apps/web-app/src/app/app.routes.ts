import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', component: AppComponent },
    {
        path: 'dashboard',
        component: DashboardComponent,
        canActivate: [AuthGuard], 
    }
];
