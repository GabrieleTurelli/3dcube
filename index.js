let canvas = document.getElementById("myCanvas");
let ctx = canvas.getContext("2d");
let angleY = 0;
let angleX = 0;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalize({ x, y }) {
  return {
    x: ((x + 1) / 2) * canvas.width,
    y: (1 - (y + 1) / 2) * canvas.height,
  };
}

function translate({ x, y, z }) {
  return {
    x: x / (1 + z),
    y: y / (1 + z),
    z: 0,
  };
}

function line(p1, p2) {
  ctx.beginPath();
  ctx.moveTo(p1.x, p1.y);
  ctx.lineTo(p2.x, p2.y);
  ctx.stroke();
}

function drawAxis() {
  ctx.fillStyle = "black";
  // x
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.stroke();
  // y
  ctx.beginPath();
  ctx.moveTo(0, canvas.width / 2);
  ctx.lineTo(canvas.width, canvas.height / 2);
  ctx.stroke();
}

canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();

  const mx = e.clientX - rect.left;
  const my = e.clientY - rect.top;

  angleY = (mx / canvas.width - 0.5) * Math.PI * 2;
  angleX = (my / canvas.height - 0.5) * Math.PI;
});

function rotateY({ x, y, z }, a) {
  return {
    x: x * Math.cos(a) + z * Math.sin(a),
    y: y,
    z: -x * Math.sin(a) + z * Math.cos(a),
  };
}

function rotateX({ x, y, z }, a) {
  return {
    x: x,
    y: y * Math.cos(a) - z * Math.sin(a),
    z: y * Math.sin(a) + z * Math.cos(a),
  };
}

function project3D({ x, y, z }) {
  const fov = 2;
  const scale = fov / (fov + z);

  return {
    x: x * scale,
    y: y * scale,
  };
}

function transformPoint(p) {
  let r = rotateY(p, angleY);
  r = rotateX(r, angleX);

  r.z += 2;

  const proj = project3D(r);
  return normalize(proj);
}

points = [
  { x: -0.3, y: 0.3, z: 0 },
  { x: 0.3, y: 0.3, z: 0 },
  { x: -0.3, y: -0.3, z: 0 },
  { x: 0.3, y: -0.3, z: 0 },
  { x: -0.3, y: 0.3, z: 0.3 },
  { x: 0.3, y: 0.3, z: 0.3 },
  { x: -0.3, y: -0.3, z: 0.3 },
  { x: 0.3, y: -0.3, z: 0.3 },
];

function drawSquare() {
  const t = points.map(transformPoint);

  line(t[0], t[1]);
  line(t[1], t[3]);
  line(t[3], t[2]);
  line(t[2], t[0]);

  line(t[4], t[5]);
  line(t[5], t[7]);
  line(t[7], t[6]);
  line(t[6], t[4]);

  line(t[0], t[4]);
  line(t[1], t[5]);
  line(t[2], t[6]);
  line(t[3], t[7]);
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawSquare();
  requestAnimationFrame(loop);
}

loop();
