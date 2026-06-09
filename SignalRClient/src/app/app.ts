import { Component, signal } from '@angular/core';
import { Chat } from './components/chat/chat';

@Component({
  selector: 'app-root',
  template:`
  <app-chat></app-chat> 
  `,
  imports: [Chat]
})
export class App {

}
