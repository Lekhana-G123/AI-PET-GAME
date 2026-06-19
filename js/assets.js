import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function makeCanvasTexture(drawFn, w = 256, h = 256) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  drawFn(canvas.getContext("2d"), w, h);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createWoodTexture() {
  return makeCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = "#fde68a";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 28; i++) {
      ctx.strokeStyle = `rgba(217, 119, 6, ${0.1 + Math.random() * 0.08})`;
      ctx.beginPath();
      ctx.moveTo(0, Math.random() * h);
      ctx.lineTo(w, Math.random() * h);
      ctx.stroke();
    }
  }, 512, 512);
}

export function createWallTexture(top, bottom) {
  return makeCanvasTexture((ctx, w, h) => {
    const grd = ctx.createLinearGradient(0, 0, 0, h);
    grd.addColorStop(0, top);
    grd.addColorStop(1, bottom);
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, w, h);
  }, 512, 512);
}

export function createFabricTexture(base = "#ede9fe", weave = "#ddd6fe") {
  return makeCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 5) {
      for (let x = 0; x < w; x += 5) {
        ctx.fillStyle = (x + y) % 10 === 0 ? weave : base;
        ctx.fillRect(x, y, 5, 5);
      }
    }
  }, 256, 256);
}

export function createQuiltTexture() {
  return makeCanvasTexture((ctx, w, h) => {
    const step = 32;
    const colors = ["#c4b5fd", "#93c5fd", "#fde68a", "#ddd6fe"];
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        ctx.fillStyle = colors[(x / step + y / step) % colors.length];
        ctx.fillRect(x + 2, y + 2, step - 4, step - 4);
      }
    }
  }, 256, 256);
}

export function createRugTexture() {
  return makeCanvasTexture((ctx, w, h) => {
    const grd = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, w / 2);
    grd.addColorStop(0, "#a78bfa");
    grd.addColorStop(1, "#6366f1");
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, w, h);
  }, 512, 512);
}

export function createFloorTexture(color = "#eff6ff") {
  return makeCanvasTexture((ctx, w, h) => {
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, w, h);
  }, 512, 512);
}

export function setupRenderer(renderer) {
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
}

export function setupEnvironment(renderer, scene) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
}

export async function buildMaterials() {
  const woodMap = createWoodTexture();
  const wallMap = createWallTexture("#dbeafe", "#bfdbfe");
  const fabricMap = createFabricTexture("#ede9fe", "#c4b5fd");
  const quiltMap = createQuiltTexture();
  const rugMap = createRugTexture();
  const floorMap = createFloorTexture("#eff6ff");
  const velvetMap = createFabricTexture("#ddd6fe", "#a78bfa");

  woodMap.repeat.set(2, 2);
  floorMap.repeat.set(3, 3);

  return {
    wood: new THREE.MeshStandardMaterial({ map: woodMap, roughness: 0.78 }),
    wall: new THREE.MeshStandardMaterial({ map: wallMap, roughness: 0.9 }),
    fabric: new THREE.MeshStandardMaterial({ map: fabricMap, roughness: 0.92 }),
    quilt: new THREE.MeshStandardMaterial({ map: quiltMap, roughness: 0.9 }),
    rug: new THREE.MeshStandardMaterial({ map: rugMap, roughness: 0.95 }),
    floor: new THREE.MeshStandardMaterial({ map: floorMap, roughness: 0.9 }),
    velvet: new THREE.MeshStandardMaterial({ map: velvetMap, roughness: 0.88 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.5, roughness: 0.35 }),
    plate: new THREE.MeshStandardMaterial({ color: 0xf0f9ff, roughness: 0.22 }),
    shelf: new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.75 }),
  };
}
