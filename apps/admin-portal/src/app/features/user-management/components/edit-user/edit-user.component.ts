import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { RoleAdminService } from 'apps/admin-portal/src/app/services/role-admin.service';
import { NotificationService } from '@shared/services/notification.service';

@Component({
  selector: 'app-edit-user',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDialogModule
  ],
  templateUrl: './edit-user.component.html',
  styleUrls: ['./edit-user.component.css']
})
export class EditUserComponent  {
  user = {
    name: '',
    role: ''
  };

  roles: any[] // Example roles

  constructor(
    private dialogRef: MatDialogRef<EditUserComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private roleManagement: RoleAdminService,
    private notificationService: NotificationService,
  ) {
    // Initialize user data from the dialog input
    this.user = { ...data };
  }

  ngOnInit(): void {
    this.user.name=this.roleManagement.getUsername();
    
    this.user.role=this.roleManagement.getUserRole();
    this.roles=this.roleManagement.getSystemRoles();
    debugger
  }

  // constructor(
  //   private router: Router,
  //   private route: ActivatedRoute,
   
  //   private dialog: MatDialog
  // ) {}

  saveChanges(): void {
    console.log('Updated User:', this.user);
    this.dialogRef.close(this.user); // Pass updated user data back to the parent
  }
}