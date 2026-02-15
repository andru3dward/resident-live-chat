import { Injectable, signal } from '@angular/core';
import { io } from "socket.io-client";

interface ChatMessage {
	socketId?: string;
	username?: string;
	message: string;
	time?: string;
	isSystem?: boolean;
}

@Injectable({
	providedIn: 'root',
})
export class WebSocket {
	private socket = io('http://127.0.0.1:3000');

	public messages = signal<ChatMessage[]>([]);

	constructor() {
		this.socket.on('new_message', (msg: ChatMessage) => {
			this.messages.update((prev) => [...prev, msg]);
		});

		this.socket.on('joined_event', (msg: ChatMessage) => {
			this.messages.update((prev) => [...prev, msg]);
		});

		this.socket.on('left_event', (msg: ChatMessage) => {
			this.messages.update((prev) => [...prev, msg]);
		});
	}

	public async setUsername(name: string): Promise<any> {
		return new Promise((resolve, reject) => {
			this.socket.emit("set_username", name, (response:any) => {
				resolve(response);
			});
		});
	}

	public send(message: string): void {
		this.socket.emit("send", message);
	}
}
