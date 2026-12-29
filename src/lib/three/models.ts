import * as THREE from "three";
import type { DivisionKey } from "@/lib/constants";

export interface Model {
  group: THREE.Group;
  animate?: (time: number) => void;
}

const paint = (color: number, roughness = 0.45, metalness = 0.35) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

function palette() {
  return {
    amber: paint(0xf59e0b),
    white: paint(0xe8edf3, 0.3, 0.4),
    steel: paint(0x64748b, 0.4, 0.7),
    dark: paint(0x1f2937, 0.7, 0.3),
    rubber: paint(0x0b0f17, 0.9, 0),
    glass: paint(0x0ea5e9, 0.08, 0.9),
    stone: paint(0x7c828c, 0.95, 0),
    concrete: paint(0x969ba3, 0.9, 0),
    red: paint(0xdc2626),
  };
}

function add(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0
) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);

/** Side silhouette extruded across the vehicle's width, centred on z. */
function profile(points: [number, number][], width: number, bevel = 0.04) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
  const depth = width - bevel * 2;
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2,
  });
  geometry.translate(0, 0, -depth / 2);
  return geometry;
}

function wheels(
  parent: THREE.Object3D,
  m: ReturnType<typeof palette>,
  xs: number[],
  radius: number,
  track: number
) {
  const tyre = new THREE.CylinderGeometry(radius, radius, 0.32, 28).rotateX(Math.PI / 2);
  const hub = new THREE.CylinderGeometry(radius * 0.48, radius * 0.48, 0.34, 16).rotateX(Math.PI / 2);
  xs.forEach((x) =>
    [-track, track].forEach((z) => {
      add(parent, tyre, m.rubber, x, radius, z);
      add(parent, hub, m.steel, x, radius, z);
    })
  );
}

/** Heap of crushed stone. Deterministic so it looks the same every visit. */
function gravel(
  parent: THREE.Object3D,
  material: THREE.Material,
  x: number, y: number, z: number,
  rx: number, height: number, rz: number,
  count: number,
  size: number
) {
  const mesh = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(size), material, count);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < count; i++) {
    const r = Math.sqrt((i + 0.5) / count);
    const a = i * 2.39996;
    dummy.position.set(x + Math.cos(a) * r * rx, y + (1 - r) * height, z + Math.sin(a) * r * rz);
    dummy.rotation.set(i, i * 1.7, i * 0.6);
    dummy.scale.setScalar(0.75 + ((i * 7) % 10) / 20);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
  }
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
}

function tipper(): Model {
  const g = new THREE.Group();
  const m = palette();
  add(g, box(4.3, 0.22, 0.9), m.dark, 0, 0.72, 0);
  add(g, profile([[0.95, 0.82], [2.2, 0.82], [2.22, 1.5], [2.02, 2.2], [0.95, 2.2]], 1.6, 0.08), m.amber);
  add(g, profile([[1.55, 1.52], [2.14, 1.52], [1.97, 2.04], [1.55, 2.04]], 1.68, 0.01), m.glass);
  add(g, box(0.08, 0.5, 1.38), m.glass, 2.13, 1.82, 0).rotation.z = 0.28;
  add(g, box(0.24, 0.28, 1.7), m.dark, 2.24, 0.78, 0);
  [-0.55, 0.55].forEach((z) => add(g, box(0.06, 0.12, 0.26), m.white, 2.32, 1.02, z));

  // Tipping body, hinged at the rear
  const bed = new THREE.Group();
  bed.position.set(-2.1, 0.92, 0);
  add(bed, box(2.85, 0.1, 1.66), m.steel, 1.45, 0, 0);
  [-0.8, 0.8].forEach((z) => add(bed, box(2.85, 0.75, 0.09), m.amber, 1.45, 0.4, z));
  add(bed, box(0.09, 0.95, 1.66), m.amber, 2.86, 0.5, 0);
  add(bed, box(0.09, 0.7, 1.66), m.amber, 0.05, 0.38, 0);
  for (let x = 0.35; x < 2.8; x += 0.55) {
    [-0.86, 0.86].forEach((z) => add(bed, box(0.08, 0.75, 0.05), m.dark, x, 0.4, z));
  }
  gravel(bed, m.stone, 1.45, 0.45, 0, 1.28, 0.55, 0.66, 170, 0.13);
  g.add(bed);

  wheels(g, m, [-1.55, -0.65, 1.65], 0.46, 0.76);
  return {
    group: g,
    animate: (t) => {
      bed.rotation.z = Math.max(0, Math.sin(t * 0.7)) * 0.2;
    },
  };
}

