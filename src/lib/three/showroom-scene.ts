import * as THREE from "three";
import type { DivisionKey } from "@/lib/constants";
import { createStage, prefersReducedMotion } from "./stage";
import { MODEL_BUILDERS, type Model } from "./models";

/** Turntable that shows one division model at a time. Drag to rotate. */
export function mountShowroom(container: HTMLElement) {
  const stage = createStage(container, 30);
  if (!stage) return null;
  const { scene, camera, canvas } = stage;
  const still = prefersReducedMotion();
  scene.environmentIntensity = 0.45;

  const table = new THREE.Group();
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(3.45, 3.6, 0.22, 72),
    new THREE.MeshStandardMaterial({ color: 0x172033, roughness: 0.75, metalness: 0.4 })
  );
  disc.position.y = -0.11;
  disc.receiveShadow = true;
  const rim = new THREE.Mesh(
    new THREE.TorusGeometry(3.46, 0.025, 8, 100),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b })
  );
  rim.rotation.x = Math.PI / 2;
  const grid = new THREE.PolarGridHelper(3.3, 12, 4, 64, 0x334155, 0x334155);
  grid.position.y = 0.006;
  table.add(disc, rim, grid);
  scene.add(table);

  const sun = new THREE.DirectionalLight(0xffffff, 1.7);
  sun.position.set(4, 8, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5 });
  const fill = new THREE.DirectionalLight(0x60a5fa, 0.8);
  fill.position.set(-6, 3, -4);
  scene.add(sun, fill);

  const cache = new Map<DivisionKey, Model>();
  let current: Model | undefined;
  let grow = 1;
  let angle = -0.6;
  let dragX: number | null = null;

  const down = (e: PointerEvent) => {
    dragX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (dragX === null) return;
    angle += (e.clientX - dragX) * 0.01;
    dragX = e.clientX;
  };
  const up = () => {
    dragX = null;
  };
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.style.touchAction = "pan-y";
  canvas.style.cursor = "grab";

  let distance = 12;
  stage.start(
    (time, delta) => {
      if (!still && dragX === null) angle += delta * 0.28;
      table.rotation.y = angle;
      grow = still ? 1 : Math.min(1, grow + delta * 2.2);
      if (current) {
        current.group.scale.setScalar(1 - Math.pow(1 - grow, 3) * 0.6);
        if (!still) current.animate?.(time);
      }
      camera.position.set(0, distance * 0.36, distance);
      camera.lookAt(0, 0.85, 0);
    },
    (aspect) => {
      distance = Math.max(11.2, 17 / aspect);
    }
  );

  return {
    show(division: DivisionKey) {
      if (current) table.remove(current.group);
      let model = cache.get(division);
      if (!model) {
        model = MODEL_BUILDERS[division]();
        cache.set(division, model);
      }
      current = model;
      grow = 0;
      table.add(model.group);
    },
    dispose() {
      cache.forEach((model) => table.add(model.group));
      stage.dispose();
    },
  };
}
