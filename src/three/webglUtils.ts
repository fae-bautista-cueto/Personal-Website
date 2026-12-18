import * as THREE from 'three';

let cachedSoftwareGl: boolean | null = null;
let cachedWebGlAvailable: boolean | null = null;

export function checkWebGlSupport(): { available: boolean; isSoftwareGl: boolean } {
  if (cachedWebGlAvailable !== null && cachedSoftwareGl !== null) {
    return { available: cachedWebGlAvailable, isSoftwareGl: cachedSoftwareGl };
  }

  if (typeof document === 'undefined') {
    return { available: false, isSoftwareGl: true };
  }

  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
      (canvas.getContext('webgl') as WebGLRenderingContext | null);

    if (!gl) {
      cachedWebGlAvailable = false;
      cachedSoftwareGl = true;
      return { available: false, isSoftwareGl: true };
    }

    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();

    cachedWebGlAvailable = true;
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    return { available: true, isSoftwareGl: cachedSoftwareGl };
  } catch {
    cachedWebGlAvailable = false;
    cachedSoftwareGl = true;
    return { available: false, isSoftwareGl: true };
  }
}

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Generates a warm contemporary museum studio PMREM environment map
 * with skylight softboxes, limestone bounce walls, and terracotta warmth.
 */
export function createGalleryEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xefe7da);

  const wallMat = new THREE.MeshBasicMaterial({ color: 0xe6dccb, side: THREE.BackSide });
  const roomBox = new THREE.Mesh(new THREE.BoxGeometry(20, 14, 20), wallMat);
  roomBox.position.y = 3;
  envScene.add(roomBox);

  // Overhead warm museum skylight panel
  const skyPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(9, 7),
    new THREE.MeshBasicMaterial({ color: 0xfff8ed }),
  );
  skyPanel.position.set(0, 9.6, 0);
  skyPanel.rotation.x = Math.PI / 2;
  envScene.add(skyPanel);

  // Left cool-daylight gallery clerestory window
  const leftSoftbox = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 5),
    new THREE.MeshBasicMaterial({ color: 0xf4f6fa }),
  );
  leftSoftbox.position.set(-9.5, 4.2, 2.2);
  leftSoftbox.rotation.y = Math.PI / 2;
  envScene.add(leftSoftbox);

  // Right warm golden bounce panel for metallic brass highlights
  const rightWarmBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(6.5, 4.5),
    new THREE.MeshBasicMaterial({ color: 0xffdfbf }),
  );
  rightWarmBounce.position.set(9.5, 3.8, 3.5);
  rightWarmBounce.rotation.y = -Math.PI / 2;
  envScene.add(rightWarmBounce);

  // Subtle terracotta floor bounce card
  const terracottaBounce = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshBasicMaterial({ color: 0xc9967a }),
  );
  terracottaBounce.position.set(0, -3.6, 0);
  terracottaBounce.rotation.x = -Math.PI / 2;
  envScene.add(terracottaBounce);

  // Dark bronze accent strip behind viewer for crisp metallic contrast
  const contrastBar = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 2.6),
    new THREE.MeshBasicMaterial({ color: 0x3b3832 }),
  );
  contrastBar.position.set(0, 2.5, -9.5);
  envScene.add(contrastBar);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const target = pmremGenerator.fromScene(envScene, 0.035);
  pmremGenerator.dispose();
  disposeObject3D(envScene);

  return target;
}

export function createTravertineTextures(maxAnisotropy: number): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = 512;
  colorCanvas.height = 512;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = 512;
  roughCanvas.height = 512;
  const rCtx = roughCanvas.getContext('2d')!;

  ctx.fillStyle = '#E6DCCB';
  ctx.fillRect(0, 0, 512, 512);

  rCtx.fillStyle = '#D4D4D4';
  rCtx.fillRect(0, 0, 512, 512);

  // Sedimentary limestone strata
  for (let y = 0; y < 512; y += 2) {
    const wave = Math.sin(y * 0.04) * 0.5 + 0.5;
    const alpha = 0.03 + wave * 0.045;
    ctx.fillStyle =
      y % 4 === 0 ? `rgba(176, 158, 134, ${alpha})` : `rgba(255, 252, 246, ${alpha})`;
    ctx.fillRect(0, y, 512, 2);

    const rVal = Math.round(195 + wave * 42);
    rCtx.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
    rCtx.fillRect(0, y, 512, 2);
  }

  // Natural travertine pores and mineral flecking
  let seed = 2027;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 1800; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const w = 1.5 + rand() * 16;
    const h = 0.7 + rand() * 1.9;
    const dark = rand() > 0.45;
    ctx.fillStyle = dark ? 'rgba(132, 118, 99, 0.12)' : 'rgba(255, 251, 244, 0.16)';
    ctx.fillRect(x, y, w, h);

    rCtx.fillStyle = dark ? 'rgba(245, 245, 245, 0.28)' : 'rgba(165, 165, 165, 0.22)';
    rCtx.fillRect(x, y, w, h);
  }

  const aniso = Math.min(maxAnisotropy, 8);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(1.5, 1.5);
  map.anisotropy = aniso;
  map.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(1.5, 1.5);
  roughnessMap.anisotropy = aniso;
  roughnessMap.needsUpdate = true;

  return { map, roughnessMap };
}

/**
 * Soft radial contact shadow seated beneath sculptures atop a plinth.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 122);
  grad.addColorStop(0, 'rgba(41, 40, 36, 0.46)');
  grad.addColorStop(0.45, 'rgba(41, 40, 36, 0.22)');
  grad.addColorStop(0.78, 'rgba(41, 40, 36, 0.06)');
  grad.addColorStop(1, 'rgba(41, 40, 36, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Crisp two-stage architectural floor grounding shadow under square/rectangular plinths.
 */
export function createPlinthFloorShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 512);

  // Broad warm ambient floor falloff
  const ambient = ctx.createRadialGradient(256, 256, 70, 256, 256, 244);
  ambient.addColorStop(0, 'rgba(41, 40, 36, 0.26)');
  ambient.addColorStop(0.58, 'rgba(41, 40, 36, 0.11)');
  ambient.addColorStop(0.85, 'rgba(41, 40, 36, 0.025)');
  ambient.addColorStop(1, 'rgba(41, 40, 36, 0)');
  ctx.fillStyle = ambient;
  ctx.fillRect(0, 0, 512, 512);

  // Crisp ambient-occlusion contact rim directly beneath plinth footprint
  ctx.save();
  ctx.filter = 'blur(12px)';
  ctx.fillStyle = 'rgba(30, 28, 24, 0.46)';
  ctx.fillRect(142, 142, 228, 228);
  ctx.restore();

  ctx.save();
  ctx.filter = 'blur(4px)';
  ctx.fillStyle = 'rgba(26, 24, 21, 0.42)';
  ctx.fillRect(156, 156, 200, 200);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

export function scheduleAfterDraw(
  renderer: THREE.WebGLRenderer,
  cb: () => void,
  setTimer: (id: number) => void,
): void {
  const gl = renderer.getContext();
  if (typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext) {
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
      if (state === gl.UNSIGNALED) {
        setTimer(window.setTimeout(poll, 5));
      } else {
        if (sync) gl.deleteSync(sync);
        setTimer(window.setTimeout(cb, 80));
      }
    };
    setTimer(window.setTimeout(poll, 5));
  } else {
    setTimer(window.setTimeout(cb, 90));
  }
}

export function disposeObject3D(root: THREE.Object3D): void {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();

  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      geometries.add(mesh.geometry);
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const m of mats) {
        materials.add(m);
        const std = m as THREE.MeshStandardMaterial;
        if (std.map) textures.add(std.map);
        if (std.normalMap) textures.add(std.normalMap);
        if (std.roughnessMap) textures.add(std.roughnessMap);
        if (std.metalnessMap) textures.add(std.metalnessMap);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
}
