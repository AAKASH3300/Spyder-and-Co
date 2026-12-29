import * as THREE from "three";
import { createStage, prefersReducedMotion } from "./stage";

type Point = [number, number];

const P_HOLE: Point[] = [[0.27, 0.8], [0.72, 0.8], [0.72, 1.14], [0.27, 1.14]];

// Custom block letterforms on a 1 x 1.4 grid: [outline, ...holes]
const GLYPHS: Point[][][] = [
  [[[0, 0], [0.84, 0], [1, 0.16], [1, 0.67], [0.84, 0.83], [0.27, 0.83], [0.27, 1.13], [1, 1.13], [1, 1.4], [0.16, 1.4], [0, 1.24], [0, 0.73], [0.16, 0.57], [0.73, 0.57], [0.73, 0.27], [0, 0.27]]],
  [[[0, 0], [0.27, 0], [0.27, 0.54], [0.82, 0.54], [1, 0.72], [1, 1.22], [0.82, 1.4], [0, 1.4]], P_HOLE],
  [[[0.36, 0], [0.64, 0], [0.64, 0.58], [1.04, 1.4], [0.73, 1.4], [0.5, 0.9], [0.27, 1.4], [-0.04, 1.4], [0.36, 0.58]]],
  [[[0, 0], [0.7, 0], [1, 0.3], [1, 1.1], [0.7, 1.4], [0, 1.4]], [[0.27, 0.27], [0.6, 0.27], [0.73, 0.4], [0.73, 1], [0.6, 1.13], [0.27, 1.13]]],
  [[[0, 0], [0.95, 0], [0.95, 0.27], [0.27, 0.27], [0.27, 0.57], [0.82, 0.57], [0.82, 0.83], [0.27, 0.83], [0.27, 1.13], [0.95, 1.13], [0.95, 1.4], [0, 1.4]]],
  [[[0, 0], [0.27, 0], [0.27, 0.54], [0.45, 0.54], [0.7, 0], [1.01, 0], [0.73, 0.57], [0.83, 0.57], [1, 0.74], [1, 1.22], [0.82, 1.4], [0, 1.4]], P_HOLE],
];

const SPACING = 1.3;
const WORD_WIDTH = SPACING * (GLYPHS.length - 1) + 1;

const trace = <T extends THREE.Path>(path: T, points: Point[]) => {
  points.forEach(([x, y], i) => (i ? path.lineTo(x, y) : path.moveTo(x, y)));
  path.closePath();
  return path;
};

const ease = (t: number) => t * t * (3 - 2 * t);
const clamp = (t: number) => Math.min(Math.max(t, 0), 1);

/** Story beats in seconds. */
const BEATS = { metal: 2.2, title: 2.9, exit: 4.3, end: 5 };

const PHOTOS = [
  "tata-prima-tipper",
  "volvo-ec210-excavator",
  "bharatbenz-tipper",
  "hitachi-210-excavator",
  "hyundai-210-excavator",
  "jcb-js-140-excavator",
  "ashok-leyland-captain-tipper",
].map((name) => `/images/reel/${name}.jpg`);

const TINTS = ["#f59e0b", "#dc2626", "#e2e8f0", "#0ea5e9", "#ea580c"];
const WORDS = ["EARTHMOVING", "HAULAGE", "CRUSHER", "BLOCKS", "SPYDERZLINK"];
const REEL_W = 1600;
const REEL_H = 300;
const COLUMNS = 8;
const TILE = 150;

/** Returns a list that fills as photos arrive; waits briefly for the first ones. */
async function loadPhotos() {
  const images: HTMLImageElement[] = [];
  const all = Promise.all(
    PHOTOS.map(
      (src) =>
        new Promise<void>((resolve) => {
          const image = new Image();
          image.onload = () => {
            images.push(image);
            resolve();
          };
          image.onerror = () => resolve();
          image.src = src;
        })
    )
  );
  await Promise.race([all, new Promise((resolve) => setTimeout(resolve, 1200))]);
  return images;
}

