import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray, ReactiveFormsModule, FormsModule } from '@angular/forms'; // Added FormsModule for ngModel
import { ActivatedRoute, Router, RouterModule } from '@angular/router'; // Added RouterModule
import { CommonModule } from '@angular/common';
import { Subject, forkJoin, of, throwError } from 'rxjs'; // Added forkJoin, of, throwError
import { takeUntil, switchMap, map, catchError } from 'rxjs/operators'; // Added map, catchError
// Import Angular Material modules if used
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';
import { RoleAdminService } from '../../../../services/role-admin.service';
import { NotificationService } from '@shared/services/notification.service'; // Import NotificationService
// Import models/interfaces from correct path alias
import { PermissionGroupDto, PermissionDto } from '@shared/models/admin/roles/permission.dto';
import { RoleDto, RoleCreateDto, RoleUpdateDto } from '@shared/models/admin/roles/role.dto';

// Define ViewModels used in the component
interface PermissionViewModel extends PermissionDto {
  assigned: boolean;
}

interface PermissionGroupViewModel {
  featureName: string;
  permissions: PermissionViewModel[];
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
  isLoading = true;
  isSaving = false;
  permissionGroups: PermissionGroupViewModel[] = []; // Use view model
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private roleAdminService: RoleAdminService,
    private notificationService: NotificationService // Inject NotificationService
  ) {}

  // Alternative using inject function:
  // private fb = inject(FormBuilder);
  // private route = inject(ActivatedRoute);
  // private router = inject(Router);
  // private roleAdminService = inject(RoleAdminService);
  // private notificationService = inject(NotificationService);


  ngOnInit(): void {
    this.initializeForm();
    // Determine mode and load data
    this.route.paramMap.pipe(
        takeUntil(this.destroy$),
        switchMap(params => {
            this.roleId = params.get('id');
            this.isEditMode = !!this.roleId;
            this.isLoading = true; // Start loading

            // Fetch all permissions first
            const permissions$ = this.roleAdminService.getAllPermissions();

            // If editing, also fetch role details and assigned permissions
            const roleDetails$ = this.isEditMode ? this.roleAdminService.getRole(this.roleId!) : of(null);
            const assignedPermissions$ = this.isEditMode ? this.roleAdminService.getRolePermissions(this.roleId!) : of([]);

            return forkJoin({
                allPermissions: permissions$,
                roleDetails: roleDetails$,
                assignedPermissionIds: assignedPermissions$
            });
        }),
        catchError((err: any) => {
             const errorMsg = `Error loading data for role edit: ${err.message || err}`;
             console.error(errorMsg);
             this.notificationService.showError(errorMsg);
             this.isLoading = false;
             this.router.navigate(['/admin/roles']); // Navigate back on error
             return of(null); // Use imported 'of'
        })
    )
      .subscribe(result => {
          // Type assertion for result based on forkJoin structure
          const typedResult = result as {
              allPermissions: PermissionGroupDto[];
              roleDetails: RoleDto | null;
              assignedPermissionIds: number[];
          } | null;

          if (!typedResult) return; // Exit if loading failed

          const { allPermissions, roleDetails, assignedPermissionIds } = typedResult;

          // Process and group all permissions
          this.permissionGroups = this.groupPermissions(allPermissions, assignedPermissionIds);

          // If editing, patch the form
          if (this.isEditMode && roleDetails) {
              this.roleForm.patchValue({
                  id: roleDetails.id,
                  name: roleDetails.name,
                  // description: roleDetails.description // If description is used
              });
          }
          this.isLoading = false; // Loading finished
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

  // Helper to transform PermissionGroupDto[] into UI model with assigned status
  private groupPermissions(groups: PermissionGroupDto[], assignedIds: number[]): PermissionGroupViewModel[] {
      const assignedSet = new Set(assignedIds);
      return groups.map((group: PermissionGroupDto) => ({
          featureName: group.featureName,
          permissions: group.permissions.map((perm: PermissionDto) => ({ // Use imported PermissionDto
              ...perm,
              assigned: assignedSet.has(perm.id)
          }))
      }));
  }


  // Helper to get assigned permission IDs from the UI state (checkboxes)
  private getSelectedPermissionIds(): number[] {
    const selectedIds: number[] = [];
    this.permissionGroups.forEach((group: PermissionGroupViewModel) => { // Add type
      group.permissions.forEach((perm: PermissionViewModel) => { // Add type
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
    const roleDetails: RoleUpdateDto | RoleCreateDto = { // Use imported DTO types
      name: this.roleForm.value.name,
      // description: this.roleForm.value.description // If description is used
    };
    const assignedPermissionIds = this.getSelectedPermissionIds();

    console.log('Saving role data:', roleDetails);
    console.log('Assigned Permission IDs:', assignedPermissionIds);

    if (this.isEditMode && this.roleId) {
      // Update existing role and its permissions
      const updateRole$ = this.roleAdminService.updateRole(this.roleId, roleDetails as RoleUpdateDto); // Use imported DTO
      const updatePermissions$ = this.roleAdminService.updateRolePermissions(this.roleId, assignedPermissionIds);

      // Execute both updates
      forkJoin([updateRole$, updatePermissions$]).pipe( // Use imported forkJoin
        takeUntil(this.destroy$),
        catchError((err: any) => {
            const errorMsg = `Error updating role: ${err.message || err}`;
            console.error(errorMsg);
            this.notificationService.showError(errorMsg);
            this.isSaving = false;
            return throwError(() => err);
        })
      ).subscribe(() => {
          // console.log("Role updated successfully");
          this.notificationService.showSuccess(`Role "${this.roleForm.value.name}" updated successfully.`);
          // Use relative navigation to go back to the parent (list) route
          this.router.navigate(['../'], { relativeTo: this.route });
          // No need to set isSaving = false here, navigation happens
      });

    } else {
      // Create new role - need to create role first, get ID, then assign permissions
      this.roleAdminService.createRole(roleDetails as RoleCreateDto).pipe( // Use imported DTO
        takeUntil(this.destroy$),
        switchMap((createdRole: RoleDto) => { // Use imported DTO
            console.log("Role created:", createdRole);
            // Now assign permissions to the newly created role
            return this.roleAdminService.updateRolePermissions(createdRole.id, assignedPermissionIds);
        }),
        catchError((err: any) => {
            const errorMsg = `Error creating role or assigning permissions: ${err.message || err}`;
            console.error(errorMsg);
            this.notificationService.showError(errorMsg);
            // Consider attempting to delete the created role if permission assignment fails
            this.isSaving = false;
            return throwError(() => err);
        })
      ).subscribe(() => {
          // console.log("Role created and permissions assigned successfully");
          this.notificationService.showSuccess(`Role "${roleDetails.name}" created successfully.`);
          // Use relative navigation to go back to the parent (list) route
          this.router.navigate(['../'], { relativeTo: this.route });
          // No need to set isSaving = false here, navigation happens
      });
    }
  }

  cancel(): void {
    // Navigate relative to the parent of the current activated route
    // This should reliably go back to the '/roles' list view
    this.router.navigate(['.'], { relativeTo: this.route.parent });
  }
}