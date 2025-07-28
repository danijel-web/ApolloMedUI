import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { dummyWorkHistory } from '../../utils/dummyWorkHistory';

@Injectable({
  providedIn: 'root'
})
export class WorkHistoryService {
  constructor() {}

  loadHistoryByWeek(user: string, year: string, month: string, startDay: string, endDay: string): Observable<any> {
    let workHistorys = dummyWorkHistory
    .filter(workData => workData.user === user && workData.year === year && workData.month === month)
    .filter(workData => parseInt(workData.day) >= parseInt(startDay) && parseInt(workData.day) <= parseInt(endDay));
    console.log(workHistorys)
    return of (workHistorys ? workHistorys : []);
  }
}