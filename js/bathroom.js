import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

function makeTileTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const step = 32;
  for (let y = 0; y < 256; y += step) {
    for (let x = 0; x < 256; x += step) {
      ctx.fillStyle = (x / step + y / step) % 2 === 0 ? "#93c5fd" : "#60a5fa";
      ctx.fillRect(x + 1, y + 1, step - 2, step - 2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function addBathroom(scene, materials, interactables) {
  const bathroom = new THREE.Group();
  bathroom.name = "bathroom";
  bathroom.visible = false;

  const tileMap = makeTileTexture();
  const floorMat = new THREE.MeshStandardMaterial({ map: tileMap, roughness: 0.55 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.88 });
  const tileMat = new THREE.MeshStandardMaterial({ color: 0x60a5fa, roughness: 0.38 });
  const white = new THREE.MeshStandardMaterial({ color: 0xf0f9ff, roughness: 0.18 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xbfdbfe, metalness: 0.55, roughness: 0.25 });
  const wood = new THREE.MeshStandardMaterial({ color: 0xa78bfa, roughness: 0.78 });
  const glass = new THREE.MeshStandardMaterial({
    color: 0xddd6fe,
    transparent: true,
    opacity: 0.4,
    roughness: 0.05,
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  bathroom.add(floor);

  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), wallMat);
  backWall.position.set(0, 3, -6);
  bathroom.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), wallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-6, 3, 0);
  bathroom.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 6), wallMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(6, 3, 0);
  bathroom.add(rightWall);

  // Ceiling light
  const lightFixture = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 0.1, 20),
    new THREE.MeshStandardMaterial({ color: 0xfef9c3, emissive: 0xfde68a, emissiveIntensity: 0.35 })
  );
  lightFixture.position.set(0, 5.85, 0);
  bathroom.add(lightFixture);

  const bathPoint = new THREE.PointLight(0xbfdbfe, 0.45, 10);
  bathPoint.position.set(0, 5, 0);
  bathroom.add(bathPoint);

  // Window
  const windowFrame = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 0.08), wood);
  windowFrame.position.set(0, 3.2, -5.92);
  bathroom.add(windowFrame);
  const windowGlass = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 1.15, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xbfdbfe, transparent: true, opacity: 0.5 })
  );
  windowGlass.position.set(0, 3.2, -5.88);
  bathroom.add(windowGlass);

  // Vanity sink (back right area)
  const vanity = new THREE.Mesh(new RoundedBoxGeometry(1.6, 0.85, 0.55, 3, 0.04), wood);
  vanity.position.set(4.2, 0.42, -4.5);
  vanity.castShadow = true;
  bathroom.add(vanity);

  const sinkBasin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.28, 0.12, 20),
    white
  );
  sinkBasin.position.set(4.2, 0.88, -4.5);
  bathroom.add(sinkBasin);

  const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.25, 8), chrome);
  faucet.position.set(4.2, 1.02, -4.72);
  bathroom.add(faucet);
  const faucetSpout = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.02, 6, 12, Math.PI), chrome);
  faucetSpout.rotation.x = Math.PI / 2;
  faucetSpout.position.set(4.2, 0.98, -4.62);
  bathroom.add(faucetSpout);

  const mirror = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.9, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xe0e7ff, metalness: 0.35, roughness: 0.15 })
  );
  mirror.position.set(4.2, 2.35, -5.85);
  bathroom.add(mirror);

  const mirrorLight = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 0.05, 0.06),
    new THREE.MeshStandardMaterial({ color: 0xfff7ed, emissive: 0xfde68a, emissiveIntensity: 0.4 })
  );
  mirrorLight.position.set(4.2, 2.85, -5.82);
  bathroom.add(mirrorLight);

  // Shelf with toiletries
  const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.06, 0.3), white);
  shelf.position.set(4.2, 1.55, -5.75);
  bathroom.add(shelf);

  const bottleColors = [0xfde68a, 0x93c5fd, 0xc4b5fd];
  bottleColors.forEach((color, i) => {
    const bottle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.06, 0.22, 10),
      new THREE.MeshStandardMaterial({ color, roughness: 0.3 })
    );
    bottle.position.set(3.85 + i * 0.28, 1.72, -5.72);
    bathroom.add(bottle);
  });

  const toothbrushCup = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.08, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0xddd6fe, roughness: 0.25 })
  );
  toothbrushCup.position.set(4.65, 1.7, -5.72);
  bathroom.add(toothbrushCup);

  // Towel rack
  const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.1, 8), chrome);
  rackBar.rotation.z = Math.PI / 2;
  rackBar.position.set(-5.85, 2.1, -2);
  bathroom.add(rackBar);

  const towelColors = [0xa78bfa, 0x60a5fa];
  towelColors.forEach((color, i) => {
    const towel = new THREE.Mesh(
      new RoundedBoxGeometry(0.45, 0.7, 0.06, 2, 0.02),
      new THREE.MeshStandardMaterial({ color, roughness: 0.9 })
    );
    towel.position.set(-5.78, 1.75 - i * 0.15, -2 + i * 0.2);
    towel.rotation.y = Math.PI / 2;
    bathroom.add(towel);
  });

  // Bath mat
  const bathMat = new THREE.Mesh(
    new RoundedBoxGeometry(1.8, 0.04, 1.1, 2, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.95 })
  );
  bathMat.position.set(0, 0.02, 0.8);
  bathroom.add(bathMat);

  // ── Shower (left) ──
  const showerBase = new THREE.Mesh(new RoundedBoxGeometry(1.8, 0.12, 1.6, 2, 0.02), tileMat);
  showerBase.position.set(-2.8, 0.06, -1);
  bathroom.add(showerBase);

  const showerBack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 2.3, 0.06), tileMat);
  showerBack.position.set(-2.8, 1.15, -1.75);
  bathroom.add(showerBack);

  const showerGlassL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.2, 1.5), glass);
  showerGlassL.position.set(-1.9, 1.1, -1);
  bathroom.add(showerGlassL);

  const showerGlassR = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 0.06), glass);
  showerGlassR.position.set(-2.8, 1.1, -0.25);
  bathroom.add(showerGlassR);

  const curtainRod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.7, 8), chrome);
  curtainRod.rotation.z = Math.PI / 2;
  curtainRod.position.set(-2.8, 2.45, -1);
  bathroom.add(curtainRod);

  const curtain = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 2.1),
    new THREE.MeshStandardMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.55, side: THREE.DoubleSide })
  );
  curtain.position.set(-2.05, 1.15, -1);
  bathroom.add(curtain);

  const showerHead = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.06, 16), chrome);
  showerHead.rotation.x = Math.PI / 2;
  showerHead.position.set(-2.8, 2.35, -1.45);
  bathroom.add(showerHead);

  const showerPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.5, 8), chrome);
  showerPipe.position.set(-2.8, 2.1, -1.45);
  bathroom.add(showerPipe);

  const showerDial = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.04, 12), chrome);
  showerDial.rotation.x = Math.PI / 2;
  showerDial.position.set(-2.8, 1.35, -1.68);
  bathroom.add(showerDial);

  const showerZone = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 1.4), new THREE.MeshBasicMaterial({ visible: false }));
  showerZone.position.set(-2.8, 0.2, -1);
  showerZone.userData = { type: "shower" };
  bathroom.add(showerZone);
  interactables.shower = showerZone;
  interactables.showerFxPos = new THREE.Vector3(-2.8, 0, -1);
  interactables.showerBathPos = new THREE.Vector3(-2.8, 0, -1);

  // ── Bathtub (center) ──
  const tubOuter = new THREE.Mesh(new RoundedBoxGeometry(2.6, 0.65, 1.5, 4, 0.08), white);
  tubOuter.position.set(0, 0.32, -0.5);
  tubOuter.castShadow = true;
  bathroom.add(tubOuter);

  const tubRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.05, 8, 24, Math.PI),
    white
  );
  tubRim.rotation.x = Math.PI / 2;
  tubRim.rotation.z = Math.PI;
  tubRim.position.set(0, 0.62, -0.2);
  bathroom.add(tubRim);

  const tubWater = new THREE.Mesh(
    new THREE.BoxGeometry(2.2, 0.12, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.7 })
  );
  tubWater.position.set(0, 0.55, -0.5);
  tubWater.name = "tubWater";
  bathroom.add(tubWater);
  interactables.tubWater = tubWater;

  const tubFaucet = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.3, 8), chrome);
  tubFaucet.position.set(0, 0.85, -1.15);
  bathroom.add(tubFaucet);

  const tubDuck = new THREE.Mesh(
    new THREE.SphereGeometry(0.1, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 })
  );
  tubDuck.position.set(0.5, 0.62, -0.4);
  bathroom.add(tubDuck);
  const duckBeak = new THREE.Mesh(
    new THREE.ConeGeometry(0.04, 0.08, 8),
    new THREE.MeshStandardMaterial({ color: 0xf97316 })
  );
  duckBeak.rotation.x = Math.PI / 2;
  duckBeak.position.set(0.5, 0.62, -0.32);
  bathroom.add(duckBeak);

  const loofah = new THREE.Mesh(
    new THREE.SphereGeometry(0.12, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xc4b5fd, roughness: 0.95 })
  );
  loofah.position.set(-1.1, 0.62, -0.5);
  bathroom.add(loofah);

  const tubZone = new THREE.Mesh(
    new RoundedBoxGeometry(2.4, 0.1, 1.3, 2, 0.02),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  tubZone.position.set(0, 0.4, -0.5);
  tubZone.userData = { type: "tub" };
  bathroom.add(tubZone);
  interactables.tub = tubZone;
  interactables.tubFxPos = new THREE.Vector3(0, 0, -0.5);
  interactables.tubBathPos = new THREE.Vector3(0, 0, -0.5);

  // Soap & shampoo by tub
  const soapBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.12, 0.35, 12),
    new THREE.MeshStandardMaterial({ color: 0xbfdbfe, roughness: 0.3 })
  );
  soapBottle.position.set(1.35, 0.55, -0.5);
  bathroom.add(soapBottle);

  const soapPump = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.12, 0.08), white);
  soapPump.position.set(1.35, 0.78, -0.5);
  bathroom.add(soapPump);

  const shampoo = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.08, 0.28, 10),
    new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.3 })
  );
  shampoo.position.set(1.35, 0.5, -0.15);
  bathroom.add(shampoo);

  // ── Toilet (right) ──
  const toiletBase = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.45, 0.85, 3, 0.06), white);
  toiletBase.position.set(2.8, 0.22, -1);
  bathroom.add(toiletBase);

  const toiletTank = new THREE.Mesh(new RoundedBoxGeometry(0.55, 0.55, 0.25, 2, 0.04), white);
  toiletTank.position.set(2.8, 0.65, -1.35);
  bathroom.add(toiletTank);

  const toiletSeat = new THREE.Mesh(
    new THREE.TorusGeometry(0.28, 0.07, 12, 24),
    new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.35 })
  );
  toiletSeat.rotation.x = Math.PI / 2;
  toiletSeat.position.set(2.8, 0.48, -0.85);
  bathroom.add(toiletSeat);

  const toiletPaperRoll = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.1, 0.14, 12),
    white
  );
  toiletPaperRoll.rotation.z = Math.PI / 2;
  toiletPaperRoll.position.set(3.45, 0.55, -0.85);
  bathroom.add(toiletPaperRoll);

  const tpHolder = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.35, 6), chrome);
  tpHolder.rotation.z = Math.PI / 2;
  tpHolder.position.set(3.45, 0.55, -0.85);
  bathroom.add(tpHolder);

  const wasteBin = new THREE.Mesh(
    new RoundedBoxGeometry(0.28, 0.35, 0.28, 2, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.5 })
  );
  wasteBin.position.set(3.35, 0.17, -1.35);
  bathroom.add(wasteBin);

  const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.55, 8), new THREE.MeshStandardMaterial({ color: 0xdc2626 }));
  plunger.position.set(3.5, 0.28, -1.6);
  bathroom.add(plunger);

  const commodeZone = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.1, 1), new THREE.MeshBasicMaterial({ visible: false }));
  commodeZone.position.set(2.8, 0.35, -1);
  commodeZone.userData = { type: "commode" };
  bathroom.add(commodeZone);
  interactables.commode = commodeZone;

  // Small stool with folded towel
  const stool = new THREE.Mesh(new RoundedBoxGeometry(0.45, 0.08, 0.45, 2, 0.02), wood);
  stool.position.set(1.8, 0.04, 0.6);
  bathroom.add(stool);
  const foldedTowel = new THREE.Mesh(
    new RoundedBoxGeometry(0.38, 0.06, 0.28, 2, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.9 })
  );
  foldedTowel.position.set(1.8, 0.12, 0.6);
  bathroom.add(foldedTowel);

  scene.add(bathroom);
  return bathroom;
}

export { addBathroom };
