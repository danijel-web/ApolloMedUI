import { Component, OnInit, ViewChild } from '@angular/core'; // Added ViewChild
import { Router, RouterModule } from '@angular/router'; // Added RouterModule
import { CommonModule } from '@angular/common'; // Added CommonModule
// Import services needed to fetch roles (e.g., RoleService)
// Import Angular Material components if used
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
// Import HasPermissionDirective if used in template
import { HasPermissionDirective } from '@shared/directives/has-permission.directive';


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
    HasPermissionDirective // Import if used in template
  ],
  templateUrl: './role-list.component.html',
  styleUrls: ['./role-list.component.css']
})
export class RoleListComponent implements OnInit {

  // Properties for table data, columns, pagination, etc.
  // Properties for table data, columns, pagination, etc.
  displayedColumns: string[] = ['name', 'description', 'actions'];
  dataSource = new MatTableDataSource<any>(); // Replace 'any' with Role interface/model

  @ViewChild(MatPaginator) paginator!: MatPaginator; // Use definite assignment
  @ViewChild(MatSort) sort!: MatSort; // Use definite assignment

  isLoading = false;

  constructor(
    private router: Router
    // Inject RoleService, NotificationService etc.
  ) { }

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.isLoading = true;
    // Call service to fetch roles
    // Example: this.roleService.getRoles().subscribe(...)
    console.log('TODO: Load roles');
    // Simulate loading finished
    setTimeout(() => this.isLoading = false, 500);
  }

  editRole(roleId: string): void {
    this.router.navigate(['/admin/roles', roleId, 'edit']); // Adjust route as needed
  }

  createNewRole(): void {
    this.router.navigate(['/admin/roles/new']); // Adjust route as needed
  }

  deleteRole(roleId: string, roleName: string): void {
    // Add confirmation dialog
    console.log(`TODO: Delete role ${roleName} (${roleId})`);
    // Call service to delete role, then reload list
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