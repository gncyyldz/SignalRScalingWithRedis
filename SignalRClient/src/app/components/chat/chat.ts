declare var $: any;

import { Component, inject, signal } from '@angular/core';
import { OnInit } from '@angular/core'
import { SignalrService } from '../../services/signalr.service'
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-chat',
  template:`
  {{connectionId()}} <br>
  <input type="text" multiple #messageInput placeholder="Mesajınızı yazın">
  <button (click)="sendMessage(messageInput.value)">
    Mesaj Gönder
  </button>

  <ul id="messages">
    <li *ngFor="let message of messages()">
      {{message}}
    </li>
  </ul>
  `,
  imports: [NgFor]
})
export class Chat implements OnInit {

  messages = signal<any[]>([]);
  signalRService: SignalrService = inject(SignalrService);
  connectionId = signal<any>("");
  async ngOnInit() {
    await this.signalRService.startConnection();


    this.connectionId.set(this.signalRService.connectionId);

    this.signalRService.onReceiveMessage(message => {
      $("#messages").fadeOut(async () => {
        this.messages.update(array => [...array, message])
        $("#messages").fadeIn();
      })
    });
  }

  async sendMessage(message: string) {
    await this.signalRService.sendMessage(`${this.connectionId()}: ${message}`);
  }
}
