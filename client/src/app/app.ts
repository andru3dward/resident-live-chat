import 'bootstrap/dist/css/bootstrap.min.css';
import { Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebSocket } from './web-socket';

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [CommonModule, FormsModule],
	templateUrl: './app.html',
	styleUrl: './app.css'
})
export class App {
	public ws = inject(WebSocket);
	
	isLoggedIn = signal(false);
	userName = signal('');
	userMessage = signal('');

	async login() {
		if (this.userName().trim()) {
			const response = await this.ws.setUsername(this.userName());

			if (response.status === 'ok') {
				this.isLoggedIn.set(true);
			}
		}
	}

	sendMessage() {
		if (this.userMessage().trim()) {
			this.ws.send(this.userMessage());
			this.userMessage.set(''); // Resetăm inputul
		}
	}
}