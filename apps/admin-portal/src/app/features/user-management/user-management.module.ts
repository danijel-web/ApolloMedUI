import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import standalone components used in routes
import { UserListComponent } from './components/user-list/user-list.component';
// Import UserEditComponent when created

// Import Permission Guard if needed for routes within this module
// import { permissionGuard } from '@shared/guards/permission.guard';

const routes: Routes = [
  {
    path: 'users', // Changed base path to 'users' to match sidenav link
    component: UserListComponent, // Reference the standalone component
    // canActivate: [permissionGuard], // Protect list view
    // data: { permissions: ['UserManagement.Read'] } // Use string literal
  },
  // Add routes for user edit/create later
  // {
  //   path: 'users/new',
  //   component: UserEditComponent,
  //   // canActivate: [permissionGuard],
  //   // data: { permissions: ['UserManagement.Manage'] }
  // },
  // {
  //   path: 'users/:id/edit',
  //   component: UserEditComponent,
  //   // canActivate: [permissionGuard],
  //   // data: { permissions: ['UserManagement.Manage'] }
  // },
   { path: '', redirectTo: 'users', pathMatch: 'full' } // Default route for the module
];

@NgModule({
  declarations: [], // No declarations needed for standalone components
  imports: [
    RouterModule.forChild(routes),
    
  ]
})
export class UserManagementModule { }