import * as THREE from 'three';
import { HorizontalBlurShader } from 'three/addons/shaders/HorizontalBlurShader.js';
import { VerticalBlurShader } from 'three/addons/shaders/VerticalBlurShader.js';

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
 * Generates a realistic sunlit European apartment / museum interior PMREM
 * environment map with directional tall side windows, warm plaster walls,
 * honey oak floor bounce, and architectural shadow bays so brass, glass,
 * glazed porcelain, and oiled walnut reflect believable room contrast.
 */
export function createGalleryEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();

  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2a241e);

  // Architectural room shell (matte plaster + oak floor + soft dark shadow walls for crisp metal contrast)
  const shellGeo = new THREE.BoxGeometry(24, 14, 24);
  const shellMats = [
    new THREE.MeshBasicMaterial({ color: 0x3b342c, side: THREE.BackSide }), // +X right shadow wall
    new THREE.MeshBasicMaterial({ color: 0x564c40, side: THREE.BackSide }), // -X left window wall
    new THREE.MeshBasicMaterial({ color: 0x8e8373, side: THREE.BackSide }), // +Y ceiling
    new THREE.MeshBasicMaterial({ color: 0x4b3b2c, side: THREE.BackSide }), // -Y warm oak floor bounce
    new THREE.MeshBasicMaterial({ color: 0x453d34, side: THREE.BackSide }), // +Z front wall
    new THREE.MeshBasicMaterial({ color: 0x595045, side: THREE.BackSide }), // -Z gallery back wall
  ];
  const shell = new THREE.Mesh(shellGeo, shellMats);
  envScene.add(shell);

  // Tall sunlit European apartment windows on left side (-X) casting bright warm specular highlights
  const winMatMain = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.2, 3.8, 3.15) });
  const winMatSoft = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.38, 2.0) });

  const leftWin1 = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 7.6), winMatMain);
  leftWin1.position.set(-11.6, 1.4, 2.4);
  leftWin1.rotation.y = Math.PI / 2;
  envScene.add(leftWin1);

  const leftWin2 = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 7.2), winMatSoft);
  leftWin2.position.set(-11.6, 1.2, -3.6);
  leftWin2.rotation.y = Math.PI / 2;
  envScene.add(leftWin2);

  // Soft overhead skylight diffuser strip + warm track-light specular accents
  const skylightMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.9, 1.72) });
  const skylight = new THREE.Mesh(new THREE.PlaneGeometry(9.5, 6.2), skylightMat);
  skylight.position.set(0, 6.85, -1.0);
  skylight.rotation.x = Math.PI / 2;
  envScene.add(skylight);

  const trackBulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(4.8, 4.05, 3.1) });
  [
    [-2.8, 6.6, 2.0],
    [0.0, 6.6, -1.6],
    [2.6, 6.6, 2.0],
  ].forEach(([tx, ty, tz]) => {
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.42, 12, 12), trackBulbMat);
    bulb.position.set(tx, ty, tz);
    envScene.add(bulb);
  });

  // Subtle cool architectural window bounce panel on the opposite side for realistic metal color variation
  const coolBouncePanel = new THREE.Mesh(
    new THREE.PlaneGeometry(6.0, 5.0),
    new THREE.MeshBasicMaterial({ color: new THREE.Color(0.95, 1.05, 1.18) }),
  );
  coolBouncePanel.position.set(11.6, 1.2, 2.2);
  coolBouncePanel.rotation.y = -Math.PI / 2;
  envScene.add(coolBouncePanel);

  // Dark walnut architectural mullions/bands so polished metal & glass get crisp dark-light edge definition
  const darkBandMat = new THREE.MeshBasicMaterial({ color: 0x16120e });
  const mullion = new THREE.Mesh(new THREE.BoxGeometry(0.35, 8.2, 0.35), darkBandMat);
  mullion.position.set(-11.4, 1.4, 2.4);
  envScene.add(mullion);

  const target = pmremGenerator.fromScene(envScene, 0.035);

  disposeObject3D(envScene);
  pmremGenerator.dispose();
  return target;
}

export interface PbrTextureSet {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
}

