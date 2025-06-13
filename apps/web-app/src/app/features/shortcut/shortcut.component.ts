import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CreateShortcutDialogComponent } from './components/create-shortcut-dialog/create-shortcut-dialog.component';
import { ConfirmDialogComponent } from './components/confirm-dialog/confirm-dialog.component';
import { trigger, state, style, transition, animate } from '@angular/animations';

interface ShortcutData {
  name: string;
  url: string;
  icon: string;
  isActive: boolean;
}

@Component({
  selector: 'app-shortcut',
  templateUrl: './shortcut.component.html',
  styleUrls: ['./shortcut.component.css'],
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatCheckboxModule, MatDialogModule],
  animations: [
    trigger('dialogAnimation', [
      state('void', style({
        opacity: 0,
        transform: 'scale(0.8)'
      })),
      state('*', style({
        opacity: 1,
        transform: 'scale(1)'
      })),
      transition(':enter', [
        animate('200ms ease-out')
      ]),
      transition(':leave', [
        animate('200ms ease-in')
      ])
    ])
  ]
})
export class ShortcutComponent implements OnInit {
  constructor(private dialog: MatDialog) {}

  showDialog = true;

  actions: ShortcutData[] = [
    { icon: 'local_hotel', name: 'Patients', url: 'http://localhost:4200/patient-overview', isActive: true },
    { icon: 'local_hotel', name: 'Patients', url: 'http://localhost:4200/patient-overview', isActive: false },
    { icon: 'local_hotel', name: 'Patients', url: 'http://localhost:4200/patient-overview', isActive: false },
    { icon: 'local_hotel', name: 'Patients', url: 'http://localhost:4200/patient-overview', isActive: true },
  ];

  onCheckboxChange(index: number, checked: boolean): void {
    this.actions[index].isActive = checked;
    console.log(this.actions);
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CreateShortcutDialogComponent, {
      width: '90%',
      maxWidth: '520px',
      panelClass: CreateShortcutDialogComponent.PANEL_CLASS,
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.actions.push(result);
      }
    });
  }

  openEditDialog(index: number): void {
    const dialogRef = this.dialog.open(CreateShortcutDialogComponent, {
      width: '90%',
      maxWidth: '520px',
      panelClass: CreateShortcutDialogComponent.PANEL_CLASS,
      disableClose: true,
      data: { shortcut: this.actions[index] }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.actions[index] = result;
      }
    });
  }

  deleteShortcut(index: number): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '90%',
      maxWidth: '400px',
      data: { shortcutName: this.actions[index].name }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.actions.splice(index, 1);
      }
    });
  }

  ngOnInit(): void {}
}