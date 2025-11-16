import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ChatMessage, ChatService } from '../services/chatService';
import { UserService } from '../services/userService';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-chat',
  templateUrl: './chat.html',
  styleUrls: ['./chat.scss'],
  imports: [FormsModule, ReactiveFormsModule, CommonModule]
})
export class Chat implements OnInit, AfterViewInit {

  @ViewChild('scrollContainer') scrollContainer!: ElementRef;

  text = new FormControl('');
  messages: ChatMessage[] = [];
  username = '';

  constructor(
    private chat: ChatService,
    private user: UserService
  ) {}

  ngOnInit(): void {
    this.username = this.user.getUsername() || 'User';

    this.chat.messages$.subscribe(msgs => {
      this.messages = msgs;
      this.scrollToBottom();
    });

    this.chat.connect(); // future socket connection
  }

  ngAfterViewInit(): void {
    this.scrollToBottom();
  }

  send() {
    const value = this.text.value?.trim();
    if (!value) return;

    this.chat.sendMessage(value, this.username);
    this.text.setValue('');
  }

  scrollToBottom() {
    setTimeout(() => {
      if (!this.scrollContainer) return;
      this.scrollContainer.nativeElement.scrollTop =
        this.scrollContainer.nativeElement.scrollHeight;
    }, 50);
  }
}
