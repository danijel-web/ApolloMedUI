import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppInputComponent } from '../../shared/components/app-input/app-input.component';
import { TopMenuComponent } from '../home/components/top-menu/top-menu.component';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
  imports: [TranslateModule, CommonModule, FormsModule, AppInputComponent, TopMenuComponent]
})
export class SettingsComponent implements OnInit {
  constructor() { }
  selectedTab = 1;
  virkNumber = '';
  skNumber = '';
  specialization = '';
  otherInfo = '';
  currentPassword = '111111';
  newPassword = '';
  confirmNewPassword = '';

  ngOnInit(): void {
    // Initialization logic here
  }
} 