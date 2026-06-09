import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr'

@Injectable({
  providedIn: 'root',
})
export class SignalrService {

  hubConnection?: signalR.HubConnection;

  startConnection() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl("https://localhost:7260/chatHub")
      .withAutomaticReconnect()
      .configureLogging(signalR.LogLevel.Information)
      .build();

    return this.hubConnection.start()
      .then(() => console.log('Connection started'))
      .catch(err => console.error('Error while starting connection: ' + err));
  }

  stopConnection() {
    return this.hubConnection?.stop() ?? Promise.resolve();
  }

  sendMessage(message: string) {
    return this.hubConnection?.invoke("SendMessageAsync", message);
  }

  onReceiveMessage(callback: (message: string) => void) {
    this.hubConnection?.on("ReceiveMessage", (message) => {
      callback(message);
    })
  }

  get connectionId() {
    return this.hubConnection?.connectionId;
  }
}