function finalizePbrSet(
  colorCanvas: HTMLCanvasElement,
  roughCanvas: HTMLCanvasElement,
  bumpCanvas: HTMLCanvasElement,
  maxAnisotropy: number,
  repeatX = 1,
  repeatY = 1,
): PbrTextureSet {
  const aniso = Math.min(maxAnisotropy, 8);

  const map = new THREE.CanvasTexture(colorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(repeatX, repeatY);
  map.anisotropy = aniso;
  map.needsUpdate = true;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.colorSpace = THREE.NoColorSpace;
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(repeatX, repeatY);
  roughnessMap.anisotropy = aniso;
  roughnessMap.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(repeatX, repeatY);
  bumpMap.anisotropy = aniso;
  bumpMap.needsUpdate = true;

  return { map, roughnessMap, bumpMap };
}

/**
 * Procedural matte-white Italian Carrara marble with multi-layered slate-taupe
 * veining, micro-crystalline sheen variation, and subtle vein relief.
 */
export function createCarraraMarbleTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Matte-white Carrara ground
  ctx.fillStyle = '#F7F6F3';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#8C8C8C'; // ~0.55 base roughness
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 4119;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Soft smoky mineral cloud washes
  for (let i = 0; i < 28; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rad = 55 + rand() * 140;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    grad.addColorStop(0, 'rgba(202, 200, 198, 0.2)');
    grad.addColorStop(0.55, 'rgba(218, 216, 214, 0.09)');
    grad.addColorStop(1, 'rgba(247, 246, 243, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  // Organic branching Carrara marble veins
  const drawVein = (
    startX: number,
    startY: number,
    angle: number,
    steps: number,
    width: number,
    alpha: number,
    warmTint: boolean,
  ) => {
    let x = startX;
    let y = startY;
    let a = angle;

    ctx.beginPath();
    ctx.moveTo(x, y);
    rCtx.beginPath();
    rCtx.moveTo(x, y);
    bCtx.beginPath();
    bCtx.moveTo(x, y);

    for (let s = 0; s < steps; s++) {
      const len = 7 + rand() * 10;
      a += (rand() - 0.5) * 0.58 + Math.sin(s * 0.26) * 0.14;
      x += Math.cos(a) * len;
      y += Math.sin(a) * len;
      ctx.lineTo(x, y);
      rCtx.lineTo(x, y);
      bCtx.lineTo(x, y);
    }

    ctx.strokeStyle = warmTint
      ? `rgba(148, 140, 134, ${alpha})`
      : `rgba(116, 120, 128, ${alpha})`;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Veins polish slightly smoother than surrounding honed calcite
    rCtx.strokeStyle = `rgba(98, 98, 98, ${Math.min(0.65, alpha * 1.9)})`;
    rCtx.lineWidth = width * 1.1;
    rCtx.stroke();

    bCtx.strokeStyle = `rgba(104, 104, 104, ${Math.min(0.5, alpha * 1.4)})`;
    bCtx.lineWidth = Math.max(0.8, width * 0.7);
    bCtx.stroke();
  };

  // Broad feathered primary mineral seams
  for (let i = 0; i < 14; i++) {
    const sx = rand() * size;
    const sy = rand() * size;
    const ang = -0.75 + rand() * 0.9;
    drawVein(sx, sy, ang, 42, 4.5 + rand() * 6, 0.08 + rand() * 0.07, i % 3 === 0);
    drawVein(sx + 2, sy + 2, ang + 0.05, 40, 1.1 + rand() * 1.6, 0.22 + rand() * 0.15, false);
  }

  // Delicate secondary crystalline hairline veins
  for (let i = 0; i < 24; i++) {
    drawVein(
      rand() * size,
      rand() * size,
      -1.1 + rand() * 1.8,
      26,
      0.6 + rand() * 1.0,
      0.16 + rand() * 0.14,
      i % 4 === 0,
    );
  }

  // Fine calcite crystal micro-sparkle & matte stone grain
  for (let i = 0; i < 2200; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const bright = rand() > 0.45;
    ctx.fillStyle = bright ? 'rgba(255, 255, 255, 0.25)' : 'rgba(150, 148, 146, 0.055)';
    ctx.fillRect(px, py, 1.5, 1.5);

    rCtx.fillStyle = bright ? 'rgba(116, 116, 116, 0.18)' : 'rgba(164, 164, 164, 0.18)';
    rCtx.fillRect(px, py, 2, 2);

    bCtx.fillStyle = bright ? 'rgba(140, 140, 140, 0.2)' : 'rgba(116, 116, 116, 0.2)';
    bCtx.fillRect(px, py, 1.5, 1.5);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 1.2, 1.2);
}

/**
 * Procedural carved cream museum limestone / honed sandstone with sedimentary
 * bedding, subtle mineral flecking, and tactile carved-stone relief.
 */
export function createCarvedCreamStoneTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#EFE6D6';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#C4C4C4'; // ~0.77 honed stone roughness
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 8821;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Sedimentary horizontal limestone beds
  for (let y = 0; y < size; y += 2) {
    const wave = Math.sin(y * 0.032) * 0.5 + Math.cos(y * 0.085) * 0.25 + 0.5;
    ctx.fillStyle =
      wave > 0.55
        ? `rgba(255, 251, 242, ${(wave - 0.5) * 0.16})`
        : `rgba(182, 164, 138, ${(0.6 - wave) * 0.15})`;
    ctx.fillRect(0, y, size, 2);

    const rv = Math.round(186 + wave * 34);
    rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
    rCtx.fillRect(0, y, size, 2);

    const bv = Math.round(122 + wave * 16);
    bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bCtx.fillRect(0, y, size, 2);
  }

  // Fine mineral grain, oolitic specks & honed pores
  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1 + rand() * 5.5;
    const h = 0.8 + rand() * 1.8;
    const dark = rand() > 0.42;

    ctx.fillStyle = dark ? 'rgba(136, 120, 98, 0.14)' : 'rgba(255, 252, 245, 0.2)';
    ctx.fillRect(x, y, w, h);

    rCtx.fillStyle = dark ? 'rgba(232, 232, 232, 0.26)' : 'rgba(162, 162, 162, 0.22)';
    rCtx.fillRect(x, y, w, h);

    bCtx.fillStyle = dark ? 'rgba(92, 92, 92, 0.34)' : 'rgba(154, 154, 154, 0.24)';
    bCtx.fillRect(x, y, w, h);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 1.35, 1.35);
}

