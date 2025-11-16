import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../services/userService';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-username',
  templateUrl: './username.html',
  styleUrls: ['./username.scss'],
  imports: [CommonModule, FormsModule, ReactiveFormsModule]
})
export class Username {

  username = '';

  constructor(private user: UserService, private router: Router) {}

  save() {
    if (!this.username.trim()) return;
    this.user.setUsername(this.username.trim());
    this.router.navigate(['/chat']);
  }
}
