import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { RouterModule } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ManageShortcutComponent } from '../manage-shortcut/manage-shortcut.component';

@Component({
  selector: 'app-actions',
  imports: [TranslateModule, SharedUiModule, RouterModule],
  templateUrl: './actions.component.html'
})
export class ActionsComponent {

  actions = [
    { icon: 'assignment', destination: 'statement', isActive: true, name: 'Statement' },
    { icon: 'science', destination: '/lab-order', isActive: true, name: 'Lab Order' },
    { icon: 'description', destination: '/certificates', isActive: true, name: 'Certificates' },
    { icon: 'receipt', destination: '/prescription', isActive: true, name: 'Prescription' },
    { icon: 'image', destination: '/imaging', isActive: true, name: 'Imaging' },
    { icon: 'medication', destination: '/medication', isActive: true, name: 'Medication' },
  ];

  constructor(
    private router: Router,
    private dialog: MatDialog
  ) {}

  navigateTo(destination: string) {
    if(destination == "shortcuts"){
      this.openCreateDialog();
    } else {
      this.router.navigate(["/patient/create-appointment"]);
    }
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(ManageShortcutComponent, {
      width: '90%',
      maxWidth: '540px',
      panelClass: ManageShortcutComponent.PANEL_CLASS,
      disableClose: true,
      data: { actions: this.actions }
    });

    dialogRef.componentInstance.actionsChange.subscribe((updatedActions) => {
      this.actions = updatedActions;
      console.log(updatedActions);
    });
  }
}
