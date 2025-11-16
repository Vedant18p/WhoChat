import { Routes } from '@angular/router';
import { Username } from './username/username';
import { Chat } from './chat/chat';


export const routes: Routes = [
  { path: '', component: Username },
  { path: 'chat', component: Chat },
  { path: '**', redirectTo: '' }
];