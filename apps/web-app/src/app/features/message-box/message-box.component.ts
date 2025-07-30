import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { AppInputComponent} from '../../shared/components/app-input/app-input.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CommonModule } from '@angular/common';
import  { FormsModule } from '@angular/forms';
import { MessageService } from '../../services/message/message.service';
import { MatIconModule } from '@angular/material/icon';
import { TopMenuComponent } from '../home/components/top-menu/top-menu.component';

@Component({
  selector: 'app-message-box',
  templateUrl: './message-box.component.html',
  imports: [TranslateModule, AppInputComponent, MatProgressSpinnerModule, CommonModule, FormsModule, MatIconModule, TopMenuComponent],
  styleUrls: ['./message-box.component.css']
})
export class MessageBoxComponent implements OnInit {
  constructor(
    private router: Router,
    private messageService: MessageService
  ) { }
  doctorName = 'Dr. Bob';
  patientName = 'Alice';

  currentUrl: string;
  isLoading: boolean = false;
  error: string | null = null;

  searchTerm: string = '';
  searchMessage: string = '';
  messages: any[] = [];
  selectedSender: string;
  selectedUserMessages: any[] = [];
  enteredMessage: string;
  showOptionsMenu = false;

  isDumbfound = false;
  isExport = false;
  isFile = false;

  public showUserList: boolean = false;

  public screenWidth: number;

  toggleOptionsMenu() {
    this.showOptionsMenu = !this.showOptionsMenu;
  }

  public toggleUserList() {
    this.showUserList = !this.showUserList;
  }

  get userList(): { name: string, message: string, date: string, age: number }[] {
    // Flatten all messages into a single array
    const allMessages = this.messages.flat();
    // Sort by date descending
    allMessages.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    const seen = new Set();
    const result: { name: string, message: string, date: string, age: number }[] = [];
    for (const msg of allMessages) {
      const name = this.currentUrl === 'patient'
        ? (msg.sender.includes('Dr.') ? msg.receiver : msg.sender)
        : (msg.sender.includes('Dr.') ? msg.sender : msg.receiver);
      const key = name + '|' + msg.createdAt;
      if (!seen.has(key)) {
        seen.add(key);
        result.push({
          name,
          message: msg.content,
          date: msg.createdAt,
          age: msg.age
        });
      }
    }
    // Now filter to only the latest per name
    const latestByName = new Map();
    for (const item of result) {
      if (!latestByName.has(item.name)) {
        latestByName.set(item.name, item);
      }
    }
    let list = Array.from(latestByName.values());
    if (this.searchTerm) {
      list = list.filter(item => item.name.toLowerCase().includes(this.searchTerm.toLowerCase()));
    }
    return list;
  }

  get filteredMessageList() {
    if (!this.selectedUserMessages) return [];
    if (!this.searchMessage) return this.selectedUserMessages;
    return this.selectedUserMessages.filter(msg =>
      msg.content && msg.content.toLowerCase().includes(this.searchMessage.toLowerCase())
    );
  }

  ngOnInit(): void {
    // Initialization logic here
    this.currentUrl = this.router.url.includes('patient') ? 'patient' : 'doctor';
    this.loadMessages();
    this.screenWidth = window.innerWidth;
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.screenWidth = event.target.innerWidth;
  }

  loadMessages() {
    this.isLoading = true;
    this.error = null;
    this.messageService.getMessages(this.currentUrl === 'patient' ? this.doctorName : this.patientName).subscribe({
      next: (data) => {
        this.messages = data;
        this.isLoading = false;
        this.selectedSender = '';
      },
      error: (error) => {
        console.error('Error loading messages:', error);
        this.error = 'Failed to load message data. Please try again later.';
        this.isLoading = false;
      }
    });
  }

  selectUser(name: string) {
    this.selectedSender = name;
    this.selectedUserMessages = this.messages.filter(message => message.sender === name || message.receiver === name)
    .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  }

  sendTextMessage() {
    if (!this.enteredMessage || !this.selectedSender || !this.selectedUserMessages) return;
    let sender;
    if(this.currentUrl === 'patient') {
      sender = this.selectedUserMessages[0].sender.includes('Dr.') ? this.selectedUserMessages[0].sender : this.selectedUserMessages[0].receiver;
    } else {
      sender = this.selectedUserMessages[0].sender.includes('Dr.') ? this.selectedUserMessages[0].receiver : this.selectedUserMessages[0].sender;
    }
    this.selectedUserMessages.push({
      id: this.selectedUserMessages.length + 1,
      receiver: this.selectedSender,
      sender: sender,
      content: this.enteredMessage,
      createdAt: new Date().toISOString(),
      equipment: 'Web',
    });
    this.enteredMessage = '';
  }


}