function excavator(): Model {
  const g = new THREE.Group();
  const m = palette();
  const trackShape: [number, number][] = [[-1.5, 0.08], [1.5, 0.08], [1.75, 0.3], [1.5, 0.56], [-1.5, 0.56], [-1.75, 0.3]];
  [-0.72, 0.72].forEach((z) => {
    add(g, profile(trackShape, 0.42, 0.06), m.rubber, 0, 0, z);
    [-1.3, -0.45, 0.45, 1.3].forEach((x) =>
      add(g, new THREE.CylinderGeometry(0.2, 0.2, 0.5, 18).rotateX(Math.PI / 2), m.steel, x, 0.32, z)
    );
  });
  add(g, box(1.4, 0.2, 1.1), m.dark, 0, 0.62, 0);
  add(g, profile([[-1.45, 0.72], [0.85, 0.72], [0.85, 1.18], [-0.45, 1.18], [-0.7, 1.45], [-1.45, 1.45]], 1.65, 0.08), m.amber);
  add(g, box(0.25, 0.68, 1.67), m.dark, -1.45, 1.08, 0);
  add(g, box(0.9, 0.95, 0.65), m.glass, 0.3, 1.65, 0.45);
  add(g, box(1, 0.1, 0.75), m.amber, 0.3, 2.17, 0.45);

  const boom = new THREE.Group();
  boom.position.set(0.55, 1.15, -0.2);
  add(boom, profile([[-0.1, -0.15], [0.3, -0.18], [1.3, 1.05], [2.3, 1.2], [2.3, 1.45], [1.15, 1.4]], 0.34), m.amber);
  const stick = new THREE.Group();
  stick.position.set(2.25, 1.32, 0);
  add(stick, profile([[-0.15, 0.15], [0.15, 0.2], [0.55, -1.45], [0.36, -1.5]], 0.26), m.amber);
  const bucket = new THREE.Group();
  bucket.position.set(0.45, -1.45, 0);
  add(bucket, profile([[-0.05, 0.1], [0.42, -0.02], [0.3, -0.5], [-0.12, -0.56], [-0.42, -0.3], [-0.12, -0.3]], 0.62), m.steel);
  stick.add(bucket);
  boom.add(stick);
  g.add(boom);

  gravel(g, m.stone, 2.9, 0.08, 0.1, 0.75, 0.5, 0.75, 110, 0.13);
  return {
    group: g,
    animate: (t) => {
      boom.rotation.z = -0.08 + Math.sin(t * 0.8) * 0.12;
      stick.rotation.z = Math.sin(t * 0.8 + 0.9) * 0.18;
      bucket.rotation.z = Math.sin(t * 0.8 + 1.8) * 0.3;
    },
  };
}

