import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const FOOD_CATALOG = [
  { id: "pizza", emoji: "🍕", label: "Pizza" },
  { id: "burger", emoji: "🍔", label: "Burger" },
  { id: "chocolate", emoji: "🍫", label: "Chocolate" },
  { id: "chicken", emoji: "🍗", label: "Chicken" },
  { id: "fries", emoji: "🍟", label: "Fries" },
  { id: "juice_orange", emoji: "🍊", label: "Orange Juice" },
  { id: "juice_grape", emoji: "🍇", label: "Grape Juice" },
  { id: "juice_mango", emoji: "🥭", label: "Mango Juice" },
];

function glossy(color, opts = {}) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: opts.roughness ?? 0.28,
    metalness: opts.metalness ?? 0.06,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0.1,
  });
}

export async function preloadFoodTextures() {}

export async function createFoodMesh(foodId) {
  const def = FOOD_CATALOG.find((f) => f.id === foodId);
  if (!def) return null;

  const group = new THREE.Group();
  group.userData = { type: "food", foodId: def.id, label: def.label };

  const plate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.42, 0.05, 28),
    glossy(0xfff5f5, { roughness: 0.18, metalness: 0.12 })
  );
  plate.position.y = 0.025;
  group.add(plate);

  if (foodId === "pizza") {
    const crust = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.4, 0.1, 24),
      glossy(0xc2410c)
    );
    crust.position.y = 0.1;
    group.add(crust);

    const slice = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.08, 0.48),
      glossy(0xfbbf24, { emissive: 0xf59e0b })
    );
    slice.position.set(0, 0.2, 0);
    slice.rotation.y = 0.3;
    group.add(slice);

    const sauce = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.04, 0.4),
      glossy(0xdc2626, { emissive: 0xb91c1c })
    );
    sauce.position.set(0, 0.24, 0);
    sauce.rotation.y = 0.3;
    group.add(sauce);

    [[-0.08, 0.05], [0.12, -0.08], [0.05, 0.12]].forEach(([x, z]) => {
      const pep = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, 0.04, 12),
        glossy(0xb91c1c)
      );
      pep.position.set(x, 0.28, z);
      pep.rotation.y = 0.3;
      group.add(pep);
    });
  } else if (foodId === "burger") {
    const bunB = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.38, 0.12, 20),
      glossy(0xd97706, { emissive: 0xb45309 })
    );
    bunB.position.y = 0.12;
    group.add(bunB);

    const lettuce = new THREE.Mesh(
      new THREE.TorusGeometry(0.3, 0.04, 8, 20),
      glossy(0x16a34a, { emissive: 0x15803d })
    );
    lettuce.rotation.x = Math.PI / 2;
    lettuce.position.y = 0.22;
    group.add(lettuce);

    const patty = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.09, 20),
      glossy(0x451a03)
    );
    patty.position.y = 0.28;
    group.add(patty);

    const cheese = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.03, 0.5),
      glossy(0xfacc15, { emissive: 0xeab308 })
    );
    cheese.position.y = 0.34;
    group.add(cheese);

    const bunT = new THREE.Mesh(
      new THREE.SphereGeometry(0.34, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      glossy(0xf59e0b, { emissive: 0xd97706 })
    );
    bunT.position.y = 0.38;
    group.add(bunT);

    [[-0.12, 0.38, 0.28], [0.1, 0.38, 0.3]].forEach(([x, y, z]) => {
      const seed = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), glossy(0xfef3c7));
      seed.position.set(x, y, z);
      group.add(seed);
    });
  } else if (foodId === "chocolate") {
    const wrap = new THREE.Mesh(
      new RoundedBoxGeometry(0.48, 0.22, 0.32, 3, 0.04),
      glossy(0x6b21a8, { emissive: 0x581c87, roughness: 0.15, metalness: 0.2 })
    );
    wrap.position.y = 0.18;
    group.add(wrap);

    const bar = new THREE.Mesh(
      new RoundedBoxGeometry(0.42, 0.14, 0.26, 2, 0.03),
      glossy(0x3f1f0f, { emissive: 0x291508 })
    );
    bar.position.set(0.08, 0.2, 0);
    group.add(bar);

    const shine = new THREE.Mesh(
      new THREE.PlaneGeometry(0.15, 0.08),
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.35,
        roughness: 0.1,
      })
    );
    shine.position.set(-0.05, 0.24, 0.17);
    shine.rotation.y = 0.2;
    group.add(shine);
  } else if (foodId === "chicken") {
    const leg = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.16, 0.45, 14),
      glossy(0xea580c, { emissive: 0xc2410c })
    );
    leg.position.set(0, 0.28, 0);
    leg.rotation.z = 0.35;
    group.add(leg);

    const drum = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 16, 16),
      glossy(0xf97316, { emissive: 0xea580c })
    );
    drum.position.set(0.12, 0.5, 0.05);
    group.add(drum);

    const bone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.05, 0.12, 8),
      glossy(0xfff7ed, { roughness: 0.5 })
    );
    bone.position.set(0.22, 0.58, 0.08);
    bone.rotation.z = 0.5;
    group.add(bone);
  } else if (foodId === "fries") {
    const box = new THREE.Mesh(
      new RoundedBoxGeometry(0.38, 0.42, 0.28, 2, 0.03),
      glossy(0x7c3aed, { emissive: 0x5b21b6 })
    );
    box.position.y = 0.28;
    group.add(box);

    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(0.39, 0.08, 0.29),
      glossy(0xffffff, { roughness: 0.4 })
    );
    stripe.position.y = 0.32;
    group.add(stripe);

    for (let i = 0; i < 9; i++) {
      const fry = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.38 + Math.random() * 0.08, 0.05),
        glossy(0xf59e0b, { emissive: 0xd97706 })
      );
      fry.position.set(-0.12 + (i % 3) * 0.12, 0.52 + Math.random() * 0.04, -0.06 + Math.floor(i / 3) * 0.1);
      fry.rotation.z = (Math.random() - 0.5) * 0.25;
      fry.rotation.x = (Math.random() - 0.5) * 0.2;
      group.add(fry);
    }
  } else if (foodId.startsWith("juice_")) {
    const colors = {
      juice_orange: { cup: 0xff6b00, liquid: 0xff4500, emissive: 0xea580c },
      juice_grape: { cup: 0x7c3aed, liquid: 0x5b21b6, emissive: 0x4c1d95 },
      juice_mango: { cup: 0xfbbf24, liquid: 0xf59e0b, emissive: 0xd97706 },
    };
    const c = colors[foodId] || colors.juice_orange;

    const cup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.15, 0.44, 20),
      glossy(0xffffff, { roughness: 0.15 })
    );
    cup.position.y = 0.28;
    group.add(cup);

    const band = new THREE.Mesh(
      new THREE.CylinderGeometry(0.205, 0.205, 0.12, 20, 1, true, 0, Math.PI),
      glossy(c.cup, { emissive: c.emissive })
    );
    band.position.y = 0.3;
    band.rotation.y = Math.PI / 2;
    group.add(band);

    const liquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.3, 18),
      glossy(c.liquid, { emissive: c.emissive, roughness: 0.12 })
    );
    liquid.position.y = 0.32;
    group.add(liquid);

    const straw = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.35, 8),
      glossy(0xef4444, { emissive: 0xdc2626 })
    );
    straw.position.set(0.08, 0.48, 0);
    straw.rotation.z = 0.15;
    group.add(straw);
  }

  group.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return group;
}
