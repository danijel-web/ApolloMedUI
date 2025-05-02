import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [RouterModule ,MatIconModule,FormsModule,CommonModule],
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  title = 'Dashboard'; // Title for the page

  breadcrumbs = [
    { label: 'Dashboard', url: '/dashboards/dashboard1', isActive: false },
    { label: 'Treeview', url: '', isActive: true }
  ];
}
