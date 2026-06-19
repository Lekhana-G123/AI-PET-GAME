import * as THREE from "three";
import { createElephant } from "./elephant.js";
import { createRooms } from "./rooms.js";
import { FOOD_CATALOG, createFoodMesh, preloadFoodTextures } from "./foods.js";
import { createSpeechCloud } from "./speechCloud.js";
import { buildMaterials, setupRenderer, setupEnvironment } from "./assets.js";
import { showWaterEffect } from "./waterFx.js";

const canvas = document.getElementById("game-canvas");
const moodBadgeEl = document.getElementById("mood-badge");
const xoModal = document.getElementById("xo-modal");
const playPicker = document.getElementById("play-picker");
const runnerModal = document.getElementById("runner-modal");
const loadingEl = document.getElementById("loading");

let currentRoom = "kitchen";
let isSleeping = false;
const tableFoods = [];
let rooms, interactables, cameras, materials;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;

setupRenderer(renderer);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeff6ff);
scene.fog = new THREE.Fog(0xeff6ff, 18, 36);

const camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 4.8, 8.5);
camera.lookAt(0, 1.4, 1);

scene.add(new THREE.AmbientLight(0xfef9c3, 0.35));
scene.add(new THREE.HemisphereLight(0xbfdbfe, 0xc4b5fd, 0.5));
const sun = new THREE.DirectionalLight(0xfffbeb, 1.1);
sun.position.set(6, 12, 8);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0002;
scene.add(sun);

const rim = new THREE.DirectionalLight(0x93c5fd, 0.35);
rim.position.set(-5, 8, 4);
scene.add(rim);

const fill = new THREE.PointLight(0xddd6fe, 0.4, 18);
fill.position.set(0, 3.5, 4);
scene.add(fill);

const elephant = createElephant();
const speechCloud = createSpeechCloud(elephant.group);

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.95);

let draggingFood = null;
let dragOffset = new THREE.Vector3();
let draggingElephant = false;
let elephantDragOffset = new THREE.Vector3();

function say(text) {
  const y = isSleeping ? 1.35 : elephant.isBathing() ? 1.75 : 2.45;
  speechCloud.setOffset(y);
  speechCloud.show(text);
}

function renderStats() {
  [["health", pet.health], ["energy", pet.energy], ["stress", pet.stress], ["bond", pet.bond]].forEach(([k, v]) => {
    document.getElementById(`${k}-bar`).style.width = `${v}%`;
  });
  moodBadgeEl.textContent = moodLabel(pet.mood);
}

function setCamera(roomId) {
  const cam = cameras[roomId];
  camera.position.copy(cam.pos);
  camera.lookAt(cam.look);
}

function elephantNear(target, maxDist = 2.1) {
  const elliePos = new THREE.Vector3();
  const targetPos = new THREE.Vector3();
  elephant.group.getWorldPosition(elliePos);
  target.getWorldPosition(targetPos);
  return elliePos.distanceTo(targetPos) <= maxDist;
}

function useShower() {
  if (elephant.isBathing()) return;
  if (!elephantNear(interactables.shower)) {
    say("Drag me into the shower!");
    return;
  }
  elephant.enterBath("shower", interactables.showerBathPos.clone());
  showWaterEffect(scene, interactables.showerFxPos, "shower", 3200);
  say(doShower());
  savePet();
  renderStats();
}

function useTub() {
  if (elephant.isBathing()) return;
  if (!elephantNear(interactables.tub)) {
    say("Drag me into the bathtub!");
    return;
  }
  elephant.enterBath("tub", interactables.tubBathPos.clone());
  showWaterEffect(scene, interactables.tubFxPos, "tub", 3200);
  if (interactables.tubWater) interactables.tubWater.material.opacity = 0.8;
  setTimeout(() => {
    if (interactables.tubWater) interactables.tubWater.material.opacity = 0.65;
  }, 2800);
  say(doBath());
  savePet();
  renderStats();
}