/**
 * Procedural translucent warm ivory alabaster with creamy mineral bands
 * for carved sculptural vessels and curved reliefs.
 */
export function createAlabasterTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#FAF5EE';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#525252'; // ~0.32 satin-honed alabaster
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 6397;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Milky organic alabaster clouds & rose-ivory banding
  for (let i = 0; i < 36; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rx = 50 + rand() * 140;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
    const warm = i % 2 === 0;
    grad.addColorStop(0, warm ? 'rgba(235, 218, 204, 0.26)' : 'rgba(255, 253, 250, 0.38)');
    grad.addColorStop(0.6, warm ? 'rgba(241, 228, 218, 0.12)' : 'rgba(250, 245, 238, 0.14)');
    grad.addColorStop(1, 'rgba(250, 245, 238, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  // Soft swirling mineral ribbon bands
  for (let b = 0; b < 12; b++) {
    const baseY = (b / 12) * size;
    ctx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const y = baseY + Math.sin(x * 0.025 + b * 1.4) * 18 + Math.cos(x * 0.05 - b) * 7;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = b % 2 === 0 ? 'rgba(220, 204, 190, 0.22)' : 'rgba(255, 255, 255, 0.32)';
    ctx.lineWidth = 6 + (b % 3) * 4;
    ctx.stroke();
  }

  // Ultra-fine sanded stone polish variation
  for (let i = 0; i < 1400; i++) {
    const px = rand() * size;
    const py = rand() * size;
    rCtx.fillStyle = i % 2 === 0 ? 'rgba(68, 68, 68, 0.25)' : 'rgba(96, 96, 96, 0.22)';
    rCtx.fillRect(px, py, 2, 2);
    bCtx.fillStyle = i % 2 === 0 ? 'rgba(134, 134, 134, 0.16)' : 'rgba(122, 122, 122, 0.16)';
    bCtx.fillRect(px, py, 2, 2);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 1, 1);
}

/**
 * Procedural warm brushed brass / museum bronze with fine directional lathe
 * brush striations and subtle patina variation.
 */
export function createBrushedBrassTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#CFA566';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#484848'; // ~0.28 satin brushed metal
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 9103;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Warm museum bronze tonal patina
  for (let i = 0; i < 16; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rad = 60 + rand() * 140;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    grad.addColorStop(0, i % 2 === 0 ? 'rgba(166, 122, 66, 0.18)' : 'rgba(232, 198, 134, 0.16)');
    grad.addColorStop(1, 'rgba(207, 165, 102, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }

  // Fine directional brushed-metal striations
  for (let i = 0; i < 1600; i++) {
    const y = rand() * size;
    const x = rand() * size;
    const len = 32 + rand() * 160;
    const bright = rand() > 0.48;

    ctx.fillStyle = bright ? 'rgba(244, 216, 162, 0.16)' : 'rgba(138, 98, 48, 0.14)';
    ctx.fillRect(x, y, len, 1);

    rCtx.fillStyle = bright ? 'rgba(54, 54, 54, 0.34)' : 'rgba(104, 104, 104, 0.32)';
    rCtx.fillRect(x, y, len, 1);

    bCtx.fillStyle = bright ? 'rgba(148, 148, 148, 0.24)' : 'rgba(108, 108, 108, 0.24)';
    bCtx.fillRect(x, y, len, 1);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 1.5, 1.5);
}

/**
 * Procedural sunlit honey-oak French chevron parquet wood flooring (albedo,
 * satin roughness, and plank-seam bump maps) inspired by European museum salons.
 */
export function createParquetFloorTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 1024;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#C7A984';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#B8B8B8'; // Satin-waxed oak roughness baseline (multiplied with material roughness 0.65 -> ~0.47-0.64)
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#8C8C8C';
  bCtx.fillRect(0, 0, size, size);

  let seed = 3191;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Seamless French chevron columns (4 columns across 1024px = 256px per half-chevron)
  const cols = 4;
  const colW = size / cols;
  const plankH = 64; // 16 planks vertically per tile
  const slope = colW * 0.5; // 128px vertical rise -> exact multiple of plankH for seamless vertical wrap
  const rows = size / plankH;

  // Authentic European aged honey-to-amber oak plank variation
  const oakPalette = [
    [214, 187, 152],
    [194, 164, 128],
    [224, 199, 166],
    [181, 149, 114],
    [206, 178, 142],
    [188, 158, 122],
    [219, 193, 158],
    [175, 144, 109],
  ];

  for (let c = 0; c < cols; c++) {
    const dir = c % 2 === 0 ? 1 : -1;
    const x0 = c * colW;
    const x1 = x0 + colW;

    for (let r = -3; r < rows + 3; r++) {
      const yBase = r * plankH;
      const yLeft = dir === 1 ? yBase : yBase + slope;
      const yRight = dir === 1 ? yBase + slope : yBase;

      const paletteIdx = Math.abs((c * 7 + r * 13 + c * r * 3) % oakPalette.length);
      const base = oakPalette[paletteIdx];
      const jitter = (rand() - 0.5) * 18;
      const cr = Math.min(238, Math.max(146, Math.round(base[0] + jitter)));
      const cg = Math.min(218, Math.max(122, Math.round(base[1] + jitter * 0.88)));
      const cb = Math.min(190, Math.max(94, Math.round(base[2] + jitter * 0.78)));

      const drawPlankPath = (target: CanvasRenderingContext2D) => {
        target.beginPath();
        target.moveTo(x0, yLeft);
        target.lineTo(x1, yRight);
        target.lineTo(x1, yRight + plankH);
        target.lineTo(x0, yLeft + plankH);
        target.closePath();
      };

      const angle = Math.atan2(yRight - yLeft, colW);
      const plankLen = Math.hypot(colW, yRight - yLeft);

      // Base oak plank with subtle end-to-end natural wood sheen gradient
      ctx.save();
      drawPlankPath(ctx);
      const plankGrad = ctx.createLinearGradient(x0, yLeft, x1, yRight + plankH);
      plankGrad.addColorStop(0, `rgb(${Math.min(242, cr + 7)},${Math.min(224, cg + 6)},${Math.min(198, cb + 5)})`);
      plankGrad.addColorStop(0.55, `rgb(${cr},${cg},${cb})`);
      plankGrad.addColorStop(1, `rgb(${Math.max(128, cr - 11)},${Math.max(104, cg - 10)},${Math.max(78, cb - 9)})`);
      ctx.fillStyle = plankGrad;
      ctx.fill();
      ctx.clip();

      // Pronounced plank-to-plank satin vs oiled-matte roughness base (0.70..0.95 -> 0.45..0.62 when scaled by 0.65)
      const rv = Math.round(180 + (paletteIdx % 5) * 11 + rand() * 14);
      rCtx.save();
      drawPlankPath(rCtx);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.fill();
      rCtx.clip();

      // Subtle plank-height variation in bump map
      const bh = Math.round(132 + (paletteIdx % 4) * 6);
      bCtx.save();
      drawPlankPath(bCtx);
      bCtx.fillStyle = `rgb(${bh},${bh},${bh})`;
      bCtx.fill();
      bCtx.clip();

      // Rich directional oak grain fibers synchronized across albedo, roughness, and bump maps
      ctx.translate(x0, yLeft);
      ctx.rotate(angle);
      rCtx.translate(x0, yLeft);
      rCtx.rotate(angle);
      bCtx.translate(x0, yLeft);
      bCtx.rotate(angle);

      const grainFreq = 0.025 + rand() * 0.03;
      const grainPhase = rand() * Math.PI * 2;
      for (let g = 0; g < 24; g++) {
        const gy = (g / 24) * plankH;
        const dark = g % 2 === 0;
        const lineW = 1.0 + rand() * 1.9;
        const alpha = dark ? 0.09 + rand() * 0.1 : 0.06 + rand() * 0.06;

        ctx.strokeStyle = dark
          ? `rgba(98, 70, 42, ${alpha})`
          : `rgba(255, 244, 224, ${alpha})`;
        ctx.lineWidth = lineW;

        // Open wood grain pores are rougher (brighter in roughnessMap) & recessed (darker in bumpMap)
        rCtx.strokeStyle = dark ? 'rgba(244, 244, 244, 0.36)' : 'rgba(150, 150, 150, 0.28)';
        rCtx.lineWidth = lineW * 1.1;

        bCtx.strokeStyle = dark ? 'rgba(92, 92, 92, 0.38)' : 'rgba(164, 164, 164, 0.24)';
        bCtx.lineWidth = lineW;

        ctx.beginPath();
        rCtx.beginPath();
        bCtx.beginPath();
        for (let sx = -8; sx <= plankLen + 12; sx += 24) {
          const wy = gy + Math.sin(sx * grainFreq + grainPhase + g * 0.35) * 3.2;
          if (sx === -8) {
            ctx.moveTo(sx, wy);
            rCtx.moveTo(sx, wy);
            bCtx.moveTo(sx, wy);
          } else {
            ctx.lineTo(sx, wy);
            rCtx.lineTo(sx, wy);
            bCtx.lineTo(sx, wy);
          }
        }
        ctx.stroke();
        rCtx.stroke();
        bCtx.stroke();
      }

      // Occasional subtle oak medullary flecks / tiny pin knot
      if (rand() > 0.72) {
        const kx = 32 + rand() * (plankLen - 64);
        const ky = 14 + rand() * (plankH - 28);
        ctx.fillStyle = 'rgba(92, 65, 38, 0.24)';
        ctx.beginPath();
        ctx.ellipse(kx, ky, 5 + rand() * 5, 2.2 + rand() * 1.8, 0.06, 0, Math.PI * 2);
        ctx.fill();

        bCtx.fillStyle = 'rgba(72, 72, 72, 0.45)';
        bCtx.beginPath();
        bCtx.ellipse(kx, ky, 5, 2.2, 0.06, 0, Math.PI * 2);
        bCtx.fill();
      }
      ctx.restore();
      rCtx.restore();
      bCtx.restore();

      // Matte dark V-groove bevel seams between chevron planks
      drawPlankPath(rCtx);
      rCtx.strokeStyle = '#F5F5F5'; // Matte inside plank bevels
      rCtx.lineWidth = 3.2;
      rCtx.stroke();

      drawPlankPath(ctx);
      ctx.strokeStyle = 'rgba(78, 56, 34, 0.46)';
      ctx.lineWidth = 2.0;
      ctx.stroke();

      // Deep V-groove bump seam
      drawPlankPath(bCtx);
      bCtx.strokeStyle = '#262626';
      bCtx.lineWidth = 3.4;
      bCtx.stroke();
    }
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 5.2, 5.2);
}

/**
 * Procedural dark oiled American walnut wood for museum pedestal tops and framed
 * portrait moldings with organic cathedral wood grain and rich satin oil sheen.
 */
export function createOiledWalnutTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#382416';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#D8D8D8'; // Multiplied by roughness: 0.38 -> subtle 0.32–0.44 grain sheen
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#828282';
  bCtx.fillRect(0, 0, size, size);

  let seed = 4877;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Warm espresso-to-chestnut walnut heartwood tonal bands
  for (let i = 0; i < 24; i++) {
    const y = (i / 24) * size;
    const h = 14 + rand() * 34;
    ctx.fillStyle =
      i % 2 === 0 ? 'rgba(84, 52, 31, 0.26)' : 'rgba(26, 15, 9, 0.28)';
    ctx.fillRect(0, y, size, h);
  }

  // Flowing cathedral walnut grain lines across albedo, roughness, and fine wood-pore bump
  for (let g = 0; g < 110; g++) {
    const baseY = (g / 110) * size;
    const freq = 0.012 + rand() * 0.018;
    const amp = 4 + rand() * 14;
    const phase = rand() * Math.PI * 2;
    const dark = g % 3 !== 0;
    const lw = 0.9 + rand() * 2.1;

    ctx.strokeStyle = dark
      ? `rgba(22, 12, 7, ${0.22 + rand() * 0.24})`
      : `rgba(116, 76, 46, ${0.14 + rand() * 0.16})`;
    ctx.lineWidth = lw;

    rCtx.strokeStyle = dark ? 'rgba(250, 250, 250, 0.32)' : 'rgba(182, 182, 182, 0.26)';
    rCtx.lineWidth = lw;

    bCtx.strokeStyle = dark ? 'rgba(92, 92, 92, 0.34)' : 'rgba(154, 154, 154, 0.22)';
    bCtx.lineWidth = lw * 0.85;

    ctx.beginPath();
    rCtx.beginPath();
    bCtx.beginPath();
    for (let x = 0; x <= size; x += 16) {
      const y = baseY + Math.sin(x * freq + phase) * amp + Math.cos(x * freq * 2.1 - phase) * 2.5;
      if (x === 0) {
        ctx.moveTo(x, y);
        rCtx.moveTo(x, y);
        bCtx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
        rCtx.lineTo(x, y);
        bCtx.lineTo(x, y);
      }
    }
    ctx.stroke();
    rCtx.stroke();
    bCtx.stroke();
  }

  // Fine open-grain walnut wood pores
  for (let i = 0; i < 1400; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const len = 4 + rand() * 14;
    ctx.fillStyle = 'rgba(16, 9, 5, 0.22)';
    ctx.fillRect(px, py, len, 0.9);
    bCtx.fillStyle = 'rgba(78, 78, 78, 0.35)';
    bCtx.fillRect(px, py, len, 0.9);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 1.4, 1.4);
}

