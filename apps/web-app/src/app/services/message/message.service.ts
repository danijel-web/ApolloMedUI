import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { dummyMessages } from '../../utils/dummyMessage';

export interface Message {
  id: number;
  sender: string;
  receiver: string;
  content: any;
  isRead: boolean;
  age: number;
  equipment: string;
  createdAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  constructor() {}

  getMessages(name: string): Observable<Message[]> {
    const messages = dummyMessages.filter(message => message.receiver === name || message.sender === name);
    return of(messages);
  }
}