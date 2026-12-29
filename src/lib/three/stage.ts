import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/**
 * Shared renderer setup. Returns null when WebGL is unavailable so callers can
 * keep their 2D fallback.
 */
export function createStage(container: HTMLElement, fov = 32) {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.domElement.style.cssText = "display:block;width:100%;height:100%";
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, 0.1, 200);

  // Studio reflections generated in code, no texture downloads
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = environment;
  pmrem.dispose();

  let onResize: (aspect: number) => void = () => {};
  let draw: (time: number, delta: number) => void = () => {};
  let frame = 0;
  let last = 0;
  let visible = true;

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    onResize(camera.aspect);
  };
  const resizer = new ResizeObserver(resize);
  const watcher = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!visible) return;
    draw(now / 1000, delta);
    renderer.render(scene, camera);
  };

  return {
    scene,
    camera,
    canvas: renderer.domElement,
    start(
      render: (time: number, delta: number) => void,
      resized?: (aspect: number) => void
    ) {
      draw = render;
      if (resized) onResize = resized;
      resize();
      resizer.observe(container);
      watcher.observe(container);
      last = performance.now();
      frame = requestAnimationFrame(tick);
    },
    dispose() {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          [object.material].flat().forEach((m) => m.dispose());
        }
      });
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