function useCommode() {
  if (!elephantNear(interactables.commode)) {
    say("Drag me to the toilet first!");
    return;
  }
  say(doToilet());
  savePet();
  renderStats();
}

async function setupTableFoods() {
  const slots = [-3.2, -2.3, -1.4, -0.5, 0.4, 1.3, 2.2, 3.1];
  for (let i = 0; i < FOOD_CATALOG.length; i++) {
    const food = FOOD_CATALOG[i];
    const mesh = await createFoodMesh(food.id);
    mesh.scale.setScalar(0.68);
    mesh.position.set(slots[i], 0, 0);
    mesh.userData.home = mesh.position.clone();
    mesh.userData.onTable = true;
    interactables.foodTable.add(mesh);
    tableFoods.push(mesh);
  }
}

function respawnFood(mesh) {
  mesh.position.copy(mesh.userData.home);
  mesh.visible = true;
  mesh.userData.onTable = true;
  if (!mesh.parent) interactables.foodTable.add(mesh);
}

function setSleepVisuals(asleep) {
  if (interactables.blanket) interactables.blanket.visible = asleep;
  if (interactables.blanketFold) interactables.blanketFold.visible = asleep;
  if (interactables.zzzGroup) interactables.zzzGroup.visible = asleep;
}

function switchRoom(roomId) {
  applyTimeDecay();
  currentRoom = roomId;

  Object.entries(rooms).forEach(([id, group]) => {
    group.visible = id === roomId;
  });

  const roomGroup = rooms[roomId];
  if (elephant.group.parent !== roomGroup) {
    roomGroup.add(elephant.group);
  }

  if (roomId === "kitchen") {
    isSleeping = false;
    setSleepVisuals(false);
    elephant.wakeUp();
    elephant.group.position.set(0, 0, 0.2);
  } else if (roomId === "bedroom") {
    if (isSleeping) {
      elephant.setPose("sleep", interactables.bedSleepPos);
      setSleepVisuals(true);
    } else {
      elephant.wakeUp();
      elephant.group.position.set(1.5, 0, 0);
      setSleepVisuals(false);
    }
  } else {
    isSleeping = false;
    setSleepVisuals(false);
    elephant.wakeUp();
    elephant.group.position.set(0, 0, roomId === "bathroom" ? 0.5 : roomId === "play" ? 0.8 : -0.5);
  }

  setCamera(roomId);

  document.querySelectorAll("[data-room]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.room === roomId);
  });

  if (roomId === "play") openPlayPicker();
  if (roomId === "bathroom") say("Shower, tub, or toilet — drag me there!");

  savePet();
  renderStats();
}

function openPlayPicker() {
  playPicker.classList.remove("hidden");
  say("XO or Ellie Run — tap a game!");
}

function closePlayPicker() {
  playPicker.classList.add("hidden");
}

function openXo() {
  closePlayPicker();
  xoModal.classList.remove("hidden");
  initTicTacToe(onXoEnd);
}

function closeXo() {
  xoModal.classList.add("hidden");
}

function openRunner() {
  closePlayPicker();
  runnerModal.classList.remove("hidden");
  initTempleRun(onRunnerEnd);
}

function closeRunner() {
  stopTempleRun();
  runnerModal.classList.add("hidden");
  document.getElementById("runner-gameover").classList.add("hidden");
}

function onRunnerEnd(score, coinCount) {
  say(applyRunnerResult(score, coinCount));
  savePet();
  renderStats();
}

function onXoEnd(result) {
  say(applyXoResult(result));
  savePet();
  renderStats();
}

