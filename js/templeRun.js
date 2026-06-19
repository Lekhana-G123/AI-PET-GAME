let runnerActive = false;
let runnerLoopId = null;
let onRunnerEnd = null;

const START_SPEED = 4.2;
const MAX_SPEED = 8.5;
const SPEED_RAMP = 0.001;
const MOVE_RATE = 0.0024;
const SPAWN_INTERVAL = 125;

const LANES = [-1, 0, 1];
let lane = 0;
let jumpY = 0;
let jumpVel = 0;
let ducking = false;
let duckTimer = 0;
let speed = START_SPEED;
let score = 0;
let coins = 0;
let obstacles = [];
let coinItems = [];
let spawnTimer = 0;
let groundOffset = 0;

let canvas, ctx, w, h, cx, horizonY, playerBaseY;

function laneX(laneIdx, depth = 1) {
  const spread = w * 0.22 * depth;
  return cx + LANES[laneIdx] * spread;
}

function initTempleRun(endCallback) {
  onRunnerEnd = endCallback;
  canvas = document.getElementById("runner-canvas");
  ctx = canvas.getContext("2d");
  resizeRunnerCanvas();
  resetRunnerState();
  runnerActive = true;
  document.getElementById("runner-gameover").classList.add("hidden");
  document.getElementById("runner-score").textContent = "0";
  document.getElementById("runner-coins").textContent = "0";
  if (runnerLoopId) cancelAnimationFrame(runnerLoopId);
  runnerLoopId = requestAnimationFrame(runnerTick);
}

function resizeRunnerCanvas() {
  if (!canvas) return;
  const rect = canvas.parentElement.getBoundingClientRect();
  w = canvas.width = Math.floor(rect.width);
  h = canvas.height = Math.floor(rect.height);
  cx = w / 2;
  horizonY = h * 0.28;
  playerBaseY = h * 0.78;
}

let gameEnded = false;

function resetRunnerState() {
  gameEnded = false;
  lane = 0;
  jumpY = 0;
  jumpVel = 0;
  ducking = false;
  duckTimer = 0;
  speed = START_SPEED;
  score = 0;
  coins = 0;
  obstacles = [];
  coinItems = [];
  spawnTimer = 0;
  groundOffset = 0;
}

function stopTempleRun() {
  runnerActive = false;
  if (runnerLoopId) cancelAnimationFrame(runnerLoopId);
  runnerLoopId = null;
}

function runnerMoveLeft() {
  if (!runnerActive || ducking) return;
  lane = Math.max(0, lane - 1);
}

function runnerMoveRight() {
  if (!runnerActive || ducking) return;
  lane = Math.min(2, lane + 1);
}

function runnerJump() {
  if (!runnerActive || jumpY > 0 || ducking) return;
  jumpVel = 13;
}

function runnerDuck() {
  if (!runnerActive || jumpY > 0) return;
  ducking = true;
  duckTimer = 28;
}

function spawnObstacle() {
  const laneIdx = Math.floor(Math.random() * 3);
  const roll = Math.random();
  let type = "block";
  if (roll < 0.35) type = "low";
  else if (roll < 0.6) type = "high";

  obstacles.push({ lane: laneIdx, z: 0, type });
}

function spawnCoin() {
  const laneIdx = Math.floor(Math.random() * 3);
  coinItems.push({ lane: laneIdx, z: 0, taken: false });
}

function endRunner() {
  if (gameEnded) return;
  gameEnded = true;
  runnerActive = false;
  document.getElementById("runner-final-score").textContent = `Score: ${Math.floor(score)} · Coins: ${coins}`;
  document.getElementById("runner-gameover").classList.remove("hidden");
  onRunnerEnd?.(Math.floor(score), coins);
}

function checkCollision(obs) {
  if (obs.z < 0.82 || obs.z > 1.05) return false;
  if (obs.lane !== lane) return false;

  if (obs.type === "low") return jumpY < 18;
  if (obs.type === "high") return !ducking;
  return true;
}

