

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('colorPicker');
const brushSize = document.getElementById('brushSize');
const clearBtn = document.getElementById('clearBtn');

canvas.width = window.innerWidth * 0.9;
canvas.height = window.innerHeight * 0.7;

let drawing = false;
let lastX = 0;
let lastY = 0;

let color = colorPicker.value;
let size = brushSize.value;

colorPicker.addEventListener('change', (e) => {
  color = e.target.value;
});

brushSize.addEventListener('input', (e) => {
  size = e.target.value;
});

canvas.addEventListener('mousedown', (e) => {
  drawing = true;
  [lastX, lastY] = [e.offsetX, e.offsetY];
});

canvas.addEventListener('mouseup', () => (drawing = false));
canvas.addEventListener('mouseout', () => (drawing = false));

canvas.addEventListener('mousemove', (e) => {
  if (!drawing) return;
  const x = e.offsetX;
  const y = e.offsetY;

  drawLine(lastX, lastY, x, y, color, size);
  socket.emit('draw', { x1: lastX, y1: lastY, x2: x, y2: y, color, size });

  [lastX, lastY] = [x, y];
});
function drawLine(x1, y1, x2, y2, strokeColor, strokeSize) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = strokeColor;
  ctx.lineWidth = strokeSize;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.closePath();
}

clearBtn.addEventListener('click', () => {
  clearCanvas();
  socket.emit('clear');
});

function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

window.drawLine = drawLine;
window.clearCanvas = clearCanvas;
