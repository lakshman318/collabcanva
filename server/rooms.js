// server/rooms.js

class Rooms {
  constructor() {
    this.rooms = {}; // { roomId: { users: {}, history: [] } }
  }

  addUser(roomId, userId) {
    if (!this.rooms[roomId]) {
      this.rooms[roomId] = { users: {}, history: [] };
    }
    this.rooms[roomId].users[userId] = { color: null };
  }

  removeUser(roomId, userId) {
    if (this.rooms[roomId]) {
      delete this.rooms[roomId].users[userId];
    }
  }

  getUsers(roomId) {
    if (!this.rooms[roomId]) return [];
    return Object.keys(this.rooms[roomId].users).map((id) => ({
      id,
      color: this.rooms[roomId].users[id].color,
    }));
  }

  assignColor(roomId, userId) {
    const colors = ['#e6194b', '#3cb44b', '#ffe119', '#4363d8', '#f58231', '#911eb4'];
    const assigned = colors[Math.floor(Math.random() * colors.length)];
    if (this.rooms[roomId]) {
      this.rooms[roomId].users[userId].color = assigned;
    }
    return assigned;
  }

  pushOp(roomId, op) {
    if (!this.rooms[roomId]) return;
    this.rooms[roomId].history.push(op);
  }

  getHistory(roomId) {
    if (!this.rooms[roomId]) return [];
    return this.rooms[roomId].history;
  }
}

module.exports = Rooms;
