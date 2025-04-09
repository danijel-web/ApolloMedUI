import { Routes } from '@angular/router';
import { authGuard } from '@guards/auth-guard';
import { HomeComponent } from '@features/home/home.component';
import { DashboardComponent } from '@features/dashboard/dashboard.component';
import { MainLayoutComponent } from '@layout/main-layout/main-layout.component';

export const routes: Routes = [
    {
        path: '', // All authenticated routes will go under this layout
        component: MainLayoutComponent,
        canActivate: [authGuard],
        children: [
            {
                path: '', // Default route within the layout
                pathMatch: 'full',
                redirectTo: 'home' // Redirect empty path to home
            },
            { 
                path: 'home', // Changed from ''
                component: HomeComponent,
                // Guard might not be needed here if parent has it, but keep for clarity
                // canActivate: [authGuard] 
            },
            {
                path: 'dashboard',
                component: DashboardComponent,
                // canActivate: [authGuard], 
            }
            // Add other feature routes here as children
        ]
    },
    // Add routes outside the main layout (like a dedicated login page if needed) here
    // { path: 'login', component: LoginComponent }, 
];