/**
 * Procedural warm off-white museum wall plaster (#ebe5da) with delicate limewash
 * tonal variation, subtle trowel movement, and fine matte plaster noise bump.
 */
export function createWarmPlasterTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  ctx.fillStyle = '#EBE5DA';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#ECECEC'; // ~0.92 matte museum plaster when paired with material roughness 0.92
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 7411;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Multi-scale subtle Venetian limewash clouding
  for (let i = 0; i < 56; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rad = 50 + rand() * 145;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const warm = i % 2 === 0;
    grad.addColorStop(0, warm ? 'rgba(248, 243, 234, 0.16)' : 'rgba(202, 192, 176, 0.13)');
    grad.addColorStop(1, 'rgba(235, 229, 218, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const rGrad = rCtx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    rGrad.addColorStop(0, warm ? 'rgba(222, 222, 222, 0.22)' : 'rgba(250, 250, 250, 0.22)');
    rGrad.addColorStop(1, 'rgba(236, 236, 236, 0)');
    rCtx.fillStyle = rGrad;
    rCtx.fillRect(0, 0, size, size);
  }

  // Soft plaster trowel arcs in bump map
  for (let i = 0; i < 32; i++) {
    const x = rand() * size;
    const y = rand() * size;
    bCtx.strokeStyle = i % 2 === 0 ? 'rgba(146, 146, 146, 0.2)' : 'rgba(112, 112, 112, 0.2)';
    bCtx.lineWidth = 8 + rand() * 14;
    bCtx.beginPath();
    bCtx.arc(x, y, 28 + rand() * 54, rand() * Math.PI, rand() * Math.PI + 1.2);
    bCtx.stroke();
  }

  // Fine mineral plaster micro-noise
  for (let i = 0; i < 4200; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const bright = rand() > 0.5;
    ctx.fillStyle = bright ? 'rgba(255, 252, 246, 0.14)' : 'rgba(162, 150, 134, 0.08)';
    ctx.fillRect(px, py, 1.8, 1.8);
    bCtx.fillStyle = bright ? 'rgba(148, 148, 148, 0.34)' : 'rgba(110, 110, 110, 0.34)';
    bCtx.fillRect(px, py, 1.8, 1.8);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 2.4, 2.0);
}

