import * as THREE from "three";

let activeFx = null;

export function showWaterEffect(scene, position, type = "shower", duration = 3200) {
  if (activeFx) {
    scene.remove(activeFx);
    activeFx = null;
  }

  const group = new THREE.Group();
  group.position.copy(position);

  const dropMat = new THREE.MeshStandardMaterial({
    color: 0x60a5fa,
    transparent: true,
    opacity: 0.75,
    emissive: 0x93c5fd,
    emissiveIntensity: 0.15,
  });

  if (type === "shower") {
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.3), new THREE.MeshStandardMaterial({ color: 0x94a3b8 }));
    head.position.y = 2.4;
    group.add(head);

    for (let i = 0; i < 24; i++) {
      const drop = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.35 + Math.random() * 0.2, 0.04), dropMat);
      drop.position.set((Math.random() - 0.5) * 0.7, 2 + Math.random() * 0.5, (Math.random() - 0.5) * 0.4);
      drop.userData.speed = 0.04 + Math.random() * 0.03;
      drop.userData.baseY = drop.position.y;
      group.add(drop);
    }
  } else if (type === "tub") {
    const splash = new THREE.Mesh(
      new THREE.BoxGeometry(1.8, 0.2, 1),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.65 })
    );
    splash.position.y = 0.55;
    group.add(splash);

    for (let i = 0; i < 14; i++) {
      const drop = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 8), dropMat);
      drop.position.set((Math.random() - 0.5) * 1.4, 0.7 + Math.random() * 0.5, (Math.random() - 0.5) * 0.7);
      drop.userData.speed = 0.02 + Math.random() * 0.02;
      drop.userData.baseY = drop.position.y;
      group.add(drop);
    }
  }

  scene.add(group);
  activeFx = group;

  const start = performance.now();
  function tick() {
    const elapsed = performance.now() - start;
    if (elapsed > duration) {
      scene.remove(group);
      if (activeFx === group) activeFx = null;
      return;
    }

    group.children.forEach((child) => {
      if (!child.userData.speed) return;
      child.position.y -= child.userData.speed;
      if (child.position.y < 0.2) child.position.y = child.userData.baseY;
    });

    requestAnimationFrame(tick);
  }
  tick();
}
