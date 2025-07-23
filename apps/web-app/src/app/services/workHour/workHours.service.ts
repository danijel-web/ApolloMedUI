import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { dummyWorkHours } from '../../utils/dummyWorkHours';

@Injectable({
  providedIn: 'root'
})
export class WorkHoursService {
  constructor() {}

  getWorkHours(user: string, year: string, month: string): Observable<any> {
    let workHours = dummyWorkHours.filter(workData => workData.user === user && workData.year === year && workData.month === month);
    if (workHours[0]) {
      return of(workHours[0].workHours);
    } else {
      return of([]);
    }
  }
}