import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Import standalone components used in routes
import { TenantListComponent } from './components/tenant-list/tenant-list.component';
import { TenantCreateComponent } from './components/tenant-create/tenant-create.component';
import { TenantEditComponent } from './components/tenant-edit/tenant-edit.component';

// Import Permission Guard for routes within this module
import { permissionGuard } from '@shared/guards/permission.guard';

const routes: Routes = [
  {
    path: 'tenants',
    component: TenantListComponent,
    canActivate: [permissionGuard],
    data: { permissions: ['TenantManagement.Read'] }
  },
  {
    path: 'tenants/new',
    component: TenantCreateComponent,
    canActivate: [permissionGuard],
    data: { permissions: ['TenantManagement.Create'] }
  },
  {
    path: 'tenants/:id/edit',
    component: TenantEditComponent,
    canActivate: [permissionGuard],
    data: { permissions: ['TenantManagement.Update'] }
  },
  { path: '', redirectTo: 'tenants', pathMatch: 'full' }
];

@NgModule({
  declarations: [],
  imports: [
    RouterModule.forChild(routes)
  ]
})
export class TenantManagementModule { }