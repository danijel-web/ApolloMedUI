import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule, FormsModule } from '@angular/forms'; // Added FormsModule for ngModel
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; // Added RouterModule
import { CommonModule } from '@angular/common'; // Added CommonModule
import { Subject } from 'rxjs';
import { takeUntil, switchMap } from 'rxjs/operators';
// Import Angular Material modules if used
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card'; // Example if using cards
// Import services (RoleService, PermissionService, NotificationService)
// Import models/interfaces (Role, PermissionGroup)

interface PermissionGroup {
  featureName: string;
  permissions: { id: number; actionName: string; permissionCode: string; description?: string; assigned: boolean }[];
}

// Import HasPermissionDirective if used in template
// import { HasPermissionDirective } from '@shared/directives/has-permission.directive';


@Component({
  selector: 'app-role-edit',
  standalone: true, // Make component standalone
  imports: [ // Import necessary modules directly
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule, // Needed for [(ngModel)] on checkboxes
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    MatCardModule,
    // HasPermissionDirective // Import if used in template
  ],
  templateUrl: './role-edit.component.html',
  styleUrls: ['./role-edit.component.css']
})
export class RoleEditComponent implements OnInit, OnDestroy {
  roleForm!: FormGroup; // Use definite assignment assertion or initialize in constructor
  isEditMode = false;
  roleId: string | null = null;
  isLoading = false;
  isSaving = false;
  permissionGroups: PermissionGroup[] = []; // To display grouped permissions
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router
    // Inject RoleService, PermissionService, NotificationService
  ) {}

  ngOnInit(): void {
    this.initializeForm();
    this.loadPermissions(); // Load available permissions first

    this.route.paramMap
      .pipe(takeUntil(this.destroy$))
      .subscribe(params => {
        this.roleId = params.get('id');
        this.isEditMode = !!this.roleId;
        if (this.isEditMode) {
          this.loadRoleData();
        } else {
          // Reset form for new role (already done by initializeForm)
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  initializeForm(): void {
    this.roleForm = this.fb.group({
      id: [null], // Hidden or disabled in UI for edit mode
      name: ['', Validators.required],
      description: [''],
      // Permissions will be handled separately, maybe via checkboxes linked to permissionGroups
    });
  }

  loadPermissions(): void {
    this.isLoading = true;
    // TODO: Call a service (e.g., PermissionService or RoleService)
    // to fetch ALL available permissions from the backend API.
    // The backend should return them potentially grouped by FeatureName.
    console.log('TODO: Load all available permissions');
    // Example structure after fetching and grouping:
    this.permissionGroups = [
      { featureName: 'PatientRecord', permissions: [
          { id: 25, actionName: 'Read', permissionCode: 'PatientRecord.Read', description: 'Allows viewing patient records', assigned: false },
          { id: 26, actionName: 'Create', permissionCode: 'PatientRecord.Create', description: 'Allows creating patient records', assigned: false },
          // ... other PatientRecord permissions
      ]},
      { featureName: 'Appointment', permissions: [
          { id: 19, actionName: 'Read', permissionCode: 'Appointment.Read', description: 'Allows viewing appointments', assigned: false },
          // ... other Appointment permissions
      ]},
      // ... other feature groups
    ];
    this.isLoading = false; // Set to false after data is processed
  }


  loadRoleData(): void {
    if (!this.roleId) return;
    this.isLoading = true;
    // TODO: Call RoleService to get role details AND its assigned permissions by roleId
    console.log(`TODO: Load role data for ID: ${this.roleId}`);
    // Example response simulation:
    const mockRoleData = {
      id: this.roleId,
      name: 'Doctor',
      description: 'Healthcare provider role.',
      assignedPermissionCodes: ['PatientRecord.Read', 'Appointment.Read', 'Appointment.Create'] // Example
    };

    this.roleForm.patchValue({
      id: mockRoleData.id,
      name: mockRoleData.name,
      description: mockRoleData.description
    });

    // Mark checkboxes based on assigned permissions
    this.permissionGroups.forEach(group => {
      group.permissions.forEach(perm => {
        perm.assigned = mockRoleData.assignedPermissionCodes.includes(perm.permissionCode);
      });
    });

    this.isLoading = false;
  }

  // Helper to get assigned permission IDs from the UI state
  private getSelectedPermissionIds(): number[] {
    const selectedIds: number[] = [];
    this.permissionGroups.forEach(group => {
      group.permissions.forEach(perm => {
        if (perm.assigned) {
          selectedIds.push(perm.id);
        }
      });
    });
    return selectedIds;
  }

  onSubmit(): void {
    if (this.roleForm.invalid) {
      this.roleForm.markAllAsTouched(); // Show validation errors
      return;
    }

    this.isSaving = true;
    const roleData = this.roleForm.value;
    const assignedPermissionIds = this.getSelectedPermissionIds();

    // Include assigned permissions in the payload
    const payload = {
      ...roleData,
      permissionIds: assignedPermissionIds
    };

    console.log('TODO: Save role data:', payload);

    if (this.isEditMode) {
      // Call RoleService.updateRole(this.roleId, payload)
    } else {
      // Call RoleService.createRole(payload)
    }

    // Example success handling:
    // .subscribe({
    //   next: () => {
    //     this.notificationService.showSuccess('Role saved successfully!');
    //     this.router.navigate(['/admin/roles']); // Adjust route
    //     this.isSaving = false;
    //   },
    //   error: (err) => {
    //     this.notificationService.showError('Failed to save role.');
    //     console.error(err);
    //     this.isSaving = false;
    //   }
    // });

    // Simulate save finished
    setTimeout(() => {
        this.isSaving = false;
        this.router.navigate(['/admin/roles']); // Navigate back on success
    }, 1000);
  }

  cancel(): void {
    this.router.navigate(['/admin/roles']); // Adjust route as needed
  }
}