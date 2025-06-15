import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@web/environments/environment';

export interface UserNote {
  id?: number;
  userId?: string;
  note: string;
  isActive?: boolean;
  createdDate?: string;
}


@Injectable({
  providedIn: 'root'
})
export class UserNotesService {

  private apiUrl = environment.apiBaseUrl || '';

  constructor(private http: HttpClient) { }

  getUserNotes(userId: string): Observable<UserNote[]> {
    return this.http.get<UserNote[]>(`${this.apiUrl}/UserNotes/list/${userId}`);
  }

  addNote(note: { userId: string, comment: string }): Observable<any> {
    const payload = {
      userId: note.userId,
      note: note.comment
    };
    return this.http.post(`${this.apiUrl}/UserNotes/add`, payload);
  }


  deleteNote(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/UserNotes/delete/${id}`, {});
  }

  editNote(note: { id: number, comment: string }): Observable<any> {
    const payload = {
      id: note.id,
      note: note.comment
    };
    return this.http.put(`${this.apiUrl}/UserNotes/edit`, payload);
  }

}
