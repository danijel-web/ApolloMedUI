import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { logService } from 'apps/admin-portal/src/app/services/log.service'; // Adjust the import path as necessary

@Component({
  selector: 'app-audit-logs',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  templateUrl: './audit-logs.component.html',
  styleUrls: ['./audit-logs.component.css']
})
export class AuditLogsComponent {
  displayedColumns: string[] = ['timestamp', 'user', 'action', 'details'];
  
  constructor(private logservice: logService) { } // Inject your logging service here

  ngOnInit(): void {
    this.logservice.getLogs(1, 10).subscribe(
      (response) => {
        debugger;
        console.log('Logs fetched successfully:', response);
        // Process the response if needed
      })
  }
  auditLogs = [
    {
      timestamp: '2025-05-08 10:00:00',
      user: 'John Doe',
      action: 'Login',
      details: 'User logged in successfully.'
    },
    {
      timestamp: '2025-05-08 10:15:00',
      user: 'Jane Smith',
      action: 'Update',
      details: 'Updated user profile information.'
    },
    {
      timestamp: '2025-05-08 10:30:00',
      user: 'Admin',
      action: 'Delete',
      details: 'Deleted a user account.'
    },
    {
      timestamp: '2025-05-08 11:00:00',
      user: 'Alice Brown',
      action: 'Create',
      details: 'Created a new project.'
    },
    {
      timestamp: '2025-05-08 11:15:00',
      user: 'Bob White',
      action: 'Logout',
      details: 'User logged out successfully.'
    },
    {
      timestamp: '2025-05-08 11:30:00',
      user: 'Charlie Green',
      action: 'Access',
      details: 'Accessed restricted area.'
    },
    {
      timestamp: '2025-05-08 12:00:00',
      user: 'Diana Black',
      action: 'Update',
      details: 'Updated system settings.'
    }
  ];
}