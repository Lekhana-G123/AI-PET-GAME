import * as THREE from "three";

const STAND_SCALE = 1.18;
const SLEEP_SCALE = 0.42;
const BATH_SCALE = 0.48;

export function createElephant() {
  const group = new THREE.Group();
  group.name = "elephant";

  const skin = new THREE.MeshStandardMaterial({
    color: 0xf9a8d4,
    roughness: 0.5,
    metalness: 0.01,
  });
  const skinDark = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.55 });
  const earInner = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.72 });
  const eyeWhite = new THREE.MeshStandardMaterial({ color: 0xfafafa, roughness: 0.35 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1520, roughness: 0.2 });
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xec4899, roughness: 0.48 });
  const tuskMat = new THREE.MeshStandardMaterial({ color: 0xfff5e6, roughness: 0.35 });
  const mouthMat = new THREE.MeshStandardMaterial({
    color: 0xbe4d7a,
    roughness: 0.55,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  });
  const mouthInner = new THREE.MeshStandardMaterial({ color: 0xdb2777, roughness: 0.6 });
  const browMat = new THREE.MeshStandardMaterial({ color: 0xc0266a, roughness: 0.7 });
  const tearMat = new THREE.MeshStandardMaterial({
    color: 0xf9a8d4,
    transparent: true,
    opacity: 0.88,
    roughness: 0.2,
  });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 24), skin);
  body.scale.set(1.05, 0.88, 1.1);
  body.position.set(0, 0.88, -0.05);
  body.castShadow = true;
  body.name = "body";
  group.add(body);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.48, 18, 18), skinDark);
  belly.scale.set(1, 0.7, 0.85);
  belly.position.set(0, 0.72, 0.12);
  group.add(belly);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.48, 22, 22), skin);
  head.scale.set(1.08, 1, 1.05);
  head.position.set(0, 1.42, 0.28);
  head.castShadow = true;
  head.name = "head";
  group.add(head);

  const trunk = new THREE.Group();
  trunk.name = "trunk";
  for (let i = 0; i < 5; i++) {
    const r = 0.11 - i * 0.012;
    const seg = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), i < 2 ? skinDark : skin);
    seg.position.set(0, -i * 0.14, i * 0.1);
    trunk.add(seg);
  }
  trunk.position.set(0, 1.22, 0.52);
  trunk.rotation.x = 0.55;
  group.add(trunk);

  const earGeo = new THREE.SphereGeometry(0.32, 16, 16);
  const earL = new THREE.Mesh(earGeo, skin);
  earL.scale.set(0.22, 1.15, 0.9);
  earL.position.set(-0.52, 1.48, -0.05);
  earL.rotation.set(0, 0.35, -0.25);
  earL.castShadow = true;
  group.add(earL);

  const earLInner = new THREE.Mesh(earGeo, earInner);
  earLInner.scale.set(0.14, 0.85, 0.55);
  earLInner.position.set(-0.5, 1.48, 0.02);
  earLInner.rotation.set(0, 0.35, -0.25);
  group.add(earLInner);

  const earR = earL.clone();
  earR.position.x = 0.52;
  earR.rotation.set(0, -0.35, 0.25);
  group.add(earR);

  const earRInner = earLInner.clone();
  earRInner.position.x = 0.5;
  earRInner.rotation.set(0, -0.35, 0.25);
  group.add(earRInner);

  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 10), cheekMat);
  cheekL.position.set(-0.22, 1.32, 0.72);
  cheekL.name = "cheekL";
  group.add(cheekL);
  const cheekR = cheekL.clone();
  cheekR.position.x = 0.22;
  cheekR.name = "cheekR";
  group.add(cheekR);

  const tuskL = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.18, 8), tuskMat);
  tuskL.position.set(-0.1, 1.18, 0.62);
  tuskL.rotation.x = Math.PI * 0.55;
  tuskL.rotation.z = 0.15;
  group.add(tuskL);
  const tuskR = tuskL.clone();
  tuskR.position.x = 0.1;
  tuskR.rotation.z = -0.15;
  group.add(tuskR);

  const legGeo = new THREE.CylinderGeometry(0.14, 0.17, 0.55, 12);
  const footGeo = new THREE.SphereGeometry(0.17, 12, 10);

  function makeLeg(x, z, name) {
    const leg = new THREE.Mesh(legGeo, skinDark);
    leg.position.set(x, 0.28, z);
    leg.castShadow = true;
    leg.name = name;
    const foot = new THREE.Mesh(footGeo, skinDark);
    foot.scale.set(1.1, 0.55, 1.2);
    foot.position.set(0, -0.3, 0.04);
    leg.add(foot);
    group.add(leg);
    return leg;
  }

  const legFL = makeLeg(-0.34, 0.2, "legFL");
  const legFR = makeLeg(0.34, 0.2, "legFR");
  const legBL = makeLeg(-0.34, -0.28, "legBL");
  const legBR = makeLeg(0.34, -0.28, "legBR");

  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.35, 8), skinDark);
  tail.position.set(0, 0.95, -0.62);
  tail.rotation.x = -0.7;
  group.add(tail);
  const tailTuft = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), skin);
  tailTuft.position.set(0, -0.2, 0);
  tail.add(tailTuft);

  function makeEye(x) {
    const eyeGroup = new THREE.Group();
    eyeGroup.position.set(x, 1.48, 0.74);
    const white = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 12), eyeWhite);
    white.scale.set(1, 1.15, 0.5);
    white.name = "eyeWhite";
    eyeGroup.add(white);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), eyeMat);
    pupil.position.set(0, 0, 0.04);
    pupil.name = "pupil";
    eyeGroup.add(pupil);
    const shine = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 6), eyeWhite);
    shine.position.set(0.025, 0.03, 0.06);
    shine.name = "shine";
    eyeGroup.add(shine);
    group.add(eyeGroup);
    return { group: eyeGroup, white, pupil, shine };
  }

  const eyeL = makeEye(-0.17);
  const eyeR = makeEye(0.17);

  const faceGroup = new THREE.Group();
  faceGroup.name = "face";
  group.add(faceGroup);

  function makeBrow(x) {
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.028, 0.02), browMat);
    brow.position.set(x, 1.6, 0.72);
    faceGroup.add(brow);
    return brow;
  }

  const browL = makeBrow(-0.17);
  const browR = makeBrow(0.17);

  const mouths = {};

  mouths.neutral = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.02, 0.02), mouthMat);
  mouths.neutral.position.set(0, 1.28, 0.76);

  mouths.smile = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.022, 8, 16, Math.PI), mouthMat);
  mouths.smile.rotation.x = Math.PI;
  mouths.smile.position.set(0, 1.24, 0.76);

  mouths.laugh = new THREE.Group();
  mouths.laugh.position.set(0, 0, 0.76);
  const laughOuter = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 14), mouthInner);
  laughOuter.scale.set(1.3, 0.75, 0.45);
  laughOuter.position.set(0, 1.22, 0);
  mouths.laugh.add(laughOuter);
  const laughTongue = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), new THREE.MeshStandardMaterial({ color: 0xf472b6 }));
  laughTongue.position.set(0, 1.17, 0.02);
  mouths.laugh.add(laughTongue);

  mouths.angry = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.024, 8, 16, Math.PI), mouthMat);
  mouths.angry.rotation.x = 0;
  mouths.angry.position.set(0, 1.3, 0.76);

  mouths.sad = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 8, 16, Math.PI), mouthMat);
  mouths.sad.rotation.x = 0;
  mouths.sad.position.set(0, 1.32, 0.76);

  mouths.stressed = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.024, 0.02), mouthMat);
  mouths.stressed.position.set(0, 1.29, 0.76);
  mouths.stressed.rotation.z = 0.2;

  Object.values(mouths).forEach((m) => {
    faceGroup.add(m);
    m.visible = false;
  });
  mouths.neutral.visible = true;

  const tearL = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), tearMat);
  tearL.scale.set(0.7, 1.2, 0.5);
  tearL.position.set(-0.14, 1.36, 0.73);
  tearL.visible = false;
  faceGroup.add(tearL);

  const tearR = tearL.clone();
  tearR.position.x = 0.14;
  tearR.visible = false;
  faceGroup.add(tearR);

  const sweatDrop = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), tearMat);
  sweatDrop.scale.set(0.6, 1, 0.5);
  sweatDrop.position.set(0.38, 1.58, 0.68);
  sweatDrop.visible = false;
  faceGroup.add(sweatDrop);

  const angerVein = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.12, 0.01), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
  angerVein.position.set(0.42, 1.62, 0.66);
  angerVein.rotation.z = -0.3;
  angerVein.visible = false;
  faceGroup.add(angerVein);

  const mouthMarker = new THREE.Object3D();
  mouthMarker.name = "mouth";
  mouthMarker.position.set(0, 1.05, 0.78);
  group.add(mouthMarker);

  const soapBubbles = new THREE.Group();
  soapBubbles.name = "soapBubbles";
  soapBubbles.visible = false;
  const bubbleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.55,
    roughness: 0.1,
  });
  for (let i = 0; i < 12; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.05 + Math.random() * 0.07, 10, 10), bubbleMat);
    b.position.set((Math.random() - 0.5) * 0.8, 0.6 + Math.random() * 1.1, (Math.random() - 0.5) * 0.5);
    soapBubbles.add(b);
  }
  group.add(soapBubbles);

  const frontLegs = { legFL, legFR };
  const allLegs = [legFL, legFR, legBL, legBR];
  const eyes = [eyeL, eyeR];

  let pose = "stand";
  let animTime = 0;
  let happyUntil = 0;
  let celebrateUntil = 0;
  let bathUntil = 0;
  let bathPreview = false;
  let currentExpression = "neutral";

  function resetLimbs() {
    allLegs.forEach((leg, i) => {
      leg.rotation.set(0, 0, 0);
      const x = i < 2 ? (i === 0 ? -0.34 : 0.34) : (i === 2 ? -0.34 : 0.34);
      const z = i < 2 ? 0.2 : -0.28;
      leg.position.set(x, 0.28, z);
    });
    trunk.rotation.x = 0.55;
    trunk.rotation.z = 0;
  }

  function setEyesOpen(open) {
    faceGroup.visible = open;
    eyes.forEach(({ white, pupil, shine }) => {
      white.visible = open;
      pupil.visible = open;
      shine.visible = open;
    });
  }

  function resolveExpression(mood) {
    if (pose === "sleep") return "sleepy";
    if (performance.now() < celebrateUntil) return "laugh";
    if (performance.now() < happyUntil) return "laugh";
    if (pose === "happy") return "happy";

    switch (mood) {
      case "happy":
      case "loving":
      case "playful":
      case "proud":
      case "teasing":
        return "happy";
      case "angry":
        return "angry";
      case "stressed":
        return "stressed";
      case "sad":
      case "jealous":
        return "cry";
      case "tired":
      case "sleepy":
        return "sleepy";
      default:
        return "neutral";
    }
  }

  function applyExpression(expr) {
    if (currentExpression === expr) return;
    currentExpression = expr;

    Object.values(mouths).forEach((m) => { m.visible = false; });
    tearL.visible = false;
    tearR.visible = false;
    sweatDrop.visible = false;
    angerVein.visible = false;
    cheekL.material.color.setHex(0xec4899);
    cheekR.material.color.setHex(0xec4899);

    browL.rotation.set(0, 0, 0);
    browR.rotation.set(0, 0, 0);
    browL.position.set(-0.17, 1.6, 0.72);
    browR.position.set(0.17, 1.6, 0.72);

    eyes.forEach(({ white, pupil, shine }) => {
      white.scale.set(1, 1.15, 0.5);
      pupil.scale.set(1, 1, 1);
      pupil.position.set(0, 0, 0.04);
      shine.visible = true;
    });

    switch (expr) {
      case "laugh":
        mouths.laugh.visible = true;
        browL.position.y = 1.64;
        browR.position.y = 1.64;
        eyes.forEach(({ white }) => { white.scale.y = 0.45; });
        break;

      case "happy":
        mouths.smile.visible = true;
        browL.position.y = 1.62;
        browR.position.y = 1.62;
        eyes.forEach(({ white }) => { white.scale.y = 0.75; });
        break;

      case "angry":
        mouths.angry.visible = true;
        browL.rotation.z = 0.55;
        browR.rotation.z = -0.55;
        browL.position.y = 1.57;
        browR.position.y = 1.57;
        angerVein.visible = true;
        cheekL.material.color.setHex(0xf87171);
        cheekR.material.color.setHex(0xf87171);
        eyes.forEach(({ pupil }) => { pupil.scale.set(1.15, 1.15, 1.15); });
        break;

      case "stressed":
        mouths.stressed.visible = true;
        browL.rotation.z = 0.25;
        browR.rotation.z = -0.25;
        browL.position.y = 1.63;
        browR.position.y = 1.63;
        sweatDrop.visible = true;
        eyes.forEach(({ white, pupil }) => {
          white.scale.set(1.08, 1.25, 0.5);
          pupil.scale.set(0.85, 0.85, 0.85);
        });
        break;

      case "cry":
        mouths.sad.visible = true;
        browL.rotation.z = -0.35;
        browR.rotation.z = 0.35;
        browL.position.y = 1.63;
        browR.position.y = 1.63;
        tearL.visible = true;
        tearR.visible = true;
        eyes.forEach(({ pupil }) => { pupil.position.y = -0.02; });
        break;

      case "sleepy":
        mouths.neutral.visible = true;
        eyes.forEach(({ white, shine }) => {
          white.scale.y = 0.3;
          shine.visible = false;
        });
        break;

      default:
        mouths.neutral.visible = true;
        break;
    }
  }

  function updateFace(mood) {
    if (pose === "sleep") {
      faceGroup.visible = false;
      return;
    }
    faceGroup.visible = true;
    applyExpression(resolveExpression(mood));
  }

  function animateFace(expr, delta) {
    if (expr === "cry") {
      const bob = Math.sin(animTime * 6) * 0.008;
      tearL.position.y = 1.36 + bob;
      tearR.position.y = 1.36 + bob;
      tearL.scale.y = 1.2 + Math.sin(animTime * 8) * 0.15;
      tearR.scale.y = tearL.scale.y;
    }
    if (expr === "laugh") {
      mouths.laugh.position.y = Math.abs(Math.sin(animTime * 12)) * 0.02;
    }
    if (expr === "angry") {
      browL.rotation.z = 0.55 + Math.sin(animTime * 10) * 0.04;
      browR.rotation.z = -0.55 - Math.sin(animTime * 10) * 0.04;
      angerVein.visible = Math.sin(animTime * 12) > 0;
    }
    if (expr === "stressed") {
      sweatDrop.position.y = 1.58 + Math.sin(animTime * 5) * 0.015;
    }
  }

  function setPose(next, sleepPos) {
    pose = next;
    bathUntil = 0;
    soapBubbles.visible = false;
    resetLimbs();

    if (next === "sleep") {
      group.scale.setScalar(SLEEP_SCALE);
      group.rotation.set(-Math.PI / 2, 0, 0.12);
      if (sleepPos) group.position.copy(sleepPos);
      else group.position.set(-2, 0.82, 0.1);
      setEyesOpen(false);
      currentExpression = "";
      return;
    }

    group.scale.setScalar(STAND_SCALE);
    setEyesOpen(true);
    group.rotation.set(0, 0, 0);
    if (next !== "bath") group.position.y = 0;
    currentExpression = "";
  }

  function applyBathPose(mode, position) {
    group.scale.setScalar(BATH_SCALE);
    setEyesOpen(true);
    soapBubbles.visible = true;
    applyExpression("happy");
    if (position) group.position.copy(position);

    if (mode === "tub") {
      group.rotation.set(-0.4, 0, 0);
      group.position.y = 0.5;
      allLegs.forEach((leg) => {
        leg.rotation.x = 0.75;
        leg.position.y = 0.12;
      });
    } else {
      group.rotation.set(0, 0, 0);
      group.position.y = 0;
      allLegs.forEach((leg) => { leg.rotation.x = 0.04; });
    }

    legFL.rotation.x = -0.5;
    legFR.rotation.x = -0.5;
    trunk.rotation.x = 0.2;
    trunk.rotation.z = Math.sin(animTime * 4) * 0.08;
  }

  function previewBath(mode, position) {
    if (pose === "bath" && !bathPreview) return;
    bathPreview = true;
    pose = "bath";
    resetLimbs();
    applyBathPose(mode, position);
  }

  function clearBathPreview() {
    if (!bathPreview) return;
    bathPreview = false;
    setPose("stand");
  }

  function enterBath(mode, position) {
    bathPreview = false;
    pose = "bath";
    bathUntil = performance.now() + 3200;
    resetLimbs();
    applyBathPose(mode, position);
  }

  function exitBath() {
    if (pose !== "bath" || bathPreview) return;
    bathUntil = 0;
    soapBubbles.visible = false;
    setPose("stand");
  }

  function isBathing() {
    return pose === "bath" && !bathPreview && performance.now() < bathUntil;
  }

  function isBathPreview() {
    return bathPreview;
  }

  function wakeUp() {
    setPose("stand");
  }

  function playHappy() {
    happyUntil = performance.now() + 2200;
    pose = "happy";
    currentExpression = "";
  }

  function playCelebrate() {
    celebrateUntil = performance.now() + 3600;
    happyUntil = 0;
    pose = "celebrate";
    currentExpression = "";
    resetLimbs();
  }

  function animateCelebrate(t) {
    const { legFL, legFR } = frontLegs;

    if (t < 1.6) {
      const clap = Math.abs(Math.sin(t * 10));
      legFL.rotation.x = -0.5 - clap * 0.5;
      legFR.rotation.x = -0.5 - clap * 0.5;
      legFL.position.y = 0.28 + clap * 0.12;
      legFR.position.y = 0.28 + clap * 0.12;
      trunk.rotation.x = 0.3 + clap * 0.2;
      group.position.y = clap * 0.05;
      return;
    }

    const danceT = t - 1.6;
    const stompL = Math.max(0, Math.sin(danceT * 9));
    const stompR = Math.max(0, Math.sin(danceT * 9 + Math.PI));
    legFL.rotation.x = -stompL * 0.4;
    legFR.rotation.x = -stompR * 0.4;
    legBL.rotation.x = stompL * 0.15;
    legBR.rotation.x = stompR * 0.15;
    trunk.rotation.z = Math.sin(danceT * 8) * 0.15;
    group.position.y = Math.abs(Math.sin(danceT * 8)) * 0.1;
    group.rotation.y = Math.sin(danceT * 6) * 0.1;
  }

  function animateBath(delta) {
    animTime += delta;
    trunk.rotation.z = Math.sin(animTime * 3) * 0.06;
    soapBubbles.children.forEach((b, i) => {
      b.position.y += Math.sin(animTime * 3 + i) * 0.002;
    });
    if (!bathPreview && performance.now() >= bathUntil) exitBath();
  }

  function animate(delta, mood) {
    animTime += delta;
    const celebrating = performance.now() < celebrateUntil;
    const expr = resolveExpression(mood);

    if (pose === "sleep") {
      group.position.y += Math.sin(animTime * 2) * 0.002;
      return;
    }

    updateFace(mood);
    animateFace(expr, delta);

    if (pose === "bath") {
      animateBath(delta);
      return;
    }

    if (celebrating) {
      const elapsed = (3600 - (celebrateUntil - performance.now())) / 1000;
      animateCelebrate(elapsed);
      if (performance.now() >= celebrateUntil) pose = "stand";
      return;
    }

    if (pose !== "dragging") resetLimbs();

    const isHappy = performance.now() < happyUntil || mood === "happy" || mood === "loving";

    if (isHappy && pose === "happy") {
      trunk.rotation.z = Math.sin(animTime * 6) * 0.12;
      group.position.y = Math.abs(Math.sin(animTime * 8)) * 0.08;
      group.rotation.y = Math.sin(animTime * 6) * 0.08;
      earL.rotation.z = -0.25 + Math.sin(animTime * 5) * 0.05;
      earR.rotation.z = 0.25 - Math.sin(animTime * 5) * 0.05;
      return;
    }

    if (pose === "dragging") {
      group.position.y = Math.sin(animTime * 10) * 0.012;
      trunk.rotation.x = 0.45 + Math.sin(animTime * 8) * 0.08;
      return;
    }

    if (expr === "angry") {
      group.rotation.y = Math.sin(animTime * 8) * 0.04;
      trunk.rotation.x = 0.65;
      return;
    }

    if (expr === "cry") {
      group.rotation.z = Math.sin(animTime * 3) * 0.02;
      trunk.rotation.x = 0.7;
      return;
    }

    if (expr === "stressed") {
      group.position.y = Math.sin(animTime * 12) * 0.01;
      return;
    }

    trunk.rotation.z = Math.sin(animTime * 1.5) * 0.03;
    earL.rotation.z = -0.25 + Math.sin(animTime * 2) * 0.02;
    earR.rotation.z = 0.25 - Math.sin(animTime * 2) * 0.02;
    group.position.y = Math.sin(animTime * 2) * 0.02;
  }

  function setDragging(active) {
    if (active && pose !== "bath") pose = "dragging";
    else if (pose === "dragging") pose = "stand";
  }

  function isCelebrating() {
    return performance.now() < celebrateUntil;
  }

  function getMouthWorldPosition() {
    const pos = new THREE.Vector3();
    mouthMarker.getWorldPosition(pos);
    return pos;
  }

  return {
    group,
    setPose,
    enterBath,
    exitBath,
    previewBath,
    clearBathPreview,
    isBathing,
    isBathPreview,
    wakeUp,
    setDragging,
    playHappy,
    playCelebrate,
    isCelebrating,
    animate,
    getMouthWorldPosition,
  };
}
