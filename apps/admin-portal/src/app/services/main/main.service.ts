import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MainService {
  private isSidenavExpandedSubject = new BehaviorSubject<boolean>(false); // Default value is false

  // Observable to expose the boolean value
  isSidenavExpanded$: Observable<boolean> = this.isSidenavExpandedSubject.asObservable();

  // Method to toggle the boolean value
  toggleSidenav(): void {
    const currentValue = this.isSidenavExpandedSubject.value;
    this.isSidenavExpandedSubject.next(!currentValue); // Toggle the value
  }

  // Method to set a specific value
  setSidenavState(state: boolean): void {
    this.isSidenavExpandedSubject.next(state);
  }
}