function tryFeedFood() {
  if (!draggingFood || currentRoom !== "kitchen" || elephant.isCelebrating()) return false;

  const mouth = elephant.getMouthWorldPosition();
  const foodPos = new THREE.Vector3();
  draggingFood.getWorldPosition(foodPos);

  if (mouth.distanceTo(foodPos) > 1.15) return false;

  const foodId = draggingFood.userData.foodId;
  const eaten = draggingFood;
  eaten.visible = false;
  eaten.userData.onTable = false;
  eaten.parent?.remove(eaten);
  draggingFood = null;

  say(doFeed(foodId));
  elephant.playCelebrate();
  savePet();
  renderStats();

  setTimeout(() => respawnFood(eaten), 4000);
  return true;
}

function trySleep() {
  if (currentRoom !== "bedroom" || isSleeping) return;
  isSleeping = true;
  elephant.setPose("sleep", interactables.bedSleepPos);
  setSleepVisuals(true);
  say(doSleep());
  savePet();
  renderStats();
}


function onPointerDown(event) {
  if (event.target.closest("#hud")) return;

  updatePointer(event);
  raycaster.setFromCamera(pointer, camera);

  const hits = raycaster.intersectObjects(scene.children, true);
  if (!hits.length) return;

  const obj = findInteractive(hits[0].object);
  if (!obj) return;

  if (obj.userData.type === "food" && currentRoom === "kitchen" && obj.visible && obj.userData.onTable) {
    if (elephant.isCelebrating()) return;
    draggingFood = obj;
    const hit = hits[0].point.clone();
    interactables.foodTable.worldToLocal(hit);
    dragOffset.copy(obj.position).sub(hit);
    return;
  }

  if (obj.userData.type === "shower" && currentRoom === "bathroom") {
    useShower();
    return;
  }

  if (obj.userData.type === "tub" && currentRoom === "bathroom") {
    useTub();
    return;
  }

  if (obj.userData.type === "commode" && currentRoom === "bathroom") {
    useCommode();
    return;
  }

  if (obj === elephant.group || obj.userData.type === "elephant") {
    if (isSleeping || elephant.isCelebrating() || elephant.isBathing()) return;

    if (currentRoom === "living") {
      say(doChat());
      savePet();
      renderStats();
      return;
    }

    if (currentRoom === "bedroom" || currentRoom === "bathroom") {
      draggingElephant = true;
      elephant.setDragging(true);
      const hit = hits[0].point;
      elephantDragOffset.copy(elephant.group.position).sub(hit);
    }
    return;
  }

  if (obj.userData.type === "bed" && currentRoom === "bedroom" && isSleeping) {
    isSleeping = false;
    setSleepVisuals(false);
    elephant.wakeUp();
    elephant.group.position.set(1.5, 0, 0);
    say("Good morning! I'm awake!");
    savePet();
    renderStats();
    return;
  }

  if (obj.userData.type === "xo" && currentRoom === "play") {
    openXo();
    return;
  }

  if (obj.userData.type === "runner" && currentRoom === "play") {
    openRunner();
    return;
  }
}

function findInteractive(obj) {
  let current = obj;
  while (current) {
    if (current.userData?.type || current.name === "elephant") return current;
    current = current.parent;
  }
  return null;
}

function onPointerMove(event) {
  updatePointer(event);
  raycaster.setFromCamera(pointer, camera);

  const hit = new THREE.Vector3();
  if (!raycaster.ray.intersectPlane(dragPlane, hit)) return;

  if (draggingFood) {
    const localHit = hit.clone();
    interactables.foodTable.worldToLocal(localHit);
    draggingFood.position.copy(localHit.add(dragOffset));
    draggingFood.position.y = Math.max(0.05, draggingFood.position.y);
    tryFeedFood();
    return;
  }

  if (!draggingElephant) return;

  elephant.group.position.x = hit.x + elephantDragOffset.x;
  elephant.group.position.z = hit.z + elephantDragOffset.z;
  elephant.group.position.y = 0;

  if (currentRoom === "bathroom" && !elephant.isBathing()) {
    if (elephantNear(interactables.shower, 1.5)) {
      elephant.previewBath("shower", interactables.showerBathPos.clone());
    } else if (elephantNear(interactables.tub, 1.5)) {
      elephant.previewBath("tub", interactables.tubBathPos.clone());
    } else if (elephant.isBathPreview()) {
      elephant.clearBathPreview();
    }
  }
}

