import { Component, OnInit, ViewChild, inject, AfterViewInit } from '@angular/core';
import { Router, RouterModule, ActivatedRoute } from '@angular/router'; // Added ActivatedRoute
import { CommonModule } from '@angular/common';
import { RoleAdminService } from '../../../../services/role-admin.service';
import { NotificationService } from '@shared/services/notification.service';
import { RoleDto } from '@shared/models/admin/roles/role.dto';
// Import Angular Material components
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog'; // Import MatDialog
import { ConfirmationDialogComponent, ConfirmationDialogData } from '@shared/components/confirmation-dialog/confirmation-dialog.component';
import { HasPermissionDirective } from '@shared/directives/has-permission.directive'; // Import the directive


@Component({
  selector: 'app-role-list',
  standalone: true, // Make component standalone
  imports: [ // Import necessary modules directly
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    HasPermissionDirective // Add the directive to imports
  ],
  templateUrl: './role-list.component.html',
  styleUrls: ['./role-list.component.css']
})
export class RoleListComponent implements OnInit, AfterViewInit {

  // Properties for table data, columns, pagination, etc.
  // Properties for table data, columns, pagination, etc.
  displayedColumns: string[] = ['name', 'actions']; // Removed description for now
  dataSource = new MatTableDataSource<RoleDto>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  isLoading = false;

  constructor(
    private router: Router,
    private route: ActivatedRoute, // Inject ActivatedRoute
    private roleAdminService: RoleAdminService,
    private notificationService: NotificationService,
    private dialog: MatDialog
  ) { }

  // Alternative using inject function:
  // private router = inject(Router);
  // private roleAdminService = inject(RoleAdminService);
  // private notificationService = inject(NotificationService);


  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.isLoading = true;
    this.roleAdminService.getRoles().subscribe({
      next: (roles) => {
        this.dataSource.data = roles;
        // Paginator and Sort are assigned in ngAfterViewInit
        this.isLoading = false;
        console.log('Roles loaded:', roles);
      },
      error: (err: Error) => { // Add type
        console.error('Error loading roles:', err);
        this.notificationService.showError(`Failed to load roles: ${err.message}`);
        this.isLoading = false;
      }
    });
  }

  editRole(roleId: string): void {
    // Navigate relative to the current activated route
    this.router.navigate([roleId, 'edit'], { relativeTo: this.route });
  }

  createNewRole(): void {
    // Navigate relative to the current activated route
    this.router.navigate(['new'], { relativeTo: this.route });
  }

  deleteRole(roleId: string, roleName: string): void {
    const dialogData: ConfirmationDialogData = {
      title: 'Confirm Deletion',
      message: `Are you sure you want to delete the role "${roleName}"? This action cannot be undone.`,
      confirmButtonText: 'Delete'
    };

    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      data: dialogData,
      width: '400px' // Adjust width as needed
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) { // Proceed only if confirmed
        console.log(`Attempting to delete role ${roleName} (${roleId})`);
        this.isLoading = true; // Show loading indicator during delete
        this.roleAdminService.deleteRole(roleId).subscribe({
          next: () => {
            this.notificationService.showSuccess(`Role "${roleName}" deleted successfully.`);
            this.loadRoles();
          },
          error: (err: Error) => {
            console.error(`Error deleting role ${roleName}:`, err);
            this.notificationService.showError(`Failed to delete role "${roleName}": ${err.message}`);
            this.isLoading = false;
          }
        });
      } else {
        console.log(`Deletion of role "${roleName}" cancelled.`);
      }
    });
    // Original subscribe logic moved inside dialogRef.afterClosed()
  }

  // Add ngAfterViewInit for paginator/sort assignment if using Material Table
  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
}