/**
 * Procedural hand-tufted & chunky hand-loomed wool boucle rug texture with
 * tactile braided yarn loops, deep weft shadow channels, organic heathered
 * melange variation, and strong bump relief calibrated to ExtrudeGeometry
 * world-unit UVs (1 tile ≈ 1.18m of real floor).
 */
export function createWovenRugTextures(maxAnisotropy: number): PbrTextureSet {
  const size = 512;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext('2d')!;

  const roughCanvas = document.createElement('canvas');
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d')!;

  // Deep shadow base inside inter-row weft crevices
  ctx.fillStyle = '#BEB2A0';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#F6F6F6'; // ~0.96 dead-matte wool base
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#262626'; // Deep dark channel between chunky yarn cords
  bCtx.fillRect(0, 0, size, size);

  let seed = 5527;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Chunky hand-loomed Berber / boucle wool rows (32 rows × 32 knotted loops per tile)
  const rowH = 16;
  const knotW = 16;

  for (let row = 0; row < size / rowH; row++) {
    const y = row * rowH;
    const isAltRow = row % 2 === 1;
    const rowToneShift = (rand() - 0.5) * 10;

    // Subtle horizontal warp rib ridge behind loops
    ctx.fillStyle = `rgba(176, 162, 144, 0.55)`;
    ctx.fillRect(0, y + 1, size, rowH - 2);
    bCtx.fillStyle = '#525252';
    bCtx.fillRect(0, y + 1, size, rowH - 2);

    for (let col = -1; col <= size / knotW; col++) {
      const offsetX = isAltRow ? knotW * 0.5 : 0;
      const x = col * knotW + offsetX;
      const cx = x + knotW * 0.5;
      const cy = y + rowH * 0.5;

      // Natural heathered oatmeal / raw wool yarn variation per tuft
      const melange = (rand() - 0.5) * 26 + rowToneShift;
      const baseR = Math.max(185, Math.min(248, Math.round(230 + melange)));
      const baseG = Math.max(176, Math.min(242, Math.round(221 + melange * 0.96)));
      const baseB = Math.max(162, Math.min(230, Math.round(207 + melange * 0.9)));

      // Draw pillowy wool boucle knot with micro-AO shading
      const knotGrad = ctx.createRadialGradient(
        cx - 1.5,
        cy - 2.0,
        1.2,
        cx,
        cy,
        knotW * 0.56,
      );
      knotGrad.addColorStop(
        0,
        `rgb(${Math.min(252, baseR + 14)},${Math.min(247, baseG + 13)},${Math.min(238, baseB + 11)})`,
      );
      knotGrad.addColorStop(0.62, `rgb(${baseR},${baseG},${baseB})`);
      knotGrad.addColorStop(
        1,
        `rgb(${Math.max(142, baseR - 42)},${Math.max(132, baseG - 40)},${Math.max(118, baseB - 38)})`,
      );

      ctx.fillStyle = knotGrad;
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy,
        knotW * 0.48,
        rowH * 0.43,
        isAltRow ? 0.14 : -0.14,
        0,
        Math.PI * 2,
      );
      ctx.fill();

      // Twisted ply yarn striation lines across each boucle knot
      ctx.strokeStyle =
        rand() > 0.5 ? 'rgba(255, 251, 244, 0.26)' : 'rgba(138, 124, 106, 0.24)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - knotW * 0.28, cy + (isAltRow ? -3 : 3));
      ctx.lineTo(cx + knotW * 0.28, cy + (isAltRow ? 3 : -3));
      ctx.stroke();

      // High-contrast radial bump mound so grazing light carves every wool loop
      const crownHeight = Math.round(212 + (rand() - 0.5) * 38);
      const bGrad = bCtx.createRadialGradient(cx, cy - 0.8, 0.8, cx, cy, knotW * 0.52);
      bGrad.addColorStop(0, `rgb(${crownHeight},${crownHeight},${crownHeight})`);
      bGrad.addColorStop(0.58, `rgb(${Math.round(crownHeight * 0.78)},${Math.round(crownHeight * 0.78)},${Math.round(crownHeight * 0.78)})`);
      bGrad.addColorStop(1, 'rgb(34,34,34)');
      bCtx.fillStyle = bGrad;
      bCtx.beginPath();
      bCtx.ellipse(
        cx,
        cy,
        knotW * 0.47,
        rowH * 0.42,
        isAltRow ? 0.14 : -0.14,
        0,
        Math.PI * 2,
      );
      bCtx.fill();

      // Subtle yarn fiber roughness variance
      const rv = Math.round(234 + (rand() - 0.5) * 20);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.fillRect(x + 1, y + 1, knotW - 2, rowH - 2);
    }
  }

  // Fine organic wool slubs & stray micro-tuft fibers across the pile
  for (let i = 0; i < 2400; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 3 + rand() * 8;
    const angle = (rand() - 0.5) * 1.4;
    const dx = Math.cos(angle) * len;
    const dy = Math.sin(angle) * len;

    ctx.strokeStyle =
      i % 3 === 0
        ? 'rgba(255, 252, 246, 0.22)'
        : i % 3 === 1
          ? 'rgba(136, 121, 102, 0.18)'
          : 'rgba(182, 168, 149, 0.16)';
    ctx.lineWidth = 0.9 + rand() * 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();

    const bv = i % 2 === 0 ? 225 : 68;
    bCtx.strokeStyle = `rgba(${bv},${bv},${bv},0.34)`;
    bCtx.lineWidth = 1.0;
    bCtx.beginPath();
    bCtx.moveTo(x, y);
    bCtx.lineTo(x + dx, y + dy);
    bCtx.stroke();
  }

  // Calibrated for ExtrudeGeometry world-unit UVs (1 tile ≈ 1.18m → ~3cm chunky wool knots!)
  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 0.85, 0.85);
}

