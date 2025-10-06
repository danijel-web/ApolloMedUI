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
  templateUrl: './actions.component.html'
})
export class ActionsComponent implements OnInit {

  actions: Array<{ icon: string; destination: string; isActive: boolean; name: string }> = [];
  isLoading = false;

  userId = '7CD4B367-3BAA-41D0-641C-08DD9DC5050B';
  screenWidth!: number;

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

    forkJoin({
      all: this.shortcutService.getShortcutList(),
      user: this.shortcutService.getShortcutListByUser(this.userId)
    }).subscribe({
      next: ({ all, user }: any) => {
        const allShortcuts = (all?.data ?? []).map((item: any) => ({
          icon: item.icon,
          destination: item.screenUrl,
          isActive: false,
          name: item.name
        }));

        const userShortcuts = user?.data ?? [];
        this.actions = allShortcuts.map(shortcut => ({
          ...shortcut,
          isActive: userShortcuts.some((u: any) => u.screenUrl === shortcut.destination)
        }));
        debugger;
      },
      error: (err) => {
        console.error('Error loading shortcuts:', err);
        this.actions = [];
      },
      complete: () => {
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
