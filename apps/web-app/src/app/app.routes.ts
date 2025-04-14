import { Routes } from '@angular/router';
import { authGuard } from '@guards/auth-guard';
import { HomeComponent } from '@features/home/home.component';
import { DashboardComponent } from '@features/dashboard/dashboard.component';
import { MainLayoutComponent } from '@layout/main-layout/main-layout.component';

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
            }
        ]
    },
];
