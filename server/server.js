
const express = require('express');
const http = require('http');
const path = require('path');
const { Server } = require('socket.io');
const Rooms = require('./rooms');
const DrawingState = require('./drawing-state'); // placeholder for advanced logic

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, '..', 'client')));

const rooms = new Rooms();
const DEFAULT_ROOM = 'main';

io.on('connection', (socket) => {
  console.log(`🟢 Client connected: ${socket.id}`);

  const roomId = DEFAULT_ROOM;
  socket.join(roomId);
  rooms.addUser(roomId, socket.id);

  const assignedColor = rooms.assignColor(roomId, socket.id);

  socket.emit('init', { id: socket.id, color: assignedColor });

  io.in(roomId).emit('users:update', { users: rooms.getUsers(roomId) });

  socket.on('draw', (stroke) => {
    // stroke = { x1, y1, x2, y2, color, size }
    socket.to(roomId).emit('draw', stroke);
    rooms.pushOp(roomId, { type: 'stroke', payload: stroke, author: socket.id });
  });

  socket.on('clear', () => {
    socket.to(roomId).emit('clear');
    rooms.pushOp(roomId, { type: 'clear', author: socket.id });
  });

  socket.on('request:history', () => {
    const history = rooms.getHistory(roomId);
    socket.emit('history', history);
  });

  socket.on('disconnect', (reason) => {
    console.log(`🔴 Client disconnected: ${socket.id} (${reason})`);
    rooms.removeUser(roomId, socket.id);
    io.in(roomId).emit('users:update', { users: rooms.getUsers(roomId) });
  });
});

server.listen(PORT, () => {
  console.log(`🚀 Server running on: http://localhost:${PORT}`);
});