function crusher(): Model {
  const g = new THREE.Group();
  const m = palette();
  [-0.55, 0.55].forEach((x) =>
    [-0.5, 0.5].forEach((z) => add(g, box(0.14, 1.1, 0.14), m.dark, x - 0.4, 0.55, z))
  );
  add(g, box(1.4, 0.9, 1.25), m.amber, -0.4, 1.45, 0);
  add(g, new THREE.CylinderGeometry(0.95, 0.45, 0.8, 4).rotateY(Math.PI / 4), m.steel, -0.4, 2.3, 0);
  const wheel = add(g, new THREE.TorusGeometry(0.34, 0.09, 10, 28), m.dark, -0.4, 1.45, 0.72);
  add(wheel, box(0.66, 0.07, 0.05), m.white);
  add(wheel, box(0.07, 0.66, 0.05), m.white);

  const belt = (x1: number, y1: number, x2: number, y2: number) => {
    const length = Math.hypot(x2 - x1, y2 - y1);
    const arm = add(g, box(length, 0.12, 0.55), m.rubber, (x1 + x2) / 2, (y1 + y2) / 2, 0);
    arm.rotation.z = Math.atan2(y2 - y1, x2 - x1);
    [-0.3, 0.3].forEach((z) => add(arm, box(length, 0.16, 0.06), m.amber, 0, 0.02, z));
    add(g, box(0.1, (y1 + y2) / 2, 0.1), m.dark, (x1 + x2) / 2, (y1 + y2) / 4, 0);
  };
  belt(0.1, 1.15, 2.1, 1.85);
  belt(-2.5, 0.45, -0.9, 2.55);

  gravel(g, m.stone, 2.35, 0.1, 0, 0.95, 1.05, 0.95, 260, 0.12);
  gravel(g, m.concrete, -2.55, 0.08, 0.2, 0.65, 0.4, 0.65, 90, 0.15);

  // Stones riding the output belt
  const riders = Array.from({ length: 7 }, () =>
    add(g, new THREE.DodecahedronGeometry(0.11), m.stone)
  );
  const animate = (t: number) => {
    riders.forEach((stone, i) => {
      const p = (t * 0.22 + i / riders.length) % 1;
      stone.position.set(0.15 + p * 1.95, 1.28 + p * 0.7, 0);
      stone.rotation.z = p * 8;
    });
    wheel.rotation.z = -t * 3;
  };
  animate(0);
  return { group: g, animate };
}

function blocks(): Model {
  const g = new THREE.Group();
  const m = palette();
  const wood = paint(0x92602f, 0.85, 0);
  for (let x = -1.4; x <= 1.4; x += 0.4) add(g, box(0.3, 0.08, 1.9), wood, x, 0.28, 0);
  [-0.8, 0, 0.8].forEach((z) => add(g, box(3.1, 0.2, 0.18), wood, 0, 0.12, z));

  const unit = box(0.92, 0.42, 0.42);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      for (let line = 0; line < 4; line++) {
        if (row === 3 && (col === 2 || line > 1)) continue;
        add(g, unit, m.concrete, (col - 1) * 0.96, 0.54 + row * 0.44, (line - 1.5) * 0.45);
      }
    }
  }
  // Loose blocks showing the 4", 6" and 8" thicknesses
  [0.22, 0.32, 0.42].forEach((d, i) => {
    add(g, box(0.92, 0.42, d), m.concrete, -1 + i * 1.05, 0.21, 1.6).rotation.y = (i - 1) * 0.15;
  });
  return { group: g };
}

function bus(): Model {
  const g = new THREE.Group();
  const m = palette();
  add(g, profile([[-2.6, 0.55], [2.5, 0.55], [2.68, 0.85], [2.62, 1.7], [2.3, 2.3], [-2.55, 2.3], [-2.66, 2.1]], 1.55, 0.12), m.white);
  [-0.79, 0.79].forEach((z) => {
    for (let x = -2.05; x <= 1.5; x += 0.7) add(g, box(0.62, 0.55, 0.04), m.glass, x, 1.75, z);
    add(g, box(0.45, 1.2, 0.04), m.glass, 2.12, 1.38, z);
    add(g, box(5, 0.16, 0.04), m.amber, -0.02, 1.2, z);
    add(g, box(5, 0.08, 0.04), m.glass, -0.02, 1, z);
  });
  add(g, box(0.06, 0.8, 1.35), m.glass, 2.57, 1.83, 0).rotation.z = 0.47;
  add(g, box(3, 0.14, 1.1), m.steel, -0.4, 2.47, 0);
  [-0.55, 0.55].forEach((z) => {
    add(g, box(0.08, 0.14, 0.28), m.amber, 2.74, 0.82, z);
    add(g, box(0.08, 0.2, 0.2), m.red, -2.74, 0.85, z);
  });
  wheels(g, m, [-1.7, -0.95, 1.6], 0.43, 0.74);
  return { group: g };
}

export const MODEL_BUILDERS: Record<DivisionKey, () => Model> = {
  TRANSPORT: tipper,
  EXCAVATOR: excavator,
  CRUSHER: crusher,
  BLOCKS: blocks,
  BUS: bus,
};
