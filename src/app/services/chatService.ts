import { Injectable } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';

export interface ChatMessage {
  user: string;
  text: string;
  ts: number;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private messagesSubject = new BehaviorSubject<ChatMessage[]>([]);
  messages$ = this.messagesSubject.asObservable();

  private connectionStatusSubject = new BehaviorSubject<string>('connected');
  connectionStatus$ = this.connectionStatusSubject.asObservable();

  constructor() { }

  /**
   * Send a message from the user
   */
  sendMessage(text: string, username: string) {
    const newMsg: ChatMessage = {
      user: username,
      text: text,
      ts: Date.now()
    };

    // Get old messages
    const current = this.messagesSubject.value;

    // Add new one
    this.messagesSubject.next([...current, newMsg]);

    /** 
     * When backend (Socket.IO) is added later:
     * this.socket.emit("sendMessage", newMsg)
     */
  }

  /**
   * Add message from backend (future real-time use)
   */
  receiveMessage(msg: ChatMessage) {
    const current = this.messagesSubject.value;
    this.messagesSubject.next([...current, msg]);
  }

  /**
   * Placeholder for later socket connection
   */
  connect() {
    this.connectionStatusSubject.next('connected');

    /*
    // When backend ready:
    this.socket = io(BACKEND_URL);

    this.socket.on('connect', () => {
      this.connectionStatusSubject.next('connected');
    });

    this.socket.on('message', (msg) => {
      this.receiveMessage(msg);
    });
    */
  }
}
