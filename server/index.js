const express = require('express');
const app = express();
const http = require('http');
const server = http.createServer(app);

const { Server } = require("socket.io");
const io = new Server(server, {
	cors: {
		origin: ["http://127.0.0.1:4200", "http://localhost:4200"]
	}
});

const PORT = 3000;

io.on('connection', (socket) => {
	// Setam nume
	socket.on("set_username", (name, callback) => {
		socket.username = name;
		// Trimitem un json catre client
		callback({
			status: "ok",
			id: socket.id
		});
		
		// Notificare de conectare
		io.emit("joined_event", {
			message: `Locatarul ${name} s-a conectat.`,
			time: new Date(),
			isSystem: true
		});
	});

	// Trimite mesajele catre client
	socket.on("send", (message) => {
		io.emit("new_message", {
			username: socket.username,
			message: message,
			time: new Date()
		});
	});

	// Notificare la deconectare
	socket.on("disconnect", () => {
		if (socket.username)
		{
			io.emit("left_event", {
				username: 'system',
				message: `Locatarul ${socket.username} a parasit chat-ul.`,
				time: new Date(),
				isSystem: true
			});
		}
	});
});

server.listen(PORT, '127.0.0.1', () => {
	console.log(`Server pornit pe http://127.0.0.1:${PORT}`);
});