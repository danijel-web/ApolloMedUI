import { Component } from '@angular/core';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { RoleAdminService } from 'apps/admin-portal/src/app/services/role-admin.service';

@Component({
  selector: 'app-create-user',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogModule,
    
  ],
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent {
  user = {
    userName: '',
    email: '',
    password: ''
  };

  role: any; // Example role

  roles: any[] // Example roles

  constructor(private dialogRef: MatDialogRef<CreateUserComponent>,
    private roleAdminService: RoleAdminService, private roleManagement: RoleAdminService
  ) {}

  ngOnInit(): void {

    this.roles=this.roleManagement.getSystemRoles();
   debugger
  }

  createUser(): void {
    //createUser
    this.roleAdminService.registerUser(this.user).subscribe({
      next: () => {
        console.log('User registered successfully.');
        this.dialogRef.close(this.user); // Close the dialog after successful registration
      },
      error: (err) => {
        console.error('Error registering user:', err);
        // Optionally, show an error notification or message to the user
      }
    });
    
   // this.dialogRef.close(this.user);
  }
}