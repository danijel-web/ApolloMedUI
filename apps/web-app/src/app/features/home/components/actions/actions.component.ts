import { Component, HostListener, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router';

import { TranslateModule } from '@ngx-translate/core';
import { forkJoin } from 'rxjs';

import { SharedUiModule } from 'apps/web-app/src/app/shared/angular-material.module';
import { ShortcutService } from 'apps/web-app/src/app/services/shortcut/shortcut.service';
import { ManageShortcutComponent } from '../manage-shortcut/manage-shortcut.component';

@Component({
  selector: 'app-actions',
  imports: [TranslateModule, SharedUiModule, RouterModule, MatProgressSpinnerModule],
  templateUrl: './actions.component.html',
  styleUrls: ['./actions.component.scss'],
})
export class ActionsComponent implements OnInit {

  actions = [];
  isLoading: boolean = false;
  userId = "7CD4B367-3BAA-41D0-641C-08DD9DC5050B";
  screenWidth: number;

  constructor(
    private router: Router,
    private dialog: MatDialog,
    private shortcutService: ShortcutService
  ) { }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  ngOnInit() {
    this.screenWidth = window.innerWidth;
    this.isLoading = true;
    this.shortcutService.getShortcutList().subscribe({
      next: (res: any) => {
        const allShortcuts = res.data.map((item: any) => ({
          icon: item.icon,
          destination: item.screenUrl,
          isActive: false,
          name: item.name
        }));

        this.shortcutService.getShortcutListByUser(this.userId).subscribe({
          next: (userRes: any) => {
            const userShortcuts = userRes.data;
            // Update isActive for shortcuts that exist in user's list
            this.actions = allShortcuts.map(shortcut => ({
              ...shortcut,
              isActive: userShortcuts.some((userShortcut: any) =>
                userShortcut.screenUrl === shortcut.destination
              )
            }));
            this.isLoading = false;
          },
          error: (err) => {
            console.error('Error loading user shortcuts:', err);
            this.actions = allShortcuts;
            this.isLoading = false;
          }
        });
      },
      error: (err) => {
        console.error('Error loading shortcuts:', err);
        this.isLoading = false;
      }
    });
  }

  navigateTo(destination: string) {
    if (destination === 'shortcuts') {
      this.openCreateDialog();
    } else {
      localStorage.setItem('shortcut_destination', destination);
      this.router.navigate(['/patient/create-appointment']);
    }
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(ManageShortcutComponent, {
      width: '480px',
      maxWidth: '95vw',
      panelClass: ManageShortcutComponent.PANEL_CLASS,
      disableClose: true,
      data: { actions: this.actions }
    });

    dialogRef.componentInstance.actionsChange.subscribe((updatedActions: typeof this.actions) => {
      this.actions = updatedActions;
    });
  }
}