function runnerTick() {
  if (!runnerActive) return;

  score += speed * 0.06;
  speed = Math.min(MAX_SPEED, START_SPEED + score * SPEED_RAMP);
  groundOffset = (groundOffset + speed) % 80;
  spawnTimer += speed;

  if (spawnTimer > SPAWN_INTERVAL) {
    spawnTimer = 0;
    if (Math.random() < 0.65) spawnObstacle();
    if (Math.random() < 0.5) spawnCoin();
  }

  jumpVel -= 0.7;
  jumpY += jumpVel;
  if (jumpY <= 0) {
    jumpY = 0;
    jumpVel = 0;
  }

  if (ducking) {
    duckTimer -= 1;
    if (duckTimer <= 0) ducking = false;
  }

  obstacles.forEach((o) => { o.z += speed * MOVE_RATE; });
  coinItems.forEach((c) => { if (!c.taken) c.z += speed * MOVE_RATE; });

  for (const obs of obstacles) {
    if (checkCollision(obs)) {
      endRunner();
      drawRunnerFrame();
      return;
    }
  }

  obstacles = obstacles.filter((o) => o.z < 1.3);
  coinItems = coinItems.filter((c) => c.z < 1.3);

  for (const c of coinItems) {
    if (c.taken || c.lane !== lane || c.z < 0.88 || c.z > 1.02) continue;
    if (ducking && c.z > 0.95) continue;
    c.taken = true;
    coins += 1;
    score += 25;
  }

  document.getElementById("runner-score").textContent = String(Math.floor(score));
  document.getElementById("runner-coins").textContent = String(coins);

  drawRunnerFrame();
  runnerLoopId = requestAnimationFrame(runnerTick);
}

function drawRunnerFrame() {
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#c4b5fd");
  sky.addColorStop(0.45, "#93c5fd");
  sky.addColorStop(1, "#fef9c3");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  drawPath();
  drawObstacles();
  drawCoins();
  drawElephant();
  drawHudHint();
}

function drawPath() {
  ctx.fillStyle = "#fde68a";
  ctx.beginPath();
  ctx.moveTo(cx, horizonY);
  ctx.lineTo(w + 40, h);
  ctx.lineTo(-40, h);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(167, 139, 250, 0.35)";
  ctx.lineWidth = 3;
  for (let i = 0; i < 8; i++) {
    const y = horizonY + ((h - horizonY) * ((groundOffset + i * 80) % 640)) / 640;
    const t = (y - horizonY) / (h - horizonY);
    const half = w * 0.48 * t;
    ctx.beginPath();
    ctx.moveTo(cx - half, y);
    ctx.lineTo(cx + half, y);
    ctx.stroke();
  }

  [-1, 1].forEach((side) => {
    ctx.strokeStyle = "rgba(99, 102, 241, 0.5)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, horizonY);
    ctx.lineTo(cx + side * w * 0.52, h);
    ctx.stroke();
  });
}

function project(laneIdx, z) {
  const t = Math.min(1, Math.max(0, z));
  const y = horizonY + (playerBaseY - horizonY) * t;
  const scale = 0.25 + t * 0.75;
  return { x: laneX(laneIdx, scale), y, scale };
}

function drawObstacles() {
  obstacles.forEach((obs) => {
    const p = project(obs.lane, obs.z);
    const bw = 44 * p.scale;
    const bh = 36 * p.scale;

    if (obs.type === "block") {
      ctx.fillStyle = "#6366f1";
      ctx.fillRect(p.x - bw / 2, p.y - bh, bw, bh);
      ctx.fillStyle = "#4f46e5";
      ctx.fillRect(p.x - bw / 2, p.y - bh - 8 * p.scale, bw, 8 * p.scale);
    } else if (obs.type === "low") {
      ctx.fillStyle = "#a78bfa";
      ctx.fillRect(p.x - bw * 0.7, p.y - bh * 0.45, bw * 1.4, bh * 0.45);
    } else {
      ctx.fillStyle = "#818cf8";
      ctx.fillRect(p.x - bw / 2, p.y - bh * 1.5, bw * 0.35, bh * 1.1);
      ctx.fillRect(p.x + bw / 2 - bw * 0.35, p.y - bh * 1.5, bw * 0.35, bh * 1.1);
      ctx.fillStyle = "#6366f1";
      ctx.fillRect(p.x - bw / 2, p.y - bh * 1.55, bw, bh * 0.2);
    }
  });
}

