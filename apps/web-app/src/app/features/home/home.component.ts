import { Component, computed, HostListener, Inject, inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { HomeService } from '../../services/api/home.service';
import { HttpErrorResponse } from '@angular/common/http';
import { ApiErrorResponse } from '@shared/models/api-error-response.model';
import { ApiResponse } from '@shared/models/api-response.model';
import { SharedUiModule } from '../../shared/angular-material.module';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';
import { Title } from '@angular/platform-browser';
import { LanguageService } from '@shared/services/language.service';
import { ActionsComponent } from './components/actions/actions.component';
import { TopMenuComponent } from './components/top-menu/top-menu.component';
import { WorkListComponent } from './components/work-list/work-list.component';
import { RecentPatientsComponent } from './components/recent-patients/recent-patients.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    SharedUiModule,
    TranslateModule,
    FormsModule,
    ActionsComponent,
    WorkListComponent,
    TopMenuComponent,
    RecentPatientsComponent
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  constructor(
    private homeService: HomeService,
    private languageService: LanguageService,
    private authService: AuthService,
    private titleService: Title,
  ) { }

  @Inject(PLATFORM_ID) private platformId: Object
  apiMessage: string | null = null;
  apiError: string | null = null;
  isLoading: boolean = false;
  screenWidth: number;

  async ngOnInit(): Promise<void> {
    this.screenWidth = window.innerWidth;

    this.titleService.setTitle('ApolloMed | Client');

    if (isPlatformBrowser(this.platformId)) {

      await this.authService.initializeAuth();
      this.languageService.initLanguageFromCookie();
    }
  }

  @HostListener('window:resize', ['$event'])
 onResize(event: any) {
  this.screenWidth = event.target.innerWidth;
 }

  logout() {
    console.log('Logout clicked');
  }

  callApi(): void {
    this.isLoading = true;
    this.apiMessage = null;
    this.apiError = null;

    this.homeService.getWelcomeMessage().subscribe({
      next: (response: ApiResponse<string>) => {
        this.apiMessage = response.data ?? 'No message received.';
        this.isLoading = false;
      },
      error: (error: HttpErrorResponse) => {
        console.error('API call failed:', error);
        if (error.error && typeof error.error === 'object' && 'message' in error.error && 'statusCode' in error.error) {
          const apiError = error.error as ApiErrorResponse;
          this.apiError = `Error ${apiError.statusCode}: ${apiError.message}`;
        } else {
          this.apiError = `An error occurred (Status: ${error.status} ${error.statusText})`;
        }
        this.isLoading = false;
      }
    });
  }

  // get workListHeight(): string {
  //   if (this.screenWidth > 1536) {
  //     return 'calc(100vh - 305px)';
  //   } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
  //     return 'calc(100vh - 300px)';
  //   } else if(this.screenWidth > 1024 && this.screenWidth < 1280) {
  //     return 'calc(100vh -275px)';
  //   } else {
  //     return 'calc(100vh - 275px)';
  //   }
  // }

  get recentPatientsHeight(): string {
    if (this.screenWidth > 1536) {
      return 'calc(100vh - 595px)';
    } else if (this.screenWidth > 1280 && this.screenWidth < 1536) {
      return 'calc(100vh - 545px)';
    } else if (this.screenWidth > 1024 && this.screenWidth < 1280) {
      return 'calc(100vh - 520px)';
    } else if (this.screenWidth > 768 && this.screenWidth < 1024) {
      return 'calc(100vh - 475px)';
    } else if (this.screenWidth > 640 && this.screenWidth < 768) {
      return 'calc(100vh - 390px)';
    } else {
      return 'calc(100vh - 387px)';
    }
  }
}