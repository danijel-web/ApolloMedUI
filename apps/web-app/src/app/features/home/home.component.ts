import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    RouterLink,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatBadgeModule,
    MatDividerModule 
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  workList = [
    { time: '09:00 AM', name: 'Juha Lahtinen – 240545-123Y', type: 'Remote Appointment' },
    { time: '09:45 AM', name: 'Kaarina Mäkinen – 210637-963A', type: 'Remote Appointment' },
    { time: '10:30 AM', name: 'Antti Virtanen – 060526-741B', type: 'Visit' },
    { time: '11:15 AM', name: 'Mari Hiltunen – 060526-741B', type: 'Call' },
    { time: '01:00 PM', name: 'Petri Niemi – 060526-741B', type: 'Consultation' },
    { time: '02:15 PM', name: 'Laura Leppänen – 151139-258J', type: 'Remote Appointment' }
  ];

  recentPatients = [
    'Olavi Virtanen – 240545-23Y',
    'Juhani Korhonen – 010132-44Y',
    'Riikka Mäkelä – 150242-56K',
    'Mikko Nieminen – 300630-789P',
    'Aino Salminen – 010141-321N'
  ];
  

}