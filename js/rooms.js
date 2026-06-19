import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { addBathroom } from "./bathroom.js";

function makeRoom(name, floorMaterial, wallMaterial) {
  const room = new THREE.Group();
  room.name = name;
  room.visible = false;

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    floorMaterial
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  room.add(floor);

  const wallMat = wallMaterial instanceof THREE.Material
    ? wallMaterial
    : new THREE.MeshStandardMaterial({ color: wallMaterial, roughness: 0.85 });
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), wallMat);
  backWall.position.set(0, 3, -6);
  room.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-6, 3, 0);
  room.add(leftWall);

  return room;
}

function makePictureTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 0, 768);
  bg.addColorStop(0, "#ddd6fe");
  bg.addColorStop(1, "#bfdbfe");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 768);

  ctx.fillStyle = "rgba(255,255,255,0.35)";
  ctx.fillRect(40, 40, 944, 688);

  const drawPhotoElephant = (x, y, scale) => {
    const grad = ctx.createRadialGradient(x, y, 10, x, y, 80 * scale);
    grad.addColorStop(0, "#ffc0cb");
    grad.addColorStop(1, "#ff9eb5");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y + 30 * scale, 55 * scale, 42 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(x, y - 30 * scale, 38 * scale, 34 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.beginPath();
    ctx.arc(x - 12 * scale, y - 35 * scale, 5 * scale, 0, Math.PI * 2);
    ctx.arc(x + 12 * scale, y - 35 * scale, 5 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#ff9eb5";
    ctx.lineWidth = 8 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y - 10 * scale);
    ctx.quadraticCurveTo(x + 20 * scale, y + 20 * scale, x + 8 * scale, y + 45 * scale);
    ctx.stroke();
  };

  drawPhotoElephant(300, 420, 1.15);
  drawPhotoElephant(520, 400, 1);
  drawPhotoElephant(720, 430, 0.82);

  ctx.fillStyle = "#4338ca";
  ctx.font = "bold 52px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("Ellie's Family", 512, 120);

  ctx.fillStyle = "#6366f1";
  ctx.font = "28px Segoe UI";
  ctx.fillText("Summer Safari Trip · 2024", 512, 165);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addBedroomDecor(bedroom, materials) {
  const wood = materials.wood;
  const fabric = materials.fabric;
  const quilt = materials.quilt;
  const velvet = materials.velvet;
  const gold = materials.gold;

  const bedGroup = new THREE.Group();
  bedGroup.name = "bedGroup";

  const headboard = new THREE.Mesh(
    new RoundedBoxGeometry(3.3, 1.4, 0.18, 4, 0.04),
    wood
  );
  headboard.position.set(0, 1.05, -1.05);
  headboard.castShadow = true;
  bedGroup.add(headboard);

  const bedFrame = new THREE.Mesh(
    new RoundedBoxGeometry(3.2, 0.45, 2.2, 4, 0.05),
    wood
  );
  bedFrame.position.set(0, 0.22, 0);
  bedFrame.castShadow = true;
  bedGroup.add(bedFrame);

  const mattress = new THREE.Mesh(
    new RoundedBoxGeometry(3, 0.32, 2, 4, 0.06),
    fabric
  );
  mattress.position.set(0, 0.52, 0);
  mattress.castShadow = true;
  bedGroup.add(mattress);

  const pillow = new THREE.Mesh(
    new RoundedBoxGeometry(0.85, 0.18, 0.62, 4, 0.05),
    new THREE.MeshStandardMaterial({ color: 0xfff1f5, roughness: 0.92 })
  );
  pillow.position.set(-1.02, 0.8, -0.15);
  pillow.rotation.x = -0.12;
  bedGroup.add(pillow);

  const blanket = new THREE.Mesh(
    new RoundedBoxGeometry(2.35, 0.1, 1.65, 3, 0.03),
    quilt
  );
  blanket.position.set(0.18, 0.76, 0.12);
  blanket.visible = false;
  blanket.name = "blanket";
  bedGroup.add(blanket);

  const blanketFold = new THREE.Mesh(
    new RoundedBoxGeometry(0.95, 0.12, 1.45, 3, 0.03),
    quilt
  );
  blanketFold.position.set(0.95, 0.83, 0.12);
  blanketFold.visible = false;
  blanketFold.name = "blanketFold";
  bedGroup.add(blanketFold);

  bedGroup.position.set(-2, 0, 0);
  bedroom.add(bedGroup);

  const bedZone = new THREE.Mesh(
    new THREE.BoxGeometry(3, 0.1, 2),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  bedZone.position.set(-2, 0.65, 0);
  bedZone.userData = { type: "bed" };
  bedroom.add(bedZone);

  const nightstand = new THREE.Mesh(
    new RoundedBoxGeometry(0.72, 0.72, 0.55, 3, 0.04),
    wood
  );
  nightstand.position.set(0.2, 0.36, -1.2);
  nightstand.castShadow = true;
  bedroom.add(nightstand);

  const drawer = new THREE.Mesh(
    new RoundedBoxGeometry(0.62, 0.18, 0.48, 2, 0.02),
    wood
  );
  drawer.position.set(0.2, 0.28, -1.16);
  bedroom.add(drawer);

  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 12, 12),
    gold
  );
  knob.position.set(0.2, 0.28, -0.88);
  bedroom.add(knob);

  const lampBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.14, 0.12, 16),
    gold
  );
  lampBase.position.set(0.2, 0.78, -1.2);
  bedroom.add(lampBase);

  const lampStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.03, 0.42, 12),
    gold
  );
  lampStem.position.set(0.2, 1.02, -1.2);
  bedroom.add(lampStem);

  const lampShade = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.26, 0.32, 20, 1, true),
    new THREE.MeshStandardMaterial({
      color: 0xfff1f5,
      emissive: 0xddd6fe,
      emissiveIntensity: 0.6,
      side: THREE.DoubleSide,
      roughness: 0.7,
    })
  );
  lampShade.position.set(0.2, 1.28, -1.2);
  bedroom.add(lampShade);

  const lampLight = new THREE.PointLight(0xfde68a, 0.7, 5);
  lampLight.position.set(0.2, 1.2, -1.2);
  lampLight.name = "lampLight";
  bedroom.add(lampLight);

  const chairGroup = new THREE.Group();
  const chairSeat = new THREE.Mesh(
    new RoundedBoxGeometry(0.88, 0.14, 0.88, 4, 0.04),
    velvet
  );
  chairSeat.position.set(0, 0.52, 0);
  chairSeat.castShadow = true;
  chairGroup.add(chairSeat);

  const chairBack = new THREE.Mesh(
    new RoundedBoxGeometry(0.88, 0.95, 0.14, 4, 0.04),
    velvet
  );
  chairBack.position.set(0, 1.02, 0.42);
  chairGroup.add(chairBack);

  const legGeo = new THREE.CylinderGeometry(0.04, 0.05, 0.5, 10);
  [[-0.35, -0.35], [0.35, -0.35], [-0.35, 0.35], [0.35, 0.35]].forEach(([x, z]) => {
    const leg = new THREE.Mesh(legGeo, wood);
    leg.position.set(x, 0.25, z);
    chairGroup.add(leg);
  });
  chairGroup.position.set(1.8, 0, 1.5);
  bedroom.add(chairGroup);

  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(1.65, 48),
    materials.rug
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.5, 0.02, 0.5);
  rug.receiveShadow = true;
  bedroom.add(rug);

  const frame = new THREE.Mesh(
    new RoundedBoxGeometry(2.3, 1.65, 0.1, 2, 0.02),
    gold
  );
  frame.position.set(1.5, 2.55, -5.88);
  bedroom.add(frame);

  const photo = new THREE.Mesh(
    new THREE.PlaneGeometry(2.05, 1.45),
    new THREE.MeshStandardMaterial({ map: makePictureTexture(), roughness: 0.6 })
  );
  photo.position.set(1.5, 2.55, -5.8);
  bedroom.add(photo);

  const shelf = new THREE.Mesh(
    new RoundedBoxGeometry(2.6, 0.14, 0.45, 2, 0.02),
    wood
  );
  shelf.position.set(-4, 1.85, -5.5);
  shelf.rotation.y = Math.PI / 2;
  bedroom.add(shelf);

  const bookColors = [0xfbbf24, 0x6366f1, 0x60a5fa, 0xa78bfa];
  bookColors.forEach((color, i) => {
    const book = new THREE.Mesh(
      new RoundedBoxGeometry(0.2, 0.52, 0.34, 2, 0.02),
      new THREE.MeshStandardMaterial({ color, roughness: 0.7 })
    );
    book.position.set(-5.72, 2.08, -4.55 + i * 0.42);
    bedroom.add(book);
  });

  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.35 })
  );
  ball.position.set(0.8, 0.22, 2.2);
  ball.castShadow = true;
  bedroom.add(ball);

  const toyBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.5 })
  );
  toyBody.position.set(-0.5, 0.22, 2.5);
  const toyHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd })
  );
  toyHead.position.set(-0.5, 0.42, 2.62);
  bedroom.add(toyBody, toyHead);

  const teddyBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 20, 20),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.85 })
  );
  teddyBody.position.set(-3.8, 0.24, 1.8);
  const teddyHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.85 })
  );
  teddyHead.position.set(-3.8, 0.46, 1.92);
  bedroom.add(teddyBody, teddyHead);

  const blocks = new THREE.Group();
  const blockColors = [0xfbbf24, 0x60a5fa, 0xa78bfa];
  blockColors.forEach((color, i) => {
    const block = new THREE.Mesh(
      new RoundedBoxGeometry(0.34, 0.34, 0.34, 2, 0.03),
      new THREE.MeshStandardMaterial({ color, roughness: 0.55 })
    );
    block.position.set(-3.5 + i * 0.38, 0.18 + i * 0.38, 2.3);
    blocks.add(block);
  });
  bedroom.add(blocks);

  const zzzGroup = new THREE.Group();
  zzzGroup.name = "zzz";
  zzzGroup.visible = false;
  zzzGroup.position.set(-2, 1.35, 0);
  ["Z", "z", "z"].forEach((letter, i) => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#6366f1";
    ctx.font = `bold ${40 - i * 6}px Segoe UI`;
    ctx.textAlign = "center";
    ctx.fillText(letter, 32, 44);
    const tex = new THREE.CanvasTexture(canvas);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true }));
    sprite.scale.set(0.45 - i * 0.08, 0.45 - i * 0.08, 1);
    sprite.position.set(i * 0.35, i * 0.25, 0);
    zzzGroup.add(sprite);
  });
  bedroom.add(zzzGroup);

  return { bedZone, bedGroup, blanket, blanketFold, zzzGroup };
}

