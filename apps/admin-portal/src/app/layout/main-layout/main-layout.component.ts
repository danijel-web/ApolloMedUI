import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from '../header/header.component';
import { SidenavComponent } from "../sidenav/sidenav.component";
import { MainService } from '../../services/main/main.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    HeaderComponent,
    SidenavComponent
  ],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.css']
})
export class MainLayoutComponent implements OnInit {
  isSidenavExpanded = false; // Default state is collapsed

  constructor(private mainService: MainService) {}

  ngOnInit(): void {
    // Subscribe to the sidenav state observable
    this.mainService.isSidenavExpanded$.subscribe((state) => {
      this.isSidenavExpanded = state;
    });
  }

  toggleSidenav(): void {
    this.mainService.toggleSidenav(); // Use the service to toggle the state
  }
}