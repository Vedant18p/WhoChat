import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usernameSubject = new BehaviorSubject<string | null>(null);
  username$ = this.usernameSubject.asObservable();

  setUsername(name: string) {
    this.usernameSubject.next(name);
    localStorage.setItem('username', name);
  }

  getUsername(): string | null {
    return this.usernameSubject.value || localStorage.getItem('username');
  }
}
