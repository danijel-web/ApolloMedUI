import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { TenantApiService } from '../../../../services/tenant-api.service';
import { TenantDto, UpdateTenantDto } from '@shared/models/tenant-management/tenant.dto';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-tenant-edit',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSelectModule,
    MatCheckboxModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatSnackBarModule,
    TranslateModule
  ],
  templateUrl: './tenant-edit.component.html',
  styleUrl: './tenant-edit.component.css'
})
export class TenantEditComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private tenantApiService = inject(TenantApiService);
  private snackBar = inject(MatSnackBar);

  // Form and state signals
  tenantForm!: FormGroup;
  loading = signal(false);
  loadingTenant = signal(false);
  error = signal<string | null>(null);
  tenant = signal<TenantDto | null>(null);

  tenantId: number = 0;

  // Plan options
  planOptions = [
    { value: 'Basic', label: 'Basic' },
    { value: 'Standard', label: 'Standard' },
    { value: 'Premium', label: 'Premium' },
    { value: 'Enterprise', label: 'Enterprise' }
  ];

  ngOnInit(): void {
    this.tenantId = Number(this.route.snapshot.paramMap.get('id'));
    this.initializeForm();
    this.loadTenant();
  }

  private initializeForm(): void {
    this.tenantForm = this.fb.group({
      tenantName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]],
      databaseName: ['', [
        Validators.required,
        Validators.maxLength(100),
        Validators.pattern(/^[a-zA-Z][a-zA-Z0-9_]*$/)
      ]],
      connectionString: ['', [
        Validators.maxLength(500)
      ]],
      contactEmail: ['', [
        Validators.email,
        Validators.maxLength(100)
      ]],
      contactPhone: ['', [
        Validators.maxLength(20)
      ]],
      planType: ['Standard'],
      isActive: [true],
      customDomain: ['', [
        Validators.maxLength(255),
        Validators.pattern(/^([a-z0-9]+(-[a-z0-9]+)*\.)+[a-z]{2,}$/)
      ]]
    });
  }

  private loadTenant(): void {
    this.loadingTenant.set(true);
    this.error.set(null);

    this.tenantApiService.getTenant(this.tenantId).subscribe({
      next: (tenant) => {
        this.tenant.set(tenant);
        this.populateForm(tenant);
        this.loadingTenant.set(false);
      },
      error: (error) => {
        console.error('Error loading tenant:', error);
        this.error.set(error.message || 'Failed to load tenant');
        this.loadingTenant.set(false);
        this.snackBar.open('Failed to load tenant: ' + (error.message || 'Unknown error'), 'Close', {
          duration: 5000,
          horizontalPosition: 'right',
          verticalPosition: 'top'
        });
      }
    });
  }

  private populateForm(tenant: TenantDto): void {
    this.tenantForm.patchValue({
      tenantName: tenant.tenantName,
      databaseName: tenant.databaseName,
      connectionString: tenant.connectionString,
      contactEmail: tenant.contactEmail,
      contactPhone: tenant.contactPhone,
      planType: tenant.planType,
      isActive: tenant.isActive,
      customDomain: tenant.customDomain
    });
  }

  onSubmit(): void {
    if (this.tenantForm.valid) {
      this.loading.set(true);
      this.error.set(null);

      const formData: UpdateTenantDto = {
        tenantName: this.tenantForm.value.tenantName,
        databaseName: this.tenantForm.value.databaseName,
        connectionString: this.tenantForm.value.connectionString || undefined,
        contactEmail: this.tenantForm.value.contactEmail || undefined,
        contactPhone: this.tenantForm.value.contactPhone || undefined,
        planType: this.tenantForm.value.planType || undefined,
        isActive: this.tenantForm.value.isActive,
        customDomain: this.tenantForm.value.customDomain || undefined
      };

      this.tenantApiService.updateTenant(this.tenantId, formData).subscribe({
        next: (updatedTenant) => {
          this.loading.set(false);
          this.snackBar.open(`Tenant "${updatedTenant.tenantName}" updated successfully`, 'Close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
          this.router.navigate(['/tenant-management/tenants']);
        },
        error: (error) => {
          console.error('Error updating tenant:', error);
          this.loading.set(false);
          this.error.set(error.message || 'Failed to update tenant');
          this.snackBar.open('Failed to update tenant: ' + (error.message || 'Unknown error'), 'Close', {
            duration: 5000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.router.navigate(['/tenant-management/tenants']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.tenantForm.controls).forEach(key => {
      const control = this.tenantForm.get(key);
      control?.markAsTouched();
    });
  }

  // Getter methods for form validation
  get tenantName() { return this.tenantForm.get('tenantName'); }
  get databaseName() { return this.tenantForm.get('databaseName'); }
  get connectionString() { return this.tenantForm.get('connectionString'); }
  get contactEmail() { return this.tenantForm.get('contactEmail'); }
  get contactPhone() { return this.tenantForm.get('contactPhone'); }
  get customDomain() { return this.tenantForm.get('customDomain'); }
}