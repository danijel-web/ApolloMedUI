import { Directive, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators'; // If subscribing to permission changes later
import { PermissionService } from '../services/permission.service';

@Directive({
  selector: '[appHasPermission]', // Attribute selector
  standalone: true // Make it standalone for easier use
})
export class HasPermissionDirective implements OnInit, OnDestroy {
  private permissionService = inject(PermissionService);
  private templateRef = inject(TemplateRef<any>);
  private viewContainer = inject(ViewContainerRef);

  private requiredPermissions: string[] = [];
  private logicalOp: 'AND' | 'OR' = 'OR'; // Default: User needs at least one permission
  private hasView = false;
  private destroy$ = new Subject<void>();

  /**
   * Input property to receive the required permission(s).
   * Can be a single string or an array of strings.
   */
  @Input('appHasPermission') set permissions(value: string | string[]) {
    this.requiredPermissions = Array.isArray(value) ? value : [value];
    this.updateView();
  }

  /**
   * Optional input to change the logical operator.
   * 'AND': User must have ALL permissions.
   * 'OR': User must have AT LEAST ONE permission (default).
   */
  @Input('appHasPermissionOp') set operator(value: 'AND' | 'OR') {
    this.logicalOp = value === 'AND' ? 'AND' : 'OR';
    this.updateView();
  }

  ngOnInit(): void {
    // Initial check - though the Input setter usually handles it first
    this.updateView();

    // Optional: Subscribe to permission changes if your PermissionService emits events
    // this.permissionService.permissionChanges$ // Assuming an observable exists
    //   .pipe(takeUntil(this.destroy$))
    //   .subscribe(() => this.updateView());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private updateView(): void {
    if (this.checkPermissions()) {
      if (!this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      }
    } else {
      if (this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    }
  }

  private checkPermissions(): boolean {
    if (!this.requiredPermissions || this.requiredPermissions.length === 0) {
      return true; // No permissions required, show the element
    }

    if (this.logicalOp === 'AND') {
      // User must have ALL required permissions
      return this.requiredPermissions.every(perm => this.permissionService.hasPermission(perm));
    } else {
      // User must have AT LEAST ONE of the required permissions
      return this.requiredPermissions.some(perm => this.permissionService.hasPermission(perm));
    }
  }
}

/*
Usage Examples in HTML:

<!-- Show if user has EITHER PatientRecord.Read OR PatientRecord.Write -->
<div *appHasPermission="['PatientRecord.Read', 'PatientRecord.Write']">
  Patient Info...
</div>

<!-- Show if user has PatientRecord.Read -->
<button *appHasPermission="'PatientRecord.Read'">View Details</button>

<!-- Show if user has BOTH PatientRecord.Write AND PatientRecord.Delete -->
<button *appHasPermission="['PatientRecord.Write', 'PatientRecord.Delete']; op 'AND'">
  Save & Delete
</button>

<!-- Use constants imported into the component -->
<div *appHasPermission="[AppPermissions.PatientRead]">...</div>

*/