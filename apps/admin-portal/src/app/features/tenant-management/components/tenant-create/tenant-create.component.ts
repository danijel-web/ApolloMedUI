import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TranslateModule } from '@ngx-translate/core';
import { TenantApiService } from '../../../../services/tenant-api.service';
import { CreateTenantDto } from '@shared/models/tenant-management/tenant.dto';
import { MatSnackBar } from '@angular/material/snack-bar';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-tenant-create',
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
    MatSnackBarModule,
    TranslateModule
  ],
  templateUrl: './tenant-create.component.html',
  styleUrl: './tenant-create.component.css'
})
export class TenantCreateComponent implements OnInit {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private tenantApiService = inject(TenantApiService);
  private snackBar = inject(MatSnackBar);

  // Form and state signals
  tenantForm!: FormGroup;
  loading = signal(false);
  error = signal<string | null>(null);
  subdomainChecking = signal(false);
  subdomainAvailable = signal<boolean | null>(null);

  // Plan options
  planOptions = [
    { value: 'Basic', label: 'Basic' },
    { value: 'Standard', label: 'Standard' },
    { value: 'Premium', label: 'Premium' },
    { value: 'Enterprise', label: 'Enterprise' }
  ];

  ngOnInit(): void {
    this.initializeForm();
    this.setupSubdomainValidation();
  }

  private initializeForm(): void {
    this.tenantForm = this.fb.group({
      tenantName: ['', [
        Validators.required,
        Validators.minLength(2),
        Validators.maxLength(100)
      ]],
      subdomain: ['', [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
        Validators.pattern(/^[a-z0-9]+(-[a-z0-9]+)*$/)
      ]],
      databaseName: ['', [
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

    // Auto-generate database name based on tenant name
    this.tenantForm.get('tenantName')?.valueChanges.subscribe(value => {
      if (value && !this.tenantForm.get('databaseName')?.value) {
        const dbName = this.generateDatabaseName(value);
        this.tenantForm.get('databaseName')?.setValue(dbName);
      }
    });

    // Auto-generate subdomain based on tenant name
    this.tenantForm.get('tenantName')?.valueChanges.subscribe(value => {
      if (value && !this.tenantForm.get('subdomain')?.value) {
        const subdomain = this.generateSubdomain(value);
        this.tenantForm.get('subdomain')?.setValue(subdomain);
      }
    });
  }

  private generateDatabaseName(tenantName: string): string {
    // Convert to valid database name format
    const cleaned = tenantName
      .replace(/[^a-zA-Z0-9\s]/g, '')
      .replace(/\s+/g, '_')
      .replace(/^[^a-zA-Z]/, 'T_');
    
    return `ApolloMed_${cleaned}`;
  }

  private generateSubdomain(tenantName: string): string {
    // Convert to valid subdomain format
    return tenantName
      .toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .replace(/\s+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  onSubmit(): void {
    if (this.tenantForm.valid) {
      this.loading.set(true);
      this.error.set(null);

      const formData: CreateTenantDto = {
        tenantName: this.tenantForm.value.tenantName,
        subdomain: this.tenantForm.value.subdomain,
        databaseName: this.tenantForm.value.databaseName || undefined,
        connectionString: this.tenantForm.value.connectionString || undefined,
        contactEmail: this.tenantForm.value.contactEmail || undefined,
        contactPhone: this.tenantForm.value.contactPhone || undefined,
        planType: this.tenantForm.value.planType || undefined,
        isActive: this.tenantForm.value.isActive,
        customDomain: this.tenantForm.value.customDomain || undefined
      };

      this.tenantApiService.createTenant(formData).subscribe({
        next: (createdTenant) => {
          this.loading.set(false);
          this.snackBar.open(`Tenant "${createdTenant.tenantName}" created successfully`, 'Close', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top'
          });
          this.router.navigate(['/tenant-management/tenants']);
        },
        error: (error) => {
          console.error('Error creating tenant:', error);
          this.loading.set(false);
          this.error.set(error.message || 'Failed to create tenant');
          this.snackBar.open('Failed to create tenant: ' + (error.message || 'Unknown error'), 'Close', {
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

  private setupSubdomainValidation(): void {
    this.tenantForm.get('subdomain')?.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      switchMap(subdomain => {
        if (!subdomain || subdomain.length < 3) {
          return of(null);
        }
        this.subdomainChecking.set(true);
        return this.tenantApiService.checkSubdomainAvailability(subdomain);
      })
    ).subscribe({
      next: (available) => {
        this.subdomainChecking.set(false);
        this.subdomainAvailable.set(available);
      },
      error: (error) => {
        console.error('Error checking subdomain availability:', error);
        this.subdomainChecking.set(false);
        this.subdomainAvailable.set(null);
      }
    });
  }

  private markFormGroupTouched(): void {
    Object.keys(this.tenantForm.controls).forEach(key => {
      const control = this.tenantForm.get(key);
      control?.markAsTouched();
    });
  }

  // Getter methods for form validation
  get tenantName() { return this.tenantForm.get('tenantName'); }
  get subdomain() { return this.tenantForm.get('subdomain'); }
  get databaseName() { return this.tenantForm.get('databaseName'); }
  get connectionString() { return this.tenantForm.get('connectionString'); }
  get contactEmail() { return this.tenantForm.get('contactEmail'); }
  get contactPhone() { return this.tenantForm.get('contactPhone'); }
  get customDomain() { return this.tenantForm.get('customDomain'); }
}