/** Columns of fleet photos and business names that scroll behind the letters. */
function createReel(images: HTMLImageElement[]) {
  const canvas = document.createElement("canvas");
  canvas.width = REEL_W;
  canvas.height = REEL_H;
  const ctx = canvas.getContext("2d")!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const width = REEL_W / COLUMNS;

  const draw = (travel: number) => {
    ctx.fillStyle = "#0b1120";
    ctx.fillRect(0, 0, REEL_W, REEL_H);
    for (let column = 0; column < COLUMNS; column++) {
      const direction = column % 2 ? -1 : 1;
      const offset = travel * direction * (700 + (column % 3) * 220);
      const first = Math.floor(offset / TILE);
      for (let row = first - 1; row < first + 4; row++) {
        const y = row * TILE - offset;
        const pick = Math.abs(row * 3 + column * 5);
        const tint = TINTS[pick % TINTS.length];
        const image = images[pick % Math.max(images.length, 1)];
        if (pick % 6 === 0 || !image) {
          ctx.fillStyle = tint;
          ctx.fillRect(column * width, y, width, TILE);
          ctx.fillStyle = "#0b1120";
          ctx.font = "800 30px sans-serif";
          ctx.textAlign = "center";
          ctx.fillText(WORDS[pick % WORDS.length], (column + 0.5) * width, y + TILE / 2, width - 16);
        } else {
          ctx.drawImage(image, column * width, y, width, TILE);
          ctx.globalCompositeOperation = "multiply";
          ctx.globalAlpha = 0.55;
          ctx.fillStyle = tint;
          ctx.fillRect(column * width, y, width, TILE);
          ctx.globalCompositeOperation = "source-over";
          ctx.globalAlpha = 1;
        }
      }
    }
    texture.needsUpdate = true;
  };

  return { texture, draw };
}

export async function mountIntro(
  container: HTMLElement,
  { onTitle, onExit, onDone }: { onTitle: () => void; onExit: () => void; onDone: () => void },
  cancelled: () => boolean
) {
  const photos = await loadPhotos();
  if (cancelled()) return null;
  const stage = createStage(container, 30);
  if (!stage) return null;
  const { scene, camera } = stage;
  const still = prefersReducedMotion();
  const reel = createReel(photos);

  const silver = new THREE.Color(0xdfe6ee);
  const face = new THREE.MeshStandardMaterial({
    color: 0x000000, metalness: 1, roughness: 0.22,
    emissive: 0xffffff, emissiveMap: reel.texture,
  });
  const copper = new THREE.MeshStandardMaterial({
    color: 0xd97706, metalness: 0.95, roughness: 0.3,
  });

  const word = new THREE.Group();
  GLYPHS.forEach(([outline, ...holes], index) => {
    const shape = trace(new THREE.Shape(), outline);
    shape.holes.push(...holes.map((hole) => trace(new THREE.Path(), hole)));
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: 0.7, bevelThickness: 0.06, bevelSize: 0.035, bevelSegments: 4,
    });
    // Spread one picture across the whole word instead of repeating per letter
    const uv = geometry.getAttribute("uv");
    const { start, count } = geometry.groups[0];
    for (let i = start; i < start + count; i++) {
      uv.setXY(i, (uv.getX(i) + index * SPACING) / WORD_WIDTH, uv.getY(i) / 1.4);
    }
    geometry.translate(-0.5, -0.7, -0.35);
    const mesh = new THREE.Mesh(geometry, [face, copper]);
    mesh.position.x = index * SPACING - (WORD_WIDTH - 1) / 2;
    word.add(mesh);
  });
  scene.add(word);

  const key = new THREE.DirectionalLight(0xffffff, 1.5);
  key.position.set(3, 6, 5);
  const sweep = new THREE.PointLight(0xffb347, 30, 9, 1.6);
  scene.add(key, sweep);

  let distance = 16;
  let born = -1;
  let titled = false;
  let exited = false;
  let done = false;

  stage.start(
    (time) => {
      if (born < 0) born = time;
      const age = still ? BEATS.title : time - born;
      const metal = ease(clamp((age - BEATS.metal) / 0.7));
      const pull = ease(clamp(age / BEATS.title));
      const out = clamp((age - BEATS.exit) / (BEATS.end - BEATS.exit));

      if (metal < 1) reel.draw(age < BEATS.metal ? age : BEATS.metal);
      face.emissiveIntensity = 1 - metal;
      face.color.setRGB(0, 0, 0).lerp(silver, metal);

      // Start inside the letters, glide across, pull back to reveal the name
      const x = (1 - pull) * -3.2;
      const z = distance * (0.28 + 0.72 * pull) * (1 - out * out * 0.93);
      camera.position.set(x, (1 - pull) * -0.3, z);
      camera.lookAt(x * 0.7, 0, 0);
      word.rotation.y = (1 - pull) * 0.55 + Math.sin(age * 0.9) * 0.05;
      sweep.position.set(-6 + clamp((age - BEATS.metal) / 1.8) * 12, 0.5, 1.6);

      if (!titled && age >= BEATS.title) {
        titled = true;
        onTitle();
      }
      if (still) return;
      if (!exited && age >= BEATS.exit) {
        exited = true;
        onExit();
      }
      if (!done && age >= BEATS.end) {
        done = true;
        onDone();
      }
    },
    (aspect) => {
      // Keep the whole word in frame on narrow phones
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      distance = Math.max((WORD_WIDTH * 1.2) / (2 * half * aspect), 11);
    }
  );

  return {
    dispose: () => {
      reel.texture.dispose();
      stage.dispose();
    },
  };
}
