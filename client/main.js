// main.js — initializes app and UI controls
const clearBtn = document.getElementById('clearBtn');

clearBtn.addEventListener('click', () => {
  clearCanvas();        // clears your own screen
  socket.emit('clear'); // tells the server to broadcast "clear" to others
});

