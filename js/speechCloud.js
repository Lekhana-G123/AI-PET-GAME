import * as THREE from "three";

function drawBubble(ctx, text, w, h) {
  ctx.clearRect(0, 0, w, h);

  const pad = 28;
  ctx.font = "bold 26px Segoe UI, Arial";
  const lines = wrapText(ctx, text, w - pad * 2);
  const lineH = 32;
  const boxH = Math.max(80, lines.length * lineH + pad * 1.4);
  const boxW = w - 20;

  ctx.fillStyle = "#ffffff";
  ctx.strokeStyle = "#8b5cf6";
  ctx.lineWidth = 5;
  roundRect(ctx, 10, 8, boxW, boxH, 22);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(w / 2 - 14, boxH + 6);
  ctx.lineTo(w / 2, boxH + 28);
  ctx.lineTo(w / 2 + 14, boxH + 6);
  ctx.closePath();
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#1e293b";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  lines.forEach((line, i) => {
    ctx.fillText(line, w / 2, 24 + i * lineH + (boxH - lines.length * lineH) / 2);
  });

  return boxH + 36;
}

function wrapText(ctx, text, maxW) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxW && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  });
  if (line) lines.push(line);
  return lines.slice(0, 3);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createSpeechCloud(parent) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });

  const sprite = new THREE.Sprite(material);
  sprite.name = "speechCloud";
  sprite.position.set(0, 3.6, 0);
  sprite.scale.set(2.8, 1.4, 1);
  sprite.visible = false;
  sprite.renderOrder = 999;
  parent.add(sprite);

  let hideTimer = null;

  function show(text) {
    const ctx = canvas.getContext("2d");
    const usedH = drawBubble(ctx, text, canvas.width, canvas.height);
    texture.needsUpdate = true;

    const aspect = canvas.width / Math.max(usedH, 80);
    sprite.scale.set(2.6, 2.6 / aspect, 1);
    sprite.visible = true;

    if (hideTimer) clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      sprite.visible = false;
    }, 4000);
  }

  function setOffset(y) {
    sprite.position.y = y;
  }

  function hide() {
    sprite.visible = false;
    if (hideTimer) clearTimeout(hideTimer);
  }

  return { sprite, show, hide, setOffset };
}