export function createRooms(scene, materials) {
  const rooms = {};
  const interactables = {
    foodTable: null, bed: null, tub: null, shower: null, commode: null,
    tubWater: null, showerFxPos: null, tubFxPos: null,
    xoTable: null, blanket: null, blanketFold: null, zzzGroup: null,
  };
  const cameras = {};

  const kitchenFloor = new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.9 });
  const kitchen = makeRoom("kitchen", kitchenFloor, new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.9 }));
  kitchen.visible = true;

  const shelfL = new THREE.Mesh(
    new RoundedBoxGeometry(0.35, 2.8, 4.5, 2, 0.03),
    materials.shelf
  );
  shelfL.position.set(-4.2, 1.5, 2.2);
  kitchen.add(shelfL);

  const shelfR = shelfL.clone();
  shelfR.position.x = 4.2;
  kitchen.add(shelfR);

  const backShelf = new THREE.Mesh(
    new RoundedBoxGeometry(7.8, 0.2, 0.4),
    materials.shelf
  );
  backShelf.position.set(0, 2.2, 3.8);
  kitchen.add(backShelf);

  const table = new THREE.Mesh(
    new RoundedBoxGeometry(7.5, 0.18, 1.9, 4, 0.03),
    materials.wood
  );
  table.position.set(0, 0.78, 2.2);
  table.castShadow = true;
  table.receiveShadow = true;
  kitchen.add(table);

  const tableCloth = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.03, 1.75),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.8 })
  );
  tableCloth.position.set(0, 0.89, 2.2);
  kitchen.add(tableCloth);

  const foodTable = new THREE.Group();
  foodTable.name = "foodTable";
  foodTable.position.set(0, 0.9, 2.2);
  kitchen.add(foodTable);
  interactables.foodTable = foodTable;

  scene.add(kitchen);
  rooms.kitchen = kitchen;
  cameras.kitchen = { pos: new THREE.Vector3(0, 4.8, 8.5), look: new THREE.Vector3(0, 1.4, 1) };

  const bedroom = makeRoom("bedroom", materials.floor, new THREE.MeshStandardMaterial({ color: 0xc4b5fd, roughness: 0.9 }));
  const bedroomItems = addBedroomDecor(bedroom, materials);
  interactables.bed = bedroomItems.bedZone;
  interactables.blanket = bedroomItems.blanket;
  interactables.blanketFold = bedroomItems.blanketFold;
  interactables.zzzGroup = bedroomItems.zzzGroup;
  interactables.bedSleepPos = new THREE.Vector3(-2, 0.82, 0.1);

  scene.add(bedroom);
  rooms.bedroom = bedroom;
  cameras.bedroom = { pos: new THREE.Vector3(1, 4.2, 8), look: new THREE.Vector3(-1.5, 1, 0) };

  const bathroom = addBathroom(scene, materials, interactables);
  rooms.bathroom = bathroom;
  cameras.bathroom = { pos: new THREE.Vector3(0, 5.2, 9.5), look: new THREE.Vector3(0, 1.4, -0.5) };

  const living = makeRoom(
    "living",
    new THREE.MeshStandardMaterial({ color: 0xeff6ff, roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.9 })
  );
  const rug = new THREE.Mesh(
    new THREE.CircleGeometry(2.2, 32),
    new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.85, emissive: 0x6366f1, emissiveIntensity: 0.04 })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0, 0.01, 0.5);
  living.add(rug);

  const sofa = new THREE.Mesh(
    new THREE.BoxGeometry(3, 0.8, 1),
    new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.88 })
  );
  sofa.position.set(0, 0.4, -3);
  living.add(sofa);

  scene.add(living);
  rooms.living = living;
  cameras.living = { pos: new THREE.Vector3(0, 4.5, 9), look: new THREE.Vector3(0, 1.5, 0) };

  const play = makeRoom(
    "play",
    new THREE.MeshStandardMaterial({ color: 0xfffbeb, roughness: 0.9 }),
    new THREE.MeshStandardMaterial({ color: 0xbfdbfe, roughness: 0.9 })
  );
  const gameTable = new THREE.Mesh(
    new RoundedBoxGeometry(2.5, 0.16, 2.5, 3, 0.03),
    materials.wood
  );
  gameTable.position.set(-1.8, 0.85, 0);
  gameTable.userData = { type: "xo" };
  play.add(gameTable);
  interactables.xoTable = gameTable;

  const xoLabel = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.5, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.5 })
  );
  xoLabel.position.set(-1.8, 1.35, 0);
  play.add(xoLabel);

  const runnerPad = new THREE.Mesh(
    new RoundedBoxGeometry(2.2, 0.12, 3.2, 3, 0.03),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.55 })
  );
  runnerPad.position.set(1.8, 0.06, 0);
  runnerPad.userData = { type: "runner" };
  play.add(runnerPad);
  interactables.runnerPad = runnerPad;

  const runnerArchL = new THREE.Mesh(
    new THREE.BoxGeometry(0.15, 2.2, 0.15),
    new THREE.MeshStandardMaterial({ color: 0x6366f1 })
  );
  runnerArchL.position.set(0.9, 1.1, -1.4);
  play.add(runnerArchL);

  const runnerArchR = runnerArchL.clone();
  runnerArchR.position.x = 2.7;
  play.add(runnerArchR);

  const runnerArchTop = new THREE.Mesh(
    new THREE.BoxGeometry(1.95, 0.15, 0.15),
    new THREE.MeshStandardMaterial({ color: 0x6366f1 })
  );
  runnerArchTop.position.set(1.8, 2.15, -1.4);
  play.add(runnerArchTop);

  const runnerSign = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.45, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xa78bfa, emissive: 0x818cf8, emissiveIntensity: 0.15 })
  );
  runnerSign.position.set(1.8, 1.75, -1.32);
  play.add(runnerSign);

  scene.add(play);
  rooms.play = play;
  cameras.play = { pos: new THREE.Vector3(0, 4.5, 9), look: new THREE.Vector3(0, 1.5, 0) };

  return { rooms, interactables, cameras };
}
