import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'; // Import for loading spinner
import { logService } from 'apps/admin-portal/src/app/services/log.service'; // Adjust the import path as necessary
import { RoleAdminService } from '../../../services/role-admin.service';
import { HasPermissionDirective } from '@shared/directives/has-permission.directive'; // Import the directive

@Component({
  selector: 'app-audit-logs',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatProgressSpinnerModule, // Add spinner module
    HasPermissionDirective
  ],
  templateUrl: './audit-logs.component.html',
  styleUrls: ['./audit-logs.component.css']
})
export class AuditLogsComponent implements OnInit {
 displayedColumns: string[] = ['requestTimestamp', 'requestPath', 'requestMethod', 'responseStatusCode', 'durationMs'];dataSource: any[] = [];
  totalLogs = 0;
  pageSize = 10;
  isLoading = true; // Loading state

//   durationMs

// id

// requestBody

// requestMethod

// requestPath

// requestQueryString

// requestTimestamp

// responseBody

// responseStatusCode

// responseTimestamp

  constructor(private logService: logService, private roleService: RoleAdminService) {}

  ngOnInit(): void {
    this.fetchLogs(1, this.pageSize);
  }

  fetchLogs(pageNumber: number, pageSize: number): void {
    this.isLoading = true; // Show spinner
    this.logService.getLogs(pageNumber, pageSize).subscribe({
      next: (response: any) => {
        debugger
        this.dataSource = response.data.items || [];
        this.totalLogs = response.data.totalCount || 0; // Assuming the API provides totalCount
        this.isLoading = false; // Hide spinner
      },
      error: (err) => {
        console.error('Error fetching logs:', err);
        this.isLoading = false; // Hide spinner even on error
      }
    });
  }

  onPageChange(event: any): void {
    this.fetchLogs(event.pageIndex + 1, event.pageSize);
  }
}