import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface Shortcut {
  id?: number;
  name?: string | null;
  icon: string;
  screenUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class ShortcutManagementService {
  private apiUrl = `${environment.apiBaseUrl}/Shortcut`;

  constructor(private http: HttpClient) {}

addNewShortcut(shortcut: Shortcut): Observable<any> {
  return this.http.post(`${this.apiUrl}/addnewshortcut`, shortcut);
}

  getAllShortcuts(): Observable<Shortcut[]> {
    return this.http.get<Shortcut[]>(`${this.apiUrl}/getallshortcuts`);
  }
}