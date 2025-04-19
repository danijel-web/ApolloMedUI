import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home-page', // This selector might need changing if the other HomeComponent uses it
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    RouterLink
  ],
  templateUrl: './home-page.component.html', // Points to non-existent file
  styleUrl: './home-page.component.css' // Points to non-existent file
})
export class HomeComponent {

}