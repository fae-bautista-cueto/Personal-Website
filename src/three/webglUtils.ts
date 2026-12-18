import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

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
 * Generates a physically balanced museum studio PMREM environment map using
 * Three.js RoomEnvironment for realistic marble, alabaster, glass, and metal reflections.
 */
export function createGalleryEnvironment(renderer: THREE.WebGLRenderer): THREE.WebGLRenderTarget {
  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  pmremGenerator.compileEquirectangularShader();
  const roomEnv = new RoomEnvironment();
  const target = pmremGenerator.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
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

  rCtx.fillStyle = '#707070'; // Warm hand-waxed satin oak finish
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

      // Rich directional oak grain fibers + cathedral growth rings
      ctx.translate(x0, yLeft);
      ctx.rotate(angle);
      const grainFreq = 0.025 + rand() * 0.03;
      const grainPhase = rand() * Math.PI * 2;
      for (let g = 0; g < 22; g++) {
        const gy = (g / 22) * plankH;
        const dark = g % 2 === 0;
        ctx.strokeStyle = dark
          ? `rgba(104, 76, 46, ${0.08 + rand() * 0.09})`
          : `rgba(255, 244, 224, ${0.06 + rand() * 0.06})`;
        ctx.lineWidth = 1.1 + rand() * 1.9;
        ctx.beginPath();
        for (let sx = -8; sx <= plankLen + 12; sx += 24) {
          const wy = gy + Math.sin(sx * grainFreq + grainPhase + g * 0.35) * 3.2;
          if (sx === -8) ctx.moveTo(sx, wy);
          else ctx.lineTo(sx, wy);
        }
        ctx.stroke();
      }

      // Occasional subtle oak medullary flecks / tiny pin knot
      if (rand() > 0.72) {
        const kx = 32 + rand() * (plankLen - 64);
        const ky = 14 + rand() * (plankH - 28);
        ctx.fillStyle = 'rgba(92, 65, 38, 0.24)';
        ctx.beginPath();
        ctx.ellipse(kx, ky, 5 + rand() * 5, 2.2 + rand() * 1.8, 0.06, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Pronounced plank-to-plank satin vs waxed-matte roughness variation
      const rv = Math.round(76 + (paletteIdx % 5) * 16 + rand() * 20);
      drawPlankPath(rCtx);
      rCtx.fillStyle = `rgb(${rv},${rv},${rv})`;
      rCtx.fill();

      // Matte dark V-groove bevel seams between chevron planks
      drawPlankPath(rCtx);
      rCtx.strokeStyle = '#E0E0E0'; // Rough matte inside plank bevels
      rCtx.lineWidth = 3.2;
      rCtx.stroke();

      drawPlankPath(ctx);
      ctx.strokeStyle = 'rgba(84, 60, 36, 0.44)';
      ctx.lineWidth = 2.0;
      ctx.stroke();

      // Deep V-groove bump seam + subtle plank-height variation
      const bh = Math.round(132 + (paletteIdx % 4) * 6);
      drawPlankPath(bCtx);
      bCtx.fillStyle = `rgb(${bh},${bh},${bh})`;
      bCtx.fill();
      bCtx.strokeStyle = '#2A2A2A';
      bCtx.lineWidth = 3.4;
      bCtx.stroke();
    }
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 5.2, 5.2);
}

/**
 * Procedural warm cream-limestone museum wall plaster with tactile limewash clouding,
 * subtle mineral trowel marks, and matte plaster bump relief.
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

  ctx.fillStyle = '#E6DCCB';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#DCDCDC'; // ~0.86 matte museum lime plaster
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 7411;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Multi-scale Venetian limewash plaster clouding & trowel sheen variation
  for (let i = 0; i < 64; i++) {
    const cx = rand() * size;
    const cy = rand() * size;
    const rad = 45 + rand() * 145;
    const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    const warm = i % 2 === 0;
    grad.addColorStop(0, warm ? 'rgba(252, 245, 232, 0.2)' : 'rgba(182, 165, 140, 0.16)');
    grad.addColorStop(1, 'rgba(230, 220, 203, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const rGrad = rCtx.createRadialGradient(cx, cy, 4, cx, cy, rad);
    rGrad.addColorStop(0, warm ? 'rgba(195, 195, 195, 0.24)' : 'rgba(240, 240, 240, 0.24)');
    rGrad.addColorStop(1, 'rgba(220, 220, 220, 0)');
    rCtx.fillStyle = rGrad;
    rCtx.fillRect(0, 0, size, size);
  }

  // Broad subtle plaster trowel sweep arcs in bump map
  for (let i = 0; i < 36; i++) {
    const x = rand() * size;
    const y = rand() * size;
    bCtx.strokeStyle = i % 2 === 0 ? 'rgba(154, 154, 154, 0.22)' : 'rgba(104, 104, 104, 0.22)';
    bCtx.lineWidth = 8 + rand() * 14;
    bCtx.beginPath();
    bCtx.arc(x, y, 28 + rand() * 54, rand() * Math.PI, rand() * Math.PI + 1.2);
    bCtx.stroke();
  }

  // Fine mineral sand-plaster grain
  for (let i = 0; i < 3600; i++) {
    const px = rand() * size;
    const py = rand() * size;
    const bright = rand() > 0.5;
    ctx.fillStyle = bright ? 'rgba(255, 250, 240, 0.16)' : 'rgba(146, 130, 110, 0.095)';
    ctx.fillRect(px, py, 2, 2);
    bCtx.fillStyle = bright ? 'rgba(152, 152, 152, 0.34)' : 'rgba(106, 106, 106, 0.34)';
    bCtx.fillRect(px, py, 2, 2);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 2.2, 1.8);
}

/**
 * Procedural woven cream wool boucle rug texture with tactile yarn pile & warp-weft relief.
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

  ctx.fillStyle = '#E6DDD0';
  ctx.fillRect(0, 0, size, size);

  rCtx.fillStyle = '#EFEFEF';
  rCtx.fillRect(0, 0, size, size);

  bCtx.fillStyle = '#808080';
  bCtx.fillRect(0, 0, size, size);

  let seed = 5527;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Woven boucle wool warp & weft threads
  const step = 4;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const alt = ((x / step) + (y / step)) % 2 === 0;
      const jitter = (rand() - 0.5) * 14;
      const v = Math.round((alt ? 232 : 220) + jitter);
      ctx.fillStyle = `rgb(${v},${Math.round(v * 0.965)},${Math.round(v * 0.915)})`;
      ctx.fillRect(x, y, step - 0.5, step - 0.5);

      const bv = Math.round((alt ? 156 : 104) + (rand() - 0.5) * 28);
      bCtx.fillStyle = `rgb(${bv},${bv},${bv})`;
      bCtx.fillRect(x, y, step - 0.5, step - 0.5);
    }
  }

  // Subtle organic wool slub variations
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 252, 246, 0.14)' : 'rgba(154, 140, 122, 0.1)';
    ctx.fillRect(x, y, 6 + rand() * 14, 2);
  }

  return finalizePbrSet(colorCanvas, roughCanvas, bumpCanvas, maxAnisotropy, 10, 6);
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