function onPointerUp() {
  if (draggingFood) {
    if (!tryFeedFood()) {
      draggingFood.position.copy(draggingFood.userData.home);
    }
    draggingFood = null;
  }

  if (!draggingElephant) return;

  draggingElephant = false;
  elephant.setDragging(false);

  if (currentRoom === "bedroom" && interactables.bed && !isSleeping) {
    const bedPos = new THREE.Vector3();
    const elliePos = new THREE.Vector3();
    interactables.bed.getWorldPosition(bedPos);
    elephant.group.getWorldPosition(elliePos);
    if (elliePos.distanceTo(bedPos) < 2.2) trySleep();
    else elephant.group.position.set(1.5, 0, 0);
  }

  if (currentRoom === "bathroom") {
    if (elephantNear(interactables.shower, 1.5)) useShower();
    else if (elephantNear(interactables.tub, 1.5)) useTub();
    else if (elephantNear(interactables.commode, 1.5)) useCommode();
    else if (elephant.isBathPreview()) elephant.clearBathPreview();
  }
}

function updatePointer(event) {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
}

function animate() {
  requestAnimationFrame(animate);
  elephant.animate(0.016, pet.mood);
  renderer.render(scene, camera);
}

document.querySelectorAll("[data-room]").forEach((btn) => {
  btn.addEventListener("click", () => switchRoom(btn.dataset.room));
});

document.getElementById("close-xo").addEventListener("click", closeXo);
document.getElementById("xo-restart").addEventListener("click", () => initTicTacToe(onXoEnd));

document.getElementById("close-play-picker").addEventListener("click", closePlayPicker);
document.getElementById("play-xo-btn").addEventListener("click", openXo);
document.getElementById("play-runner-btn").addEventListener("click", openRunner);

document.getElementById("close-runner").addEventListener("click", closeRunner);
document.getElementById("runner-restart").addEventListener("click", () => {
  document.getElementById("runner-gameover").classList.add("hidden");
  initTempleRun(onRunnerEnd);
});
document.getElementById("runner-quit").addEventListener("click", closeRunner);

playPicker.addEventListener("click", (e) => {
  if (e.target === playPicker) closePlayPicker();
});

runnerModal.addEventListener("click", (e) => {
  if (e.target === runnerModal) closeRunner();
});
document.getElementById("reset-btn").addEventListener("click", () => {
  if (!confirm("Reset Ellie?")) return;
  resetPet();
  isSleeping = false;
  setSleepVisuals(false);
  elephant.wakeUp();
  tableFoods.forEach((f) => respawnFood(f));
  switchRoom("kitchen");
  say("Drag food from the table to my mouth!");
  renderStats();
});

xoModal.addEventListener("click", (e) => {
  if (e.target === xoModal) closeXo();
});

canvas.addEventListener("pointerdown", onPointerDown);
canvas.addEventListener("pointermove", onPointerMove);
canvas.addEventListener("pointerup", onPointerUp);
canvas.addEventListener("pointerleave", onPointerUp);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

elephant.group.userData.type = "elephant";
elephant.group.traverse((child) => {
  if (child.isMesh) child.userData.type = "elephant";
});

async function initGame() {
  setupEnvironment(renderer, scene);
  materials = await buildMaterials();
  await preloadFoodTextures();

  ({ rooms, interactables, cameras } = createRooms(scene, materials));
  elephant.group.position.set(0, 0, 0.2);
  rooms.kitchen.add(elephant.group);

  await setupTableFoods();
  applyTimeDecay();
  renderStats();
  say("Drag food to my mouth!");
  switchRoom("kitchen");
  loadingEl.classList.add("hidden");
  animate();
}

initGame().catch((err) => {
  console.error(err);
  loadingEl.textContent = "Loading failed — refresh the page";
});
