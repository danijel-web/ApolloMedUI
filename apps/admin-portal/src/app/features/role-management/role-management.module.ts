import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Standalone components are imported directly in the routes or templates where needed.
// No need to import CommonModule, ReactiveFormsModule, or Material modules here
// unless the module itself provides services or has components that ARE NOT standalone.

// Import standalone components used in routes
import { RoleListComponent } from './components/role-list/role-list.component';
import { RoleEditComponent } from './components/role-edit/role-edit.component';

// Import Permission Guard if needed for routes within this module
// import { permissionGuard } from '@shared/guards/permission.guard'; // Use alias

const routes: Routes = [
  {
    path: '',
    component: RoleListComponent, // Reference the standalone component
    // canActivate: [permissionGuard], // Protect list view
    // data: { permissions: ['RoleManagement.Read'] } // Use string literal
  },
  {
    path: 'new', // Route for creating a new role
    component: RoleEditComponent, // Reference the standalone component
    // canActivate: [permissionGuard], // Protect create view
    // data: { permissions: ['RoleManagement.Manage'] } // Use string literal
  },
  {
    path: ':id/edit', // Route for editing an existing role
    component: RoleEditComponent, // Reference the standalone component
    // canActivate: [permissionGuard], // Protect edit view
    // data: { permissions: ['RoleManagement.Manage'] } // Use string literal
  }
];

@NgModule({
  // No declarations needed for standalone components
  declarations: [],
  imports: [
    // Only import modules needed by the module itself (usually just routing)
    RouterModule.forChild(routes),
  ]
  // No exports needed if components are standalone
})
export class RoleManagementModule { }