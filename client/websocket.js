// client/websocket.js

const socket = io();

// When connected, log the ID and assigned color
socket.on('init', ({ id, color: assignedColor }) => {
  console.log(`[socket] Connected: ${id} | Color: ${assignedColor}`);
  color = assignedColor; // use assigned color for drawing
});

// When another user draws, replicate it
socket.on('draw', (stroke) => {
  const { x1, y1, x2, y2, color, size } = stroke;
  drawLine(x1, y1, x2, y2, color, size);
});

// When another user clears their canvas, clear yours too
socket.on('clear', () => {
  clearCanvas();
});

// (Optional) When users list updates, log it
socket.on('users:update', ({ users }) => {
  console.log('[users]', users);
});
