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
    MatDialogModule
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

  constructor(private dialogRef: MatDialogRef<CreateUserComponent>,
    private roleAdminService: RoleAdminService,
  ) {}

  createUser(): void {
    //createUser
    this.roleAdminService.createUser()
    // Close the dialog and pass the user data back
    this.dialogRef.close(this.user);
  }
}