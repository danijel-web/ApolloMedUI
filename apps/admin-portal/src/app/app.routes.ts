import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { authGuard } from './core/guards/auth-guard';
// Import permission guard using path alias
import { permissionGuard } from '@shared/guards/permission.guard';
import { RoleGuard } from './guards/role.guard';
// C# constants cannot be imported here. Use string literals for permissions/policies in route data.
import { DashboardComponent } from './layout/components/dashboard/dashboard.component';
import { AuditLogsComponent } from './layout/components/audit-logs/audit-logs.component';
import {ShoutcutManagementComponent} from './layout/components/shoutcut-management/shoutcut-management.component';
import { ShoutcutManagementCreateComponent } from './layout/components/shoutcut-management/shoutcut-management-create/shoutcut-management-create.component';
import { NoAccessComponent } from './features/error-pages/no-access/no-access.component';
import { InsufficientPermissionsComponent } from './features/error-pages/insufficient-permissions/insufficient-permissions.component';
import { AuthCallbackComponent } from './components/auth-callback/auth-callback.component';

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
        canActivate: [authGuard, RoleGuard], // User must be logged in and have at least one role
        children: [

            {
                path: '',
                pathMatch: 'full',
                redirectTo: 'dashboard'
            },
            // Add other main feature routes here
            // Example: { path: 'dashboard', component: DashboardComponent },

            // Route for Role Management Feature
            { path: '', component: DashboardComponent },
            { path: 'dashboard', component: DashboardComponent },
            {
                path: 'roles', // URL path for role management
                loadChildren: () => import('./features/role-management/role-management.module')
                                    .then(m => m.RoleManagementModule),
                canActivate: [permissionGuard], // Protect this feature section
                data: { permissions: ['RoleManagement.Read'] } // Use string literal for permission code
            },
            // Route for User Management Feature
            {
                path: 'user-management', // Base path for user management
                loadChildren: () => import('./features/user-management/user-management.module')
                                    .then(m => m.UserManagementModule),
                canActivate: [permissionGuard], // Protect this feature section
                data: { permissions: ['UserManagement.Read'] } // Requires user read permission
            },
            // Route for Tenant Management Feature
            {
                path: 'tenant-management', // Base path for tenant management
                loadChildren: () => import('./features/tenant-management/tenant-management.module')
                                    .then(m => m.TenantManagementModule),
                canActivate: [permissionGuard], // Protect this feature section
                data: { permissions: ['TenantManagement.Read'] } // Requires tenant read permission
            },
            {
                path: 'audit-log', component: AuditLogsComponent
            },
            {
                path: 'shortcut',
                children: [
                    {
                        path: '',
                        component: ShoutcutManagementComponent
                    },
                    {
                        path: 'shortcut-create',
                        component: ShoutcutManagementCreateComponent
                    }
                ]
            },

            // Default route within the layout (optional)
            // { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
        ]
    },
    // Add other top-level routes like login, unauthorized etc. if needed
];