function drawCoins() {
  coinItems.forEach((c) => {
    if (c.taken) return;
    const p = project(c.lane, c.z);
    const r = 12 * p.scale;
    ctx.fillStyle = "#fbbf24";
    ctx.beginPath();
    ctx.arc(p.x, p.y - r, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#f59e0b";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}

function drawElephant() {
  const p = project(lane, 1);
  const x = p.x;
  let y = playerBaseY - jumpY;
  const s = p.scale * 1.1;

  if (ducking) {
    y += 18 * s;
    drawEllieBody(x, y, s * 0.82, true);
  } else {
    drawEllieBody(x, y, s, false);
  }
}

function drawEllieBody(x, y, s, isDuck) {
  const bodyH = isDuck ? 38 : 52;
  const bodyW = 34 * s;

  ctx.fillStyle = "#f9a8d4";
  ctx.beginPath();
  ctx.ellipse(x, y - bodyH * 0.45, bodyW * 0.55, bodyH * 0.42, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#f472b6";
  ctx.beginPath();
  ctx.arc(x, y - bodyH * 0.95, 22 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ff8fab";
  ctx.beginPath();
  ctx.ellipse(x - 20 * s, y - bodyH * 0.95, 8 * s, 18 * s, -0.3, 0, Math.PI * 2);
  ctx.ellipse(x + 20 * s, y - bodyH * 0.95, 8 * s, 18 * s, 0.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#f472b6";
  ctx.lineWidth = 5 * s;
  ctx.beginPath();
  ctx.moveTo(x, y - bodyH * 0.75);
  ctx.quadraticCurveTo(x + 8 * s, y - bodyH * 0.45, x + 6 * s, y - bodyH * 0.2);
  ctx.stroke();

  ctx.fillStyle = "#1e293b";
  ctx.beginPath();
  ctx.arc(x - 8 * s, y - bodyH, 4 * s, 0, Math.PI * 2);
  ctx.arc(x + 8 * s, y - bodyH, 4 * s, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ec4899";
  ctx.beginPath();
  ctx.arc(x - 12 * s, y - bodyH * 0.88, 5 * s, 0, Math.PI * 2);
  ctx.arc(x + 12 * s, y - bodyH * 0.88, 5 * s, 0, Math.PI * 2);
  ctx.fill();

  if (!isDuck) {
    ctx.fillStyle = "#f472b6";
    ctx.fillRect(x - 10 * s, y - 8 * s, 7 * s, 16 * s);
    ctx.fillRect(x + 3 * s, y - 8 * s, 7 * s, 16 * s);
  }
}

function drawHudHint() {
  ctx.fillStyle = "rgba(255,255,255,0.75)";
  ctx.font = "bold 13px Segoe UI, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("← → move  ·  SPACE jump  ·  ↓ slide", cx, h - 16);
}

function handleRunnerKeydown(e) {
  if (!runnerActive) return;
  if (e.code === "ArrowLeft" || e.code === "KeyA") runnerMoveLeft();
  if (e.code === "ArrowRight" || e.code === "KeyD") runnerMoveRight();
  if (e.code === "Space" || e.code === "ArrowUp" || e.code === "KeyW") {
    e.preventDefault();
    runnerJump();
  }
  if (e.code === "ArrowDown" || e.code === "KeyS") {
    e.preventDefault();
    runnerDuck();
  }
}

let touchStartX = 0;
let touchStartY = 0;

function handleRunnerTouchStart(e) {
  if (!runnerActive) return;
  const t = e.touches[0];
  touchStartX = t.clientX;
  touchStartY = t.clientY;
}

function handleRunnerTouchEnd(e) {
  if (!runnerActive) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - touchStartX;
  const dy = t.clientY - touchStartY;
  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 30) runnerMoveRight();
    else if (dx < -30) runnerMoveLeft();
  } else {
    if (dy < -30) runnerJump();
    else if (dy > 30) runnerDuck();
  }
}

function bindRunnerControls() {
  window.addEventListener("keydown", handleRunnerKeydown);
  const c = document.getElementById("runner-canvas");
  if (!c) return;
  c.addEventListener("touchstart", handleRunnerTouchStart, { passive: true });
  c.addEventListener("touchend", handleRunnerTouchEnd, { passive: true });
  window.addEventListener("resize", () => {
    if (runnerActive) resizeRunnerCanvas();
  });
}

bindRunnerControls();
