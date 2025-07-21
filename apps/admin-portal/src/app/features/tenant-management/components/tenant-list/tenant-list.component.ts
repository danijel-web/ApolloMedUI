import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { RouterModule } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { PermissionService } from '@shared/services/permission.service';
import { TenantApiService } from '../../../../services/tenant-api.service';
import { TenantListDto } from '@shared/models/tenant-management/tenant.dto';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '@shared/components/confirmation-dialog/confirmation-dialog.component';

@Component({
  selector: 'app-tenant-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatDialogModule,
    RouterModule,
    TranslateModule
  ],
  templateUrl: './tenant-list.component.html',
  styleUrl: './tenant-list.component.css'
})
export class TenantListComponent implements OnInit {
  private permissionService = inject(PermissionService);
  private tenantApiService = inject(TenantApiService);
  private snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);

  // Signals for reactive state management
  tenants = signal<TenantListDto[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  // Computed properties for permissions
  canCreate = computed(() => this.permissionService.hasPermission('TenantManagement.Create'));
  canUpdate = computed(() => this.permissionService.hasPermission('TenantManagement.Update'));
  canDelete = computed(() => this.permissionService.hasPermission('TenantManagement.Delete'));

  // Table configuration
  displayedColumns: string[] = [
    'tenantName',
    'subdomain',
    'planType',
    'contactEmail',
    'status',
    'databaseStatus',
    'createdDate',
    'actions'
  ];

  ngOnInit(): void {
    this.loadTenants();
  }

  loadTenants(): void {
    this.loading.set(true);
    this.error.set(null);

    this.tenantApiService.getTenants(1, 100).subscribe({
      next: (tenants) => {
        this.tenants.set(tenants);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Error loading tenants:', error);
        this.error.set(error.message || 'Failed to load tenants');
        this.loading.set(false);
        this.snackBar.open('Failed to load tenants: ' + (error.message || 'Unknown error'), 'Close', {
          duration: 5000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  onEdit(tenant: TenantListDto): void {
    // Navigation handled by routerLink in template
  }

  onDelete(tenant: TenantListDto): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: 'Delete Tenant',
        message: `Are you sure you want to delete "${tenant.tenantName}"? This action cannot be undone.`,
        confirmText: 'Delete',
        cancelText: 'Cancel',
        type: 'danger'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.deleteTenant(tenant.tenantId);
      }
    });
  }

  onToggleStatus(tenant: TenantListDto): void {
    const action = tenant.isActive ? 'deactivate' : 'activate';
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: {
        title: `${action.charAt(0).toUpperCase() + action.slice(1)} Tenant`,
        message: `Are you sure you want to ${action} "${tenant.tenantName}"?`,
        confirmText: action.charAt(0).toUpperCase() + action.slice(1),
        cancelText: 'Cancel',
        type: tenant.isActive ? 'warning' : 'primary'
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.toggleTenantStatus(tenant.tenantId, !tenant.isActive);
      }
    });
  }

  private deleteTenant(tenantId: number): void {
    this.tenantApiService.deleteTenant(tenantId).subscribe({
      next: () => {
        this.snackBar.open('Tenant deleted successfully', 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
        this.loadTenants(); // Reload the list
      },
      error: (error) => {
        console.error('Error deleting tenant:', error);
        this.snackBar.open('Failed to delete tenant: ' + (error.message || 'Unknown error'), 'Close', {
          duration: 5000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  private toggleTenantStatus(tenantId: number, isActive: boolean): void {
    this.tenantApiService.setTenantActiveStatus(tenantId, isActive).subscribe({
      next: () => {
        const action = isActive ? 'activated' : 'deactivated';
        this.snackBar.open(`Tenant ${action} successfully`, 'Close', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
        this.loadTenants(); // Reload the list
      },
      error: (error) => {
        console.error('Error updating tenant status:', error);
        this.snackBar.open('Failed to update tenant status: ' + (error.message || 'Unknown error'), 'Close', {
          duration: 5000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  getStatusColor(isActive: boolean): string {
    return isActive ? 'primary' : 'warn';
  }

  getStatusText(isActive: boolean): string {
    return isActive ? 'Active' : 'Inactive';
  }

  getDatabaseStatusColor(isProvisioned: boolean): string {
    return isProvisioned ? 'primary' : 'accent';
  }

  getDatabaseStatusText(isProvisioned: boolean): string {
    return isProvisioned ? 'Provisioned' : 'Pending';
  }
}