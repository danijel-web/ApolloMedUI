import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Shortcut {
  id?: number;
  name?: string | null;
  icon: string;
  screenUrl: string;
}

export interface ApiResponse<T> {
  data: T;
  message: string;
  success: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class ShortcutManagementService {
  private apiUrl = `${environment.apiBaseUrl}/Shortcut`;

  constructor(private http: HttpClient) {}

addNewShortcut(shortcut: Shortcut): Observable<any> {
  console.log('ShortcutManagementService.addNewShortcut called with:', shortcut);
  return this.http.post(`${this.apiUrl}/add`, shortcut);
}

  getAllShortcuts(): Observable<Shortcut[]> {
    return this.http.get<ApiResponse<Shortcut[]>>(`${this.apiUrl}/list`).pipe(
      map(response => {
        console.log('API Response:', response);
        return response.data || [];
      })
    );
  }

  updateShortcut(shortcut: Shortcut): Observable<any> {
    return this.http.put(`${this.apiUrl}/update`, shortcut);
  }
}