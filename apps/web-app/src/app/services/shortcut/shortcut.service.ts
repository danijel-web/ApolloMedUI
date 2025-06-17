import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface ShortcutAction {
	icon: string;
	destination: string;
	isActive: boolean;
	name: string;
}


@Injectable({
	providedIn: 'root'
})
export class ShortcutService {
	constructor(private http: HttpClient) { }

	getShortcutList(): Observable<ShortcutAction[]> {
		// TODO: Replace with actual backend endpoint URL when provided
		return this.http.get<ShortcutAction[]>(`${environment.apiBaseUrl}/Shortcut/list`);
	}

	getShortcutListByUser(userId: string): Observable<ShortcutAction[]> {
		return this.http.get<ShortcutAction[]>(`${environment.apiBaseUrl}/Shortcut/list-by-user/${userId}`, {
			params: { userId }
		});
	}

	addUserShortcut(userId: string, shortcutId: number): Observable<any> {
		return this.http.post(`${environment.apiBaseUrl}/Shortcut/add-for-user`, {
			userId: userId,
			shortcutId: shortcutId
		});
	}

	deleteUserShortcut(userId: string, shortcutId: number): Observable<any> {
		return this.http.delete(`${environment.apiBaseUrl}/Shortcut/delete-user-mapping`, {
			params: { userId, shortcutId: shortcutId.toString() }
		});
	}
} 