/**
 * Reusable directional alpha-gradient shadow texture for realistic architectural
 * ambient occlusion along wall-floor baseboards, ceiling cornices, and room corners.
 * Fades smoothly from opaque shadow at V=0 (bottom edge) to transparent at V=1 (top edge).
 */
export function createLinearShadowGradientTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 256, 0, 0);
  grad.addColorStop(0, 'rgba(34, 26, 18, 0.52)');
  grad.addColorStop(0.24, 'rgba(34, 26, 18, 0.24)');
  grad.addColorStop(0.62, 'rgba(34, 26, 18, 0.07)');
  grad.addColorStop(1, 'rgba(34, 26, 18, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 256);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  return tex;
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

export interface BakedContactShadowsHandle {
  mesh: THREE.Mesh;
  dispose: () => void;
}

/**
 * One-shot baked orthographic soft ContactShadows pass (equivalent to drei's
 * <ContactShadows blur={2.2} far={4} opacity={0.45} scale={12} frames={1} />).
 * Renders pedestal and exhibit depth from directly beneath the rug plane once
 * at mount, applies two-pass separable Gaussian blur, and yields zero per-frame cost.
 */
export function createBakedContactShadows(
  renderer: THREE.WebGLRenderer,
  subjectRoots: THREE.Object3D[],
  options?: {
    scale?: number;
    far?: number;
    blur?: number;
    opacity?: number;
    resolution?: number;
    center?: [number, number, number];
  },
): BakedContactShadowsHandle {
  const scale = options?.scale ?? 12;
  const far = options?.far ?? 4;
  const blur = options?.blur ?? 2.2;
  const opacity = options?.opacity ?? 0.45;
  const resolution = options?.resolution ?? 512;
  const [cx, cy, cz] = options?.center ?? [0, 0.042, -0.45];

  const renderTarget = new THREE.WebGLRenderTarget(resolution, resolution, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  });
  renderTarget.texture.generateMipmaps = false;

  const renderTargetBlur = new THREE.WebGLRenderTarget(resolution, resolution, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
  });
  renderTargetBlur.texture.generateMipmaps = false;

  // Orthographic camera looking straight UP from the floor/rug contact plane
  const shadowCamera = new THREE.OrthographicCamera(
    -scale / 2,
    scale / 2,
    scale / 2,
    -scale / 2,
    0,
    far,
  );
  shadowCamera.position.set(cx, cy, cz);
  shadowCamera.rotation.x = Math.PI / 2;
  shadowCamera.updateMatrixWorld();

  // Depth-to-alpha material darkening pixels close to the floor plane (warm espresso-charcoal ink)
  const depthMaterial = new THREE.MeshDepthMaterial();
  depthMaterial.depthTest = true;
  depthMaterial.depthWrite = true;
  depthMaterial.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      'gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );',
      'float csFalloff = pow( clamp( 1.0 - fragCoordZ, 0.0, 1.0 ), 2.0 ); gl_FragColor = vec4( vec3( 0.10, 0.075, 0.055 ), csFalloff );',
    );
  };

  // Isolate only the pedestal & exhibit meshes into a temporary bake group via layer 2
  const SHADOW_LAYER = 2;
  const touchedMeshes: THREE.Object3D[] = [];
  subjectRoots.forEach((root) => {
    root.updateMatrixWorld(true);
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh && obj.visible) {
        const mat = obj.material as THREE.Material | undefined;
        // Skip invisible hit-proxies and already-baked floor shadow planes
        if (mat && !mat.transparent) {
          obj.layers.enable(SHADOW_LAYER);
          touchedMeshes.push(obj);
        }
      }
    });
  });

  shadowCamera.layers.set(SHADOW_LAYER);

  // Build temporary scene reference from root's parent scene
  const hostScene = subjectRoots[0]?.parent as THREE.Scene | null;
  if (hostScene) {
    const prevOverride = hostScene.overrideMaterial;
    const prevBg = hostScene.background;
    const prevFog = hostScene.fog;
    const prevClearColor = new THREE.Color();
    renderer.getClearColor(prevClearColor);
    const prevClearAlpha = renderer.getClearAlpha();
    const prevRenderTarget = renderer.getRenderTarget();

    hostScene.overrideMaterial = depthMaterial;
    hostScene.background = null;
    hostScene.fog = null;

    renderer.setClearColor(0x000000, 0);
    renderer.setRenderTarget(renderTarget);
    renderer.clear();
    renderer.render(hostScene, shadowCamera);

    // Separable horizontal + vertical blur passes (twice for silky penumbra)
    const blurGeo = new THREE.PlaneGeometry(scale, scale);
    const hBlurMat = new THREE.ShaderMaterial(HorizontalBlurShader);
    hBlurMat.depthTest = false;
    const vBlurMat = new THREE.ShaderMaterial(VerticalBlurShader);
    vBlurMat.depthTest = false;

    const blurQuad = new THREE.Mesh(blurGeo, hBlurMat);
    const blurScene = new THREE.Scene();
    blurScene.add(blurQuad);
    const blurCam = new THREE.OrthographicCamera(
      -scale / 2,
      scale / 2,
      scale / 2,
      -scale / 2,
      0,
      10,
    );
    blurCam.position.z = 5;

    const runBlur = (amount: number) => {
      blurQuad.material = hBlurMat;
      hBlurMat.uniforms.tDiffuse.value = renderTarget.texture;
      hBlurMat.uniforms.h.value = (amount / 256) * 0.5;
      renderer.setRenderTarget(renderTargetBlur);
      renderer.clear();
      renderer.render(blurScene, blurCam);

      blurQuad.material = vBlurMat;
      vBlurMat.uniforms.tDiffuse.value = renderTargetBlur.texture;
      vBlurMat.uniforms.v.value = (amount / 256) * 0.5;
      renderer.setRenderTarget(renderTarget);
      renderer.clear();
      renderer.render(blurScene, blurCam);
    };

    runBlur(blur);
    runBlur(blur * 0.45);

    // Restore renderer & scene state cleanly
    hostScene.overrideMaterial = prevOverride;
    hostScene.background = prevBg;
    hostScene.fog = prevFog;
    renderer.setClearColor(prevClearColor, prevClearAlpha);
    renderer.setRenderTarget(prevRenderTarget);

    blurGeo.dispose();
    hBlurMat.dispose();
    vBlurMat.dispose();
  }

  touchedMeshes.forEach((obj) => obj.layers.disable(SHADOW_LAYER));
  depthMaterial.dispose();
  renderTargetBlur.dispose();

  const planeGeo = new THREE.PlaneGeometry(scale, scale);
  planeGeo.rotateX(Math.PI / 2);
  const planeMat = new THREE.MeshBasicMaterial({
    map: renderTarget.texture,
    transparent: true,
    opacity,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -3,
    polygonOffsetUnits: -3,
  });

  const mesh = new THREE.Mesh(planeGeo, planeMat);
  mesh.position.set(cx, cy, cz);
  mesh.renderOrder = 2;

  return {
    mesh,
    dispose: () => {
      planeGeo.dispose();
      planeMat.dispose();
      renderTarget.dispose();
    },
  };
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
    const renderable = obj as THREE.Mesh | THREE.Line;
    if (renderable.geometry) {
      geometries.add(renderable.geometry);
    }
    if (renderable.material) {
      const mats = Array.isArray(renderable.material)
        ? renderable.material
        : [renderable.material];
      for (const m of mats) {
        materials.add(m);
        const phys = m as THREE.MeshPhysicalMaterial;
        if (phys.map) textures.add(phys.map);
        if (phys.normalMap) textures.add(phys.normalMap);
        if (phys.bumpMap) textures.add(phys.bumpMap);
        if (phys.roughnessMap) textures.add(phys.roughnessMap);
        if (phys.metalnessMap) textures.add(phys.metalnessMap);
        if (phys.aoMap) textures.add(phys.aoMap);
        if (phys.emissiveMap) textures.add(phys.emissiveMap);
        if (phys.alphaMap) textures.add(phys.alphaMap);
        if (phys.clearcoatRoughnessMap) textures.add(phys.clearcoatRoughnessMap);
        if (phys.clearcoatNormalMap) textures.add(phys.clearcoatNormalMap);
        if (phys.sheenColorMap) textures.add(phys.sheenColorMap);
      }
    }
  });

  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
}
