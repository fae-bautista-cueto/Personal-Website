import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import {
  GALLERY_WALL_FRAMES,
  ROOM_EXHIBITS,
  SALON_WALL_FRAMES,
  type GalleryFallbackArtwork,
  type GalleryWallFrame,
  type SectionId,
} from '../data/exhibitionData';
import type { PbrTextureSet } from './webglUtils';

/**
 * Optional external .glb museum sculpture asset URLs.
 * When a URL is provided for an exhibit, GLTFLoader swaps it in cleanly;
 * otherwise the high-fidelity procedural sculpture renders immediately.
 */
const EXHIBIT_GLB_URLS: Partial<Record<SectionId, string>> = {};

export interface SculptureTextureSuite {
  travertineMap: THREE.CanvasTexture;
  travertineRoughnessMap: THREE.CanvasTexture;
  carrara: PbrTextureSet;
  creamStone: PbrTextureSet;
  alabaster: PbrTextureSet;
  brushedBrass: PbrTextureSet;
  parquetFloor: PbrTextureSet;
  oiledWalnut: PbrTextureSet;
  warmPlaster: PbrTextureSet;
  wovenRug: PbrTextureSet;
  archAoMap: THREE.CanvasTexture;
  contactShadowMap: THREE.CanvasTexture;
  floorShadowMap: THREE.CanvasTexture;
}

export interface GalleryMaterials {
  travertine: THREE.MeshStandardMaterial;
  parchmentWall: THREE.MeshStandardMaterial;
  warmPlaster: THREE.MeshStandardMaterial;
  moldingTrim: THREE.MeshStandardMaterial;
  wainscotRecess: THREE.MeshStandardMaterial;
  parquetFloor: THREE.MeshPhysicalMaterial;
  wovenRug: THREE.MeshPhysicalMaterial;
  archAo: THREE.MeshBasicMaterial;
  gildedFrame: THREE.MeshPhysicalMaterial;
  walnutFrame: THREE.MeshPhysicalMaterial;
  oiledWalnut: THREE.MeshPhysicalMaterial;
  floorStone: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  oliveStone: THREE.MeshStandardMaterial;
  alabaster: THREE.MeshStandardMaterial;
  charcoalBronze: THREE.MeshStandardMaterial;
  warmWalnut: THREE.MeshStandardMaterial;
  brushedBrass: THREE.MeshPhysicalMaterial;
  warmBronze: THREE.MeshPhysicalMaterial;
  carraraMarble: THREE.MeshPhysicalMaterial;
  carvedCreamStone: THREE.MeshPhysicalMaterial;
  sculptedAlabaster: THREE.MeshPhysicalMaterial;
  glazedPorcelain: THREE.MeshPhysicalMaterial;
  museumGlass: THREE.MeshPhysicalMaterial;
  frostedGlass: THREE.MeshPhysicalMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  floorShadow: THREE.MeshBasicMaterial;
  realShadowFloor: THREE.ShadowMaterial;
}

export function createGalleryMaterials(
  textures: SculptureTextureSuite,
  isSoftwareGl: boolean,
): GalleryMaterials {
  const oiledWalnutMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    map: textures.oiledWalnut.map,
    roughnessMap: textures.oiledWalnut.roughnessMap,
    bumpMap: textures.oiledWalnut.bumpMap,
    bumpScale: 0.009,
    roughness: 0.38,
    metalness: 0.05,
    clearcoat: 0.28,
    clearcoatRoughness: 0.34,
    envMapIntensity: 0.9,
  });

  return {
    travertine: new THREE.MeshStandardMaterial({
      color: 0xf7f2eb,
      map: textures.travertineMap,
      roughnessMap: textures.travertineRoughnessMap,
      roughness: 0.84,
      metalness: 0.02,
      envMapIntensity: 0.55,
    }),
    parchmentWall: new THREE.MeshStandardMaterial({
      color: 0xebe5da,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.2,
    }),
    warmPlaster: new THREE.MeshStandardMaterial({
      color: 0xebe5da,
      map: textures.warmPlaster.map,
      roughnessMap: textures.warmPlaster.roughnessMap,
      bumpMap: textures.warmPlaster.bumpMap,
      bumpScale: 0.012,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.18,
    }),
    moldingTrim: new THREE.MeshStandardMaterial({
      color: 0xf0ece4,
      bumpMap: textures.warmPlaster.bumpMap,
      bumpScale: 0.004,
      roughness: 0.6,
      metalness: 0.0,
      envMapIntensity: 0.42,
    }),
    wainscotRecess: new THREE.MeshStandardMaterial({
      color: 0xe2dcd0,
      map: textures.warmPlaster.map,
      bumpMap: textures.warmPlaster.bumpMap,
      bumpScale: 0.008,
      roughness: 0.78,
      metalness: 0.0,
      envMapIntensity: 0.24,
    }),
    parquetFloor: new THREE.MeshPhysicalMaterial({
      color: 0xeadac7,
      map: textures.parquetFloor.map,
      roughnessMap: textures.parquetFloor.roughnessMap,
      bumpMap: textures.parquetFloor.bumpMap,
      bumpScale: 0.026,
      roughness: 0.65, // Roughness map ranges 0.70..1.0 -> effective oak sheen 0.45..0.65
      metalness: 0.02,
      clearcoat: 0.22,
      clearcoatRoughness: 0.42,
      envMapIntensity: 0.85,
    }),
    wovenRug: new THREE.MeshPhysicalMaterial({
      color: 0xf4ece0,
      map: textures.wovenRug.map,
      roughnessMap: textures.wovenRug.roughnessMap,
      bumpMap: textures.wovenRug.bumpMap,
      bumpScale: 0.088,
      roughness: 0.96,
      metalness: 0.0,
      sheen: 0.78,
      sheenRoughness: 0.76,
      sheenColor: new THREE.Color(0xfcf7ee),
      envMapIntensity: 0.16,
    }),
    archAo: new THREE.MeshBasicMaterial({
      map: textures.archAoMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.56,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    gildedFrame: new THREE.MeshPhysicalMaterial({
      color: 0xb58d46,
      map: textures.brushedBrass.map,
      roughnessMap: textures.brushedBrass.roughnessMap,
      bumpMap: textures.brushedBrass.bumpMap,
      bumpScale: 0.012,
      roughness: 0.26,
      metalness: 0.92,
      clearcoat: 0.18,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.45,
    }),
    walnutFrame: oiledWalnutMat,
    oiledWalnut: oiledWalnutMat,
    floorStone: new THREE.MeshStandardMaterial({
      color: 0xf8f3ec,
      map: textures.travertineMap,
      roughnessMap: textures.travertineRoughnessMap,
      roughness: 0.86,
      metalness: 0.02,
      envMapIntensity: 0.45,
    }),
    terracotta: new THREE.MeshStandardMaterial({
      color: 0xd2634e,
      roughness: 0.68,
      metalness: 0.04,
      envMapIntensity: 0.7,
    }),
    oliveStone: new THREE.MeshStandardMaterial({
      color: 0x9ab8c8,
      roughness: 0.64,
      metalness: 0.06,
      envMapIntensity: 0.72,
    }),
    alabaster: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.34,
      metalness: 0.02,
      envMapIntensity: 0.8,
    }),
    charcoalBronze: new THREE.MeshStandardMaterial({
      color: 0x2a2722,
      roughness: 0.34,
      metalness: 0.76,
      envMapIntensity: 1.15,
    }),
    warmWalnut: new THREE.MeshStandardMaterial({
      color: 0x3b2618,
      map: textures.oiledWalnut.map,
      roughnessMap: textures.oiledWalnut.roughnessMap,
      bumpMap: textures.oiledWalnut.bumpMap,
      bumpScale: 0.008,
      roughness: 0.38,
      metalness: 0.05,
      envMapIntensity: 0.85,
    }),
    brushedBrass: new THREE.MeshPhysicalMaterial({
      color: 0xb58d46,
      bumpMap: textures.brushedBrass.bumpMap,
      bumpScale: 0.004,
      roughness: 0.24,
      metalness: 0.92,
      anisotropy: 0.45,
      clearcoat: 0.12,
      clearcoatRoughness: 0.26,
      envMapIntensity: 1.45,
    }),
    warmBronze: new THREE.MeshPhysicalMaterial({
      color: 0xb58d46,
      bumpMap: textures.brushedBrass.bumpMap,
      bumpScale: 0.005,
      roughness: 0.24,
      metalness: 0.92,
      anisotropy: 0.4,
      clearcoat: 0.1,
      clearcoatRoughness: 0.28,
      envMapIntensity: 1.45,
    }),
    carraraMarble: new THREE.MeshPhysicalMaterial({
      color: 0xf7f5f0,
      map: textures.carrara.map,
      bumpMap: textures.carrara.bumpMap,
      bumpScale: 0.009,
      roughness: 0.78, // Matte carved museum stone for bust & reliefs
      metalness: 0.0,
      clearcoat: 0.0,
      sheen: 0.08,
      sheenRoughness: 0.82,
      sheenColor: new THREE.Color(0xfffaf6),
      envMapIntensity: 0.5,
    }),
    carvedCreamStone: new THREE.MeshPhysicalMaterial({
      color: 0xf8f3eb,
      map: textures.creamStone.map,
      roughnessMap: textures.creamStone.roughnessMap,
      bumpMap: textures.creamStone.bumpMap,
      bumpScale: 0.012,
      roughness: 0.82,
      metalness: 0.0,
      clearcoat: 0.0,
      envMapIntensity: 0.46,
    }),
    sculptedAlabaster: new THREE.MeshPhysicalMaterial({
      color: 0xfdf9f4,
      map: textures.alabaster.map,
      roughnessMap: textures.alabaster.roughnessMap,
      bumpMap: textures.alabaster.bumpMap,
      bumpScale: 0.005,
      roughness: 0.32,
      metalness: 0.0,
      clearcoat: 0.24,
      clearcoatRoughness: 0.3,
      sheen: 0.24,
      sheenRoughness: 0.5,
      sheenColor: new THREE.Color(0xfff1e8),
      envMapIntensity: 0.82,
    }),
    glazedPorcelain: new THREE.MeshPhysicalMaterial({
      color: 0xfbf7f1,
      map: textures.alabaster.map,
      bumpMap: textures.alabaster.bumpMap,
      bumpScale: 0.002,
      roughness: 0.15,
      metalness: 0.0,
      clearcoat: 0.6,
      clearcoatRoughness: 0.12,
      reflectivity: 0.85,
      envMapIntensity: 1.2,
    }),
    museumGlass: new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.06,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.92,
      thickness: 0.05,
      ior: 1.5,
      transparent: isSoftwareGl,
      opacity: isSoftwareGl ? 0.22 : 1.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 0.92,
      depthWrite: false,
      envMapIntensity: 1.45,
    }),
    frostedGlass: new THREE.MeshPhysicalMaterial({
      color: 0xfffcf6,
      roughness: 0.14,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.84,
      transparent: isSoftwareGl,
      opacity: isSoftwareGl ? 0.34 : 1.0,
      ior: 1.5,
      thickness: 0.08,
      clearcoat: 0.65,
      depthWrite: false,
      envMapIntensity: 1.15,
    }),
    contactShadow: new THREE.MeshBasicMaterial({
      map: textures.contactShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    floorShadow: new THREE.MeshBasicMaterial({
      map: textures.floorShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    }),
    realShadowFloor: new THREE.ShadowMaterial({
      opacity: 0.32,
      color: 0x241d16,
      depthWrite: false,
    }),
  };
}

export const EXHIBIT_PLINTH_COLORS: Record<SectionId, number> = {
  'about-me': 0xf9d8e4, // Blush Pink
  'my-work': 0xcde8f5, // Sky Blue
  school: 0xf7f6b8, // Butter Yellow
  sidequests: 0xe5dcf7, // Lavender
  contact: 0xf7ddd0, // Soft Peach
};

/**
 * Helper to create a 5-point star Path (for rug cutouts) or Shape (for star inlays).
 */
function buildStarPath(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  rotation = 0,
  clockwise = true,
): THREE.Path {
  const path = new THREE.Path();
  for (let i = 0; i < 10; i++) {
    const idx = clockwise ? 9 - i : i;
    const r = idx % 2 === 0 ? outerR : innerR;
    const angle = (idx * Math.PI) / 5 - Math.PI / 2 + rotation;
    const x = cx + Math.cos(angle) * r;
    const y = cy + Math.sin(angle) * r;
    if (i === 0) path.moveTo(x, y);
    else path.lineTo(x, y);
  }
  path.closePath();
  return path;
}

function buildStarShape(outerR: number, innerR: number): THREE.Shape {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
}

function buildRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const hw = width / 2;
  const hh = height / 2;
  const r = Math.min(radius, hw * 0.9, hh * 0.9);
  const shape = new THREE.Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
  return shape;
}

/**
 * Creates a subtly chamfered/beveled architectural slab centered at origin.
 */
export function createBeveledBoxGeometry(
  width: number,
  height: number,
  depth: number,
  bevel = 0.02,
): THREE.ExtrudeGeometry {
  const b = Math.min(bevel, width * 0.18, height * 0.18, depth * 0.25);
  const w = Math.max(0.01, width - b * 2);
  const h = Math.max(0.01, height - b * 2);
  const d = Math.max(0.005, depth - b * 2);
  const r = Math.min(b * 0.65, w * 0.25, h * 0.25);

  const shape = buildRoundedRectShape(w, h, r);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 3,
    curveSegments: 6,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates a tactile matte-lacquer pedestal block with softly rounded vertical
 * corners (XZ plane) and clean top/bottom chamfered edges.
 */
function createRoundedPlinthGeometry(
  width: number,
  height: number,
  depth: number,
  cornerRadius = 0.13,
  bevel = 0.024,
): THREE.ExtrudeGeometry {
  const b = Math.min(bevel, width * 0.12, depth * 0.12, height * 0.18);
  const w = Math.max(0.05, width - b * 2);
  const d = Math.max(0.05, depth - b * 2);
  const h = Math.max(0.02, height - b * 2);
  const r = Math.min(cornerRadius, w * 0.28, d * 0.28);

  const shape = buildRoundedRectShape(w, d, r);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: h,
    bevelEnabled: true,
    bevelThickness: b,
    bevelSize: b,
    bevelSegments: 4,
    curveSegments: 10,
  });
  // Rotate so extrusion runs vertically along Y and rounded corners live on XZ
  geo.rotateX(-Math.PI / 2);
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates a tasteful museum-grade procedural oil painting or gallery etching
 * canvas texture for frames that do not yet have a custom photo `imageUrl` assigned.
 */
function createGalleryPaintingCanvasTexture(
  style: GalleryFallbackArtwork,
  maxAnisotropy: number,
  seedNum: number,
): THREE.CanvasTexture {
  const w = 512;
  const h = 512;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d')!;

  let seed = 1301 + seedNum * 977;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  if (style === 'pastoral-figures' || style === 'countryside-landscape') {
    // Classical warm golden-hour European landscape oil painting
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, style === 'pastoral-figures' ? '#A8B6B4' : '#B7C4C6');
    sky.addColorStop(0.55, '#DDD1B8');
    sky.addColorStop(1, '#E6CFA9');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Soft painterly clouds
    for (let i = 0; i < 18; i++) {
      const cx = rand() * w;
      const cy = 40 + rand() * (h * 0.34);
      const rx = 55 + rand() * 105;
      const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
      grad.addColorStop(0, 'rgba(248, 240, 224, 0.45)');
      grad.addColorStop(1, 'rgba(248, 240, 224, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h * 0.6);
    }

    // Distant ochre/sage hills
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58);
    for (let x = 0; x <= w; x += 24) {
      const y = h * 0.54 + Math.sin(x * 0.012 + seedNum) * 26 + Math.cos(x * 0.028) * 12;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = '#8B8D76';
    ctx.fill();

    // Midground meadow & sunlit earth
    const ground = ctx.createLinearGradient(0, h * 0.56, 0, h);
    ground.addColorStop(0, '#9E8D68');
    ground.addColorStop(0.45, '#6C6447');
    ground.addColorStop(1, '#3D3528');
    ctx.fillStyle = ground;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);

    // Painterly cypress/oak tree clusters
    const treeCount = style === 'pastoral-figures' ? 5 : 7;
    for (let t = 0; t < treeCount; t++) {
      const tx = (t < 2 ? 0.14 + t * 0.1 : 0.65 + (t - 2) * 0.09) * w;
      const ty = h * (0.44 + rand() * 0.14);
      const tr = 42 + rand() * 48;
      ctx.beginPath();
      ctx.arc(tx, ty, tr, 0, Math.PI * 2);
      ctx.fillStyle = t % 2 === 0 ? 'rgba(54, 58, 40, 0.86)' : 'rgba(78, 72, 46, 0.82)';
      ctx.fill();
    }

    // Warm sunlit terracotta/ochre accents (pastoral cottages or figures)
    if (style === 'pastoral-figures') {
      const figs = [
        { x: w * 0.36, y: h * 0.72, c: '#B45D44' },
        { x: w * 0.48, y: h * 0.74, c: '#DFC79E' },
        { x: w * 0.6, y: h * 0.71, c: '#6E7A82' },
      ];
      figs.forEach((f) => {
        ctx.fillStyle = f.c;
        ctx.beginPath();
        ctx.ellipse(f.x, f.y, 18, 42, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#D7B393';
        ctx.beginPath();
        ctx.arc(f.x, f.y - 48, 12, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      // Sunlit Tuscan/French stone farmhouse on horizon
      ctx.fillStyle = '#DFCDB2';
      ctx.fillRect(w * 0.44, h * 0.54, 58, 36);
      ctx.fillStyle = '#A96649';
      ctx.beginPath();
      ctx.moveTo(w * 0.43, h * 0.54);
      ctx.lineTo(w * 0.44 + 29, h * 0.49);
      ctx.lineTo(w * 0.44 + 62, h * 0.54);
      ctx.closePath();
      ctx.fill();
    }
  } else if (style === 'coastal-horizon') {
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
    sky.addColorStop(0, '#96A9B5');
    sky.addColorStop(0.55, '#CED6D3');
    sky.addColorStop(1, '#EAE0CC');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    const sea = ctx.createLinearGradient(0, h * 0.6, 0, h);
    sea.addColorStop(0, '#728992');
    sea.addColorStop(0.55, '#596F78');
    sea.addColorStop(1, '#3D4C52');
    ctx.fillStyle = sea;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);

    // Warm sunlit headland & reflection shimmer
    ctx.fillStyle = '#8F7E68';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.62);
    ctx.lineTo(w * 0.34, h * 0.55);
    ctx.lineTo(w * 0.46, h * 0.62);
    ctx.closePath();
    ctx.fill();

    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = 'rgba(246, 234, 210, 0.24)';
      ctx.fillRect(w * 0.42 + rand() * 140, h * 0.63 + i * 7, 26 + rand() * 44, 2.5);
    }
  } else if (style === 'still-life-vessel') {
    // Warm museum chiaroscuro still life on linen ground
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#E6DDD0');
    bg.addColorStop(1, '#C9BCA9');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#8C7A65';
    ctx.fillRect(0, h * 0.72, w, h * 0.28);

    // Sculptural ceramic vessel silhouette
    ctx.fillStyle = '#B87654';
    ctx.beginPath();
    ctx.ellipse(w * 0.46, h * 0.56, 72, 92, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(w * 0.46 - 24, h * 0.32, 48, 56);

    // Soft olive botanical sprigs rising from vessel
    ctx.strokeStyle = '#5B664C';
    ctx.lineWidth = 4;
    for (let s = 0; s < 5; s++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.46, h * 0.34);
      ctx.quadraticCurveTo(w * (0.35 + s * 0.08), h * 0.22, w * (0.28 + s * 0.12), h * 0.14);
      ctx.stroke();
    }
  } else {
    // Matted museum ink etching / botanical or architectural study on archival rag paper
    ctx.fillStyle = '#F2EBE0';
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = '#5C5044';
    ctx.fillStyle = '#6E6152';

    if (style === 'botanical-sketch') {
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.48, h * 0.84);
      ctx.bezierCurveTo(w * 0.44, h * 0.58, w * 0.55, h * 0.38, w * 0.5, h * 0.16);
      ctx.stroke();

      for (let i = 0; i < 8; i++) {
        const y = h * (0.24 + i * 0.072);
        const dir = i % 2 === 0 ? -1 : 1;
        ctx.save();
        ctx.translate(w * 0.49, y);
        ctx.rotate(dir * 0.52);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(104, 114, 88, 0.55)' : 'rgba(116, 102, 84, 0.45)';
        ctx.beginPath();
        ctx.ellipse(dir * 42, 0, 44, 15, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else {
      // Classical architectural arch / perspective elevation etching
      ctx.lineWidth = 2.6;
      ctx.strokeRect(w * 0.2, h * 0.22, w * 0.6, h * 0.6);
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.46, w * 0.17, Math.PI, 0, false);
      ctx.lineTo(w * 0.67, h * 0.82);
      ctx.moveTo(w * 0.33, h * 0.46);
      ctx.lineTo(w * 0.33, h * 0.82);
      ctx.stroke();

      // Fine sepia cross-hatching shadow lines
      ctx.strokeStyle = 'rgba(92, 80, 68, 0.28)';
      ctx.lineWidth = 1.4;
      for (let y = h * 0.26; y < h * 0.8; y += 10) {
        ctx.beginPath();
        ctx.moveTo(w * 0.22, y);
        ctx.lineTo(w * 0.31, y - 6);
        ctx.stroke();
      }
    }
  }

  // Subtle woven oil-canvas / archival paper grain overlay
  for (let i = 0; i < 1600; i++) {
    const px = rand() * w;
    const py = rand() * h;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 250, 240, 0.06)' : 'rgba(42, 34, 24, 0.05)';
    ctx.fillRect(px, py, 2.5, 2.5);
  }

  // Gentle museum varnish vignette
  const vig = ctx.createRadialGradient(w / 2, h / 2, w * 0.28, w / 2, h / 2, w * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(40, 30, 18, 0.18)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.min(maxAnisotropy, 8);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Helper: Builds a tall, deeply sculpted classical fluted pilaster with stepped plinth base,
 * carved recessed vertical flutes, torus necking collar, and overhanging Doric/Ionic capital.
 * Every tier casts and receives raking shadows for genuine architectural relief.
 */
function buildClassicalPilaster(
  height: number,
  width: number,
  mats: GalleryMaterials,
): THREE.Group {
  const group = new THREE.Group();

  // Heavy lower plinth block seated on floor
  const lowerPlinth = new THREE.Mesh(
    new RoundedBoxGeometry(width * 1.24, 0.24, 0.26, 2, 0.012),
    mats.moldingTrim,
  );
  lowerPlinth.position.y = 0.12;
  lowerPlinth.castShadow = true;
  lowerPlinth.receiveShadow = true;
  group.add(lowerPlinth);

  // Tall molded pedestal dado block
  const baseBlock = new THREE.Mesh(
    new RoundedBoxGeometry(width * 1.16, 0.72, 0.22, 2, 0.012),
    mats.moldingTrim,
  );
  baseBlock.position.y = 0.58;
  baseBlock.castShadow = true;
  baseBlock.receiveShadow = true;
  group.add(baseBlock);

  // Recessed shadow panel on front of pilaster pedestal (cleanly proud of baseBlock front z=0.11)
  const baseInset = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.74, 0.44, 0.016),
    mats.wainscotRecess,
  );
  baseInset.position.set(0, 0.58, 0.118);
  baseInset.receiveShadow = true;
  group.add(baseInset);

  // Overhanging pedestal cap / Attic torus base molding
  const baseCap = new THREE.Mesh(
    new RoundedBoxGeometry(width * 1.28, 0.085, 0.28, 2, 0.014),
    mats.moldingTrim,
  );
  baseCap.position.y = 0.97;
  baseCap.castShadow = true;
  baseCap.receiveShadow = true;
  group.add(baseCap);

  // Main pilaster shaft backing
  const shaftH = height - 1.5;
  const shaftCenterY = 1.02 + shaftH / 2;
  const shaft = new THREE.Mesh(
    new RoundedBoxGeometry(width, shaftH, 0.16, 2, 0.01),
    mats.moldingTrim,
  );
  shaft.position.y = shaftCenterY;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  group.add(shaft);

  // Recessed dark-shaded flute channels + raised fillet ridges (clean Z separation from shaft z=0.08)
  const fluteCount = 4;
  const usableW = width * 0.78;
  const flutePitch = usableW / fluteCount;
  for (let i = 0; i < fluteCount; i++) {
    const fx = -usableW / 2 + flutePitch * (i + 0.5);
    const channel = new THREE.Mesh(
      new THREE.BoxGeometry(flutePitch * 0.54, shaftH - 0.22, 0.014),
      mats.wainscotRecess,
    );
    channel.position.set(fx, shaftCenterY, 0.087);
    channel.receiveShadow = true;
    group.add(channel);
  }
  for (let i = 0; i <= fluteCount; i++) {
    const rx = -usableW / 2 + flutePitch * i;
    const ridge = new THREE.Mesh(
      new RoundedBoxGeometry(flutePitch * 0.26, shaftH - 0.18, 0.036, 2, 0.006),
      mats.moldingTrim,
    );
    ridge.position.set(rx, shaftCenterY, 0.098);
    ridge.castShadow = true;
    ridge.receiveShadow = true;
    group.add(ridge);
  }

  // Carved astragal necking band beneath capital
  const neckBand = new THREE.Mesh(
    new RoundedBoxGeometry(width * 1.12, 0.055, 0.22, 2, 0.01),
    mats.moldingTrim,
  );
  neckBand.position.y = height - 0.52;
  neckBand.castShadow = true;
  neckBand.receiveShadow = true;
  group.add(neckBand);

  // Stepped overhanging Classical capital meeting the crown cornice
  const capLower = new THREE.Mesh(
    new RoundedBoxGeometry(width * 1.2, 0.11, 0.26, 2, 0.012),
    mats.moldingTrim,
  );
  capLower.position.y = height - 0.43;
  capLower.castShadow = true;
  capLower.receiveShadow = true;
  group.add(capLower);

  const capUpper = new THREE.Mesh(
    new RoundedBoxGeometry(width * 1.38, 0.15, 0.32, 2, 0.014),
    mats.moldingTrim,
  );
  capUpper.position.y = height - 0.3;
  capUpper.castShadow = true;
  capUpper.receiveShadow = true;
  group.add(capUpper);

  return group;
}

/**
 * Helper: Builds continuous classical baseboard, recessed wainscot paneling, projecting dado rail,
 * multi-stepped crown cornice, and soft architectural ambient occlusion strips along a wall.
 */
function buildWallMoldingRun(
  length: number,
  wallHeight: number,
  wallHalfDepth: number,
  mats: GalleryMaterials,
  wainscotBays = 3,
): THREE.Group {
  const g = new THREE.Group();
  const zFront = wallHalfDepth;

  // Floor-to-wall contact ambient occlusion strip (cleanly above parquet y=0, outside rug footprint)
  const floorAo = new THREE.Mesh(new THREE.PlaneGeometry(length, 0.46), mats.archAo);
  floorAo.rotation.x = -Math.PI / 2;
  floorAo.position.set(0, 0.012, zFront + 0.27);
  floorAo.renderOrder = 1;
  g.add(floorAo);

  // Tall stepped classical baseboard
  const baseboard = new THREE.Mesh(
    new THREE.BoxGeometry(length, 0.2, 0.075),
    mats.moldingTrim,
  );
  baseboard.position.set(0, 0.1, zFront + 0.038);
  baseboard.castShadow = true;
  baseboard.receiveShadow = true;
  g.add(baseboard);

  const baseCapLip = new THREE.Mesh(
    new THREE.BoxGeometry(length, 0.032, 0.095),
    mats.moldingTrim,
  );
  baseCapLip.position.set(0, 0.216, zFront + 0.048);
  baseCapLip.castShadow = true;
  baseCapLip.receiveShadow = true;
  g.add(baseCapLip);

  // Projecting dado / chair rail at y = 0.98 with underside shadow AO strip
  const chairRail = new THREE.Mesh(
    new THREE.BoxGeometry(length, 0.072, 0.095),
    mats.moldingTrim,
  );
  chairRail.position.set(0, 0.98, zFront + 0.048);
  chairRail.castShadow = true;
  chairRail.receiveShadow = true;
  g.add(chairRail);

  const dadoAo = new THREE.Mesh(new THREE.PlaneGeometry(length, 0.16), mats.archAo);
  dadoAo.rotation.z = Math.PI; // Dark edge hugs underside of dado rail
  dadoAo.position.set(0, 0.865, zFront + 0.016);
  dadoAo.renderOrder = 1;
  g.add(dadoAo);

  // Recessed wainscot panels with protruding beveled border frames
  const bayW = length / Math.max(1, wainscotBays);
  for (let b = 0; b < wainscotBays; b++) {
    const cx = -length / 2 + bayW * (b + 0.5);
    const pw = Math.max(0.4, bayW - 0.34);
    const ph = 0.52;
    const py = 0.57;
    const trimDepth = 0.036;
    const trimT = 0.034;

    // Shaded inner wainscot panel slab cleanly proud of wall (zero Z-fight with wall or dadoAo)
    const innerPanel = new THREE.Mesh(
      new THREE.BoxGeometry(pw - trimT * 1.4, ph - trimT * 1.4, 0.012),
      mats.wainscotRecess,
    );
    innerPanel.position.set(cx, py, zFront + 0.006);
    innerPanel.receiveShadow = true;
    g.add(innerPanel);

    const topBar = new THREE.Mesh(new THREE.BoxGeometry(pw, trimT, trimDepth), mats.moldingTrim);
    topBar.position.set(cx, py + ph / 2, zFront + trimDepth / 2);
    topBar.castShadow = true;
    topBar.receiveShadow = true;
    g.add(topBar);

    const botBar = new THREE.Mesh(new THREE.BoxGeometry(pw, trimT, trimDepth), mats.moldingTrim);
    botBar.position.set(cx, py - ph / 2, zFront + trimDepth / 2);
    botBar.castShadow = true;
    botBar.receiveShadow = true;
    g.add(botBar);

    const leftBar = new THREE.Mesh(new THREE.BoxGeometry(trimT, ph, trimDepth), mats.moldingTrim);
    leftBar.position.set(cx - pw / 2, py, zFront + trimDepth / 2);
    leftBar.castShadow = true;
    leftBar.receiveShadow = true;
    g.add(leftBar);

    const rightBar = new THREE.Mesh(new THREE.BoxGeometry(trimT, ph, trimDepth), mats.moldingTrim);
    rightBar.position.set(cx + pw / 2, py, zFront + trimDepth / 2);
    rightBar.castShadow = true;
    rightBar.receiveShadow = true;
    g.add(rightBar);
  }

  // Deep overhanging classical crown cornice & frieze with underside architectural AO gradient
  const corniceAo = new THREE.Mesh(new THREE.PlaneGeometry(length, 0.62), mats.archAo);
  corniceAo.rotation.z = Math.PI; // Dark shadow band tucked right beneath crown cornice
  corniceAo.position.set(0, wallHeight - 0.66, zFront + 0.016);
  corniceAo.renderOrder = 1;
  g.add(corniceAo);

  const friezeRail = new THREE.Mesh(
    new THREE.BoxGeometry(length, 0.068, 0.11),
    mats.moldingTrim,
  );
  friezeRail.position.set(0, wallHeight - 0.56, zFront + 0.055);
  friezeRail.castShadow = true;
  friezeRail.receiveShadow = true;
  g.add(friezeRail);

  const corniceMid = new THREE.Mesh(
    new THREE.BoxGeometry(length, 0.15, 0.22),
    mats.moldingTrim,
  );
  corniceMid.position.set(0, wallHeight - 0.25, zFront + 0.11);
  corniceMid.castShadow = true;
  corniceMid.receiveShadow = true;
  g.add(corniceMid);

  const corniceTop = new THREE.Mesh(
    new THREE.BoxGeometry(length, 0.17, 0.34),
    mats.moldingTrim,
  );
  corniceTop.position.set(0, wallHeight - 0.085, zFront + 0.17);
  corniceTop.castShadow = true;
  corniceTop.receiveShadow = true;
  g.add(corniceTop);

  return g;
}

interface QueuedFrameTextureJob {
  thumbUrl: string | null;
  fallbackUrl: string;
  artW: number;
  artH: number;
  artMat: THREE.MeshStandardMaterial;
  fallbackTex: THREE.CanvasTexture | null;
  isDeferred: boolean;
  attempts: number;
}

/**
 * Maps `/assets/aistudio/<file>.<ext>` to its lightweight 512px WebP 3D wall texture
 * (`/assets/aistudio/thumbs/<file>.webp`), while keeping the full-res URL for zoom inspection.
 */
function toWallThumbUrl(url: string): string | null {
  if (!url.startsWith('/assets/aistudio/') || url.startsWith('/assets/aistudio/thumbs/')) {
    return null;
  }
  const fileName = url.slice('/assets/aistudio/'.length);
  const dotIdx = fileName.lastIndexOf('.');
  if (dotIdx <= 0) return null;
  return `/assets/aistudio/thumbs/${fileName.slice(0, dotIdx)}.webp`;
}

/**
 * Rate-limit-safe, concurrency-bounded Three.js texture queue.
 * Prevents bursting 34 simultaneous HTTP requests on mount (which can trigger proxy
 * rate limits / HTTP 429s) by loading max 3 textures at a time with gentle pacing,
 * automatic retry backoff, and immediate promotion when stepping into the Salon Wall.
 */
class GalleryTextureQueue {
  private readonly loader: THREE.TextureLoader;
  private readonly maxAnisotropy: number;
  private readonly isDisposed: () => boolean;
  private readonly maxConcurrent = 3;
  private readonly pacingMs = 35;

  private activeCount = 0;
  private priorityQueue: QueuedFrameTextureJob[] = [];
  private deferredQueue: QueuedFrameTextureJob[] = [];
  private deferredUnlocked = false;
  private timers = new Set<number>();

  constructor(maxAnisotropy: number, isDisposed: () => boolean) {
    THREE.Cache.enabled = true;
    this.loader = new THREE.TextureLoader();
    this.maxAnisotropy = maxAnisotropy;
    this.isDisposed = isDisposed;
  }

  enqueue(job: QueuedFrameTextureJob) {
    if (job.isDeferred && !this.deferredUnlocked) {
      this.deferredQueue.push(job);
    } else {
      this.priorityQueue.push(job);
    }
    this.pump();
  }

  /** Immediately promote all inner Salon Wall textures when the visitor steps inside. */
  prioritizeDeferred() {
    if (this.deferredUnlocked) return;
    this.deferredUnlocked = true;
    if (this.deferredQueue.length > 0) {
      this.priorityQueue.unshift(...this.deferredQueue);
      this.deferredQueue = [];
    }
    this.pump();
  }

  cancelAll() {
    this.priorityQueue = [];
    this.deferredQueue = [];
    this.timers.forEach((id) => window.clearTimeout(id));
    this.timers.clear();
  }

  private schedule(fn: () => void, delayMs: number) {
    const id = window.setTimeout(() => {
      this.timers.delete(id);
      if (!this.isDisposed()) fn();
    }, delayMs);
    this.timers.add(id);
  }

  private pump() {
    if (this.isDisposed()) return;

    while (this.activeCount < this.maxConcurrent) {
      const next = this.priorityQueue.shift();
      if (!next) {
        // Once all primary visible frames finish, gently trickle deferred Salon Wall frames
        if (this.activeCount === 0 && !this.deferredUnlocked && this.deferredQueue.length > 0) {
          this.schedule(() => {
            if (this.isDisposed() || this.deferredUnlocked) return;
            this.deferredUnlocked = true;
            this.priorityQueue.push(...this.deferredQueue);
            this.deferredQueue = [];
            this.pump();
          }, 350);
        }
        return;
      }

      this.activeCount++;
      this.runJob(next);
    }
  }

  private runJob(job: QueuedFrameTextureJob) {
    const urlToLoad = job.thumbUrl ?? job.fallbackUrl;

    this.loader.load(
      urlToLoad,
      (tex) => {
        if (this.isDisposed()) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(this.maxAnisotropy, 8);
        // Clean center-crop aspect fit so photos never distort inside portrait/landscape frames
        const img = tex.image as { width?: number; height?: number } | undefined;
        if (img?.width && img?.height) {
          const imgAspect = img.width / img.height;
          const frameAspect = job.artW / job.artH;
          if (imgAspect > frameAspect) {
            const repeatX = frameAspect / imgAspect;
            tex.repeat.set(repeatX, 1);
            tex.offset.set((1 - repeatX) / 2, 0);
          } else {
            const repeatY = imgAspect / frameAspect;
            tex.repeat.set(1, repeatY);
            tex.offset.set(0, (1 - repeatY) / 2);
          }
        }
        job.fallbackTex?.dispose();
        job.artMat.color.setHex(0xffffff);
        job.artMat.map = tex;
        job.artMat.needsUpdate = true;
        this.finishSlot();
      },
      undefined,
      () => {
        if (this.isDisposed()) return;
        // If lightweight thumb failed, fall back to full-res URL; otherwise retry with backoff
        if (job.thumbUrl) {
          job.thumbUrl = null;
          this.schedule(() => {
            this.priorityQueue.push(job);
            this.pump();
          }, 250);
        } else if (job.attempts < 2) {
          job.attempts++;
          const backoffMs = job.attempts === 1 ? 650 : 1800;
          this.schedule(() => {
            this.priorityQueue.push(job);
            this.pump();
          }, backoffMs);
        }
        this.finishSlot();
      },
    );
  }

  private finishSlot() {
    this.activeCount = Math.max(0, this.activeCount - 1);
    if (this.priorityQueue.length > 0 || (this.activeCount === 0 && this.deferredQueue.length > 0)) {
      this.schedule(() => this.pump(), this.pacingMs);
    }
  }
}

/**
 * Builds a deeply sculpted museum picture frame (multi-tier ornate gilded, waxed walnut
 * with gilded inner slip, champagne-matted, or antique bronze) with recessed artwork rabbet,
 * subtle museum glazing reflection, and angled wall contact shadow.
 */
function buildSalonPictureFrame(
  frame: GalleryWallFrame,
  index: number,
  portraitUrl: string,
  mats: GalleryMaterials,
  textureQueue: GalleryTextureQueue,
  maxAnisotropy: number,
  frameHitMeshes: THREE.Mesh[],
  isDeferredLoad: boolean,
): THREE.Group {
  const group = new THREE.Group();
  group.name = `gallery-frame-${frame.id}`;
  group.userData.frameId = frame.id;

  const isGilded = frame.frameStyle === 'gilded-ornate';
  const isWalnut = frame.frameStyle === 'walnut-gold';
  const isBronze = frame.frameStyle === 'antique-bronze';

  const borderW = isGilded ? 0.092 : isWalnut ? 0.074 : 0.048;
  const frameD = isGilded ? 0.096 : isWalnut ? 0.082 : 0.054;
  const outerW = frame.width + borderW * 2;
  const outerH = frame.height + borderW * 2;

  const outerMat = isGilded
    ? mats.gildedFrame
    : isWalnut
      ? mats.walnutFrame
      : isBronze
        ? mats.charcoalBronze
        : mats.gildedFrame;

  // Crisp angled wall contact drop-shadow offset down-right to match left-front raking sunlight
  const dropShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(outerW + 0.16, outerH + 0.16),
    mats.contactShadow,
  );
  dropShadow.position.set(0.036, -0.044, 0.008);
  dropShadow.renderOrder = 1;
  group.add(dropShadow);

  // Outer carved stepped molding rails (deep 3D shadow-casting perimeter)
  const topRail = new THREE.Mesh(
    new RoundedBoxGeometry(outerW, borderW, frameD, 2, 0.012),
    outerMat,
  );
  topRail.position.set(0, frame.height / 2 + borderW / 2, frameD / 2);
  topRail.castShadow = true;
  topRail.receiveShadow = true;
  group.add(topRail);

  const botRail = new THREE.Mesh(
    new RoundedBoxGeometry(outerW, borderW, frameD, 2, 0.012),
    outerMat,
  );
  botRail.position.set(0, -(frame.height / 2 + borderW / 2), frameD / 2);
  botRail.castShadow = true;
  botRail.receiveShadow = true;
  group.add(botRail);

  const leftRail = new THREE.Mesh(
    new RoundedBoxGeometry(borderW, frame.height, frameD, 2, 0.012),
    outerMat,
  );
  leftRail.position.set(-(frame.width / 2 + borderW / 2), 0, frameD / 2);
  leftRail.castShadow = true;
  leftRail.receiveShadow = true;
  group.add(leftRail);

  const rightRail = new THREE.Mesh(
    new RoundedBoxGeometry(borderW, frame.height, frameD, 2, 0.012),
    outerMat,
  );
  rightRail.position.set(frame.width / 2 + borderW / 2, 0, frameD / 2);
  rightRail.castShadow = true;
  rightRail.receiveShadow = true;
  group.add(rightRail);

  // Secondary projecting ogee crest fillet along outer edge of ornate gilded frames
  if (isGilded) {
    const crestT = 0.024;
    const crestZ = frameD + 0.008;
    const crestTop = new THREE.Mesh(
      new RoundedBoxGeometry(outerW - 0.016, crestT, 0.022, 2, 0.006),
      mats.brushedBrass,
    );
    crestTop.position.set(0, frame.height / 2 + borderW * 0.72, crestZ);
    crestTop.castShadow = true;
    group.add(crestTop);

    const crestBot = new THREE.Mesh(
      new RoundedBoxGeometry(outerW - 0.016, crestT, 0.022, 2, 0.006),
      mats.brushedBrass,
    );
    crestBot.position.set(0, -(frame.height / 2 + borderW * 0.72), crestZ);
    crestBot.castShadow = true;
    group.add(crestBot);

    const crestLeft = new THREE.Mesh(
      new RoundedBoxGeometry(crestT, outerH - 0.016, 0.022, 2, 0.006),
      mats.brushedBrass,
    );
    crestLeft.position.set(-(frame.width / 2 + borderW * 0.72), 0, crestZ);
    crestLeft.castShadow = true;
    group.add(crestLeft);

    const crestRight = new THREE.Mesh(
      new RoundedBoxGeometry(crestT, outerH - 0.016, 0.022, 2, 0.006),
      mats.brushedBrass,
    );
    crestRight.position.set(frame.width / 2 + borderW * 0.72, 0, crestZ);
    crestRight.castShadow = true;
    group.add(crestRight);
  }

  // Inner gilded sight-edge slip liner creating authentic recessed canvas rabbet
  if (isGilded || isWalnut) {
    const lipT = 0.026;
    const lipD = frameD * 0.62;
    const lipMat = isWalnut ? mats.gildedFrame : mats.brushedBrass;

    const topLip = new THREE.Mesh(new THREE.BoxGeometry(frame.width, lipT, lipD), lipMat);
    topLip.position.set(0, frame.height / 2 - lipT / 2, lipD / 2);
    topLip.castShadow = true;
    group.add(topLip);

    const botLip = new THREE.Mesh(new THREE.BoxGeometry(frame.width, lipT, lipD), lipMat);
    botLip.position.set(0, -(frame.height / 2 - lipT / 2), lipD / 2);
    group.add(botLip);

    const leftLip = new THREE.Mesh(new THREE.BoxGeometry(lipT, frame.height, lipD), lipMat);
    leftLip.position.set(-(frame.width / 2 - lipT / 2), 0, lipD / 2);
    leftLip.castShadow = true;
    group.add(leftLip);

    const rightLip = new THREE.Mesh(new THREE.BoxGeometry(lipT, frame.height, lipD), lipMat);
    rightLip.position.set(frame.width / 2 - lipT / 2, 0, lipD / 2);
    group.add(rightLip);
  }

  // Archival backing / optional wide museum cotton mat board (cleanly spaced depth layers)
  const backing = new THREE.Mesh(
    new THREE.PlaneGeometry(frame.width + 0.01, frame.height + 0.01),
    new THREE.MeshStandardMaterial({
      color: 0xece3d5,
      roughness: 0.92,
      metalness: 0.0,
    }),
  );
  backing.position.z = 0.022;
  backing.receiveShadow = true;
  group.add(backing);

  const matMargin = frame.hasMat ? Math.min(frame.width, frame.height) * 0.16 : 0.024;
  const artW = Math.max(0.2, frame.width - matMargin * 2);
  const artH = Math.max(0.2, frame.height - matMargin * 2);

  // Recessed mat window bevel border cleanly separated from backing (6mm) and art (7mm)
  if (frame.hasMat) {
    const bevelRim = new THREE.Mesh(
      new THREE.PlaneGeometry(artW + 0.018, artH + 0.018),
      new THREE.MeshStandardMaterial({
        color: 0xc8bba8,
        roughness: 0.9,
        metalness: 0.0,
      }),
    );
    bevelRim.position.z = 0.028;
    group.add(bevelRim);
  }

  const resolvedUrl =
    frame.imageUrl ?? (frame.id === 'back-center-portrait' ? portraitUrl : undefined);

  // Skip generating 34 heavy 512x512 procedural canvases on startup when a real photo URL is present;
  // show a quiet warm-linen ground until the lightweight WebP texture streams in.
  const fallbackTex = resolvedUrl
    ? null
    : createGalleryPaintingCanvasTexture(frame.fallbackArt, maxAnisotropy, index + 1);

  const artMat = new THREE.MeshStandardMaterial({
    color: resolvedUrl ? 0xe7dfd1 : 0xffffff,
    map: fallbackTex,
    roughness: frame.hasMat ? 0.78 : 0.56,
    metalness: 0.02,
    envMapIntensity: frame.hasMat ? 0.35 : 0.52,
  });

  if (resolvedUrl) {
    textureQueue.enqueue({
      thumbUrl: toWallThumbUrl(resolvedUrl),
      fallbackUrl: resolvedUrl,
      artW,
      artH,
      artMat,
      fallbackTex,
      isDeferred: isDeferredLoad,
      attempts: 0,
    });
  }

  const artPlane = new THREE.Mesh(new THREE.PlaneGeometry(artW, artH), artMat);
  artPlane.position.z = 0.035;
  artPlane.receiveShadow = true;
  const frameUserData = {
    frameId: frame.id,
    slotLabel: frame.slotLabel,
    imageUrl: resolvedUrl,
    isSalonWall: frame.wall === 'rear-alcove',
    artWidth: artW,
    artHeight: artH,
  };
  artPlane.userData = frameUserData;
  group.add(artPlane);

  if (resolvedUrl) {
    // Generous full-frame touch/pointer hit plane covering outer molding + mat + artwork
    const hitPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(outerW + 0.06, outerH + 0.06),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        colorWrite: false,
      }),
    );
    hitPlane.position.z = frameD + 0.012;
    hitPlane.userData = frameUserData;
    group.add(hitPlane);
    frameHitMeshes.push(hitPlane);
  }

  // Subtle museum conservation glazing reflection plane cleanly proud of artwork
  if (frame.hasMat) {
    const glazing = new THREE.Mesh(
      new THREE.PlaneGeometry(frame.width - 0.02, frame.height - 0.02),
      new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        roughness: 0.08,
        metalness: 0.0,
        transparent: true,
        opacity: 0.065,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        depthWrite: false,
        envMapIntensity: 1.0,
      }),
    );
    glazing.position.z = 0.048;
    glazing.renderOrder = 2;
    group.add(glazing);
  }

  return group;
}

/**
 * Builds the sunlit European fine-art museum salon shell featuring:
 * - Warm honey-oak French chevron parquet wood flooring
 * - Soft cream woven rounded rug with crisp star-cutout inlays
 * - Classical plaster walls with wainscoting, dado rails, fluted pilasters & crown moldings
 * - Open classical gallery archway leading into a sunlit secondary rear chamber
 * - 14 configurable salon picture frames ready for easy photo swaps
 */
export interface GalleryRoomBuildResult {
  room: THREE.Group;
  salonPortalHitProxy: THREE.Mesh;
  salonPortalAnchor: THREE.Vector3;
  frameHitMeshes: THREE.Mesh[];
  wallOccluderMeshes: THREE.Mesh[];
  prioritizeSalonWall: () => void;
  cancelPendingLoads: () => void;
}

export function createGalleryRoom(
  mats: GalleryMaterials,
  portraitUrl: string,
  maxAnisotropy: number,
  isDisposed: () => boolean = () => false,
): GalleryRoomBuildResult {
  const room = new THREE.Group();
  const wallH = 5.35;
  const textureQueue = new GalleryTextureQueue(maxAnisotropy, isDisposed);
  const frameHitMeshes: THREE.Mesh[] = [];

  // 1. Wide sunlit honey-oak French chevron parquet wood floor (receives real shadows directly; no overlapping shadowCatcher)
  const floor = new THREE.Mesh(new THREE.CircleGeometry(20, 72), mats.parquetFloor);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  room.add(floor);

  // 2. Plush hand-tufted wool boucle rounded rug centered under the 5-exhibit crescent with sculpted star inlays
  const rugGroup = new THREE.Group();
  rugGroup.position.set(0, 0, -0.45);

  const rugW = 10.5;
  const rugD = 6.2;

  // Soft under-rug perimeter floor contact shadow so the plush wool lifts cleanly off the oak parquet
  const rugShadowOuter = buildRoundedRectShape(rugW + 0.22, rugD + 0.22, 2.02);
  const rugShadowGeo = new THREE.ShapeGeometry(rugShadowOuter, 32);
  rugShadowGeo.rotateX(-Math.PI / 2);
  const rugUnderShadow = new THREE.Mesh(
    rugShadowGeo,
    new THREE.MeshBasicMaterial({
      color: 0x2c2218,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
    }),
  );
  rugUnderShadow.position.y = 0.002;
  rugGroup.add(rugUnderShadow);

  const rugShape = buildRoundedRectShape(rugW, rugD, 1.9);

  // Crisp centered sky-blue star cutout + subtle companion pastel star inlays (zero plinth overlap)
  const rugStarCutouts: {
    x: number;
    y: number;
    outerR: number;
    innerR: number;
    rot: number;
    color: number;
  }[] = [
    { x: 0.0, y: -0.72, outerR: 0.52, innerR: 0.22, rot: 0, color: 0xcde8f5 }, // Hero center sky-blue star
    { x: -1.65, y: -1.55, outerR: 0.34, innerR: 0.145, rot: 0.22, color: 0xf9d8e4 }, // Subtle blush accent
    { x: 1.65, y: -1.55, outerR: 0.34, innerR: 0.145, rot: -0.22, color: 0xf7f6b8 }, // Subtle butter accent
    { x: -0.92, y: 0.52, outerR: 0.28, innerR: 0.12, rot: -0.18, color: 0xe5dcf7 }, // Subtle lavender accent
    { x: 1.05, y: 0.45, outerR: 0.28, innerR: 0.12, rot: 0.18, color: 0xf7ddd0 }, // Subtle peach accent
  ];

  rugStarCutouts.forEach((star) => {
    rugShape.holes.push(buildStarPath(star.x, star.y, star.outerR, star.innerR, star.rot, true));
  });

  // Thick pillowed wool pile extrusion (3.8cm total depth with 4-segment softly rounded wool edge bevel)
  const rugGeo = new THREE.ExtrudeGeometry(rugShape, {
    depth: 0.022,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.026,
    bevelSegments: 4,
    curveSegments: 32,
  });
  rugGeo.rotateX(-Math.PI / 2);
  rugGeo.computeVertexNormals();

  const rugMesh = new THREE.Mesh(rugGeo, mats.wovenRug);
  // Bottom rests flush on oak floor (y=0.002), tufted pile top sits at y=0.040
  rugMesh.position.y = 0.01;
  rugMesh.receiveShadow = true;
  rugGroup.add(rugMesh);

  // Raised 3D braided wool perimeter welt framing the rug edge
  const borderOuter = buildRoundedRectShape(rugW - 0.2, rugD - 0.2, 1.82);
  const borderInner = buildRoundedRectShape(rugW - 0.34, rugD - 0.34, 1.74);
  borderOuter.holes.push(borderInner);
  const rugBorderGeo = new THREE.ExtrudeGeometry(borderOuter, {
    depth: 0.01,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 32,
  });
  rugBorderGeo.rotateX(-Math.PI / 2);
  rugBorderGeo.computeVertexNormals();

  const rugBorderMat = mats.wovenRug.clone();
  rugBorderMat.color = new THREE.Color(0xd9ccb8);
  rugBorderMat.bumpScale = 0.095;
  const rugBorder = new THREE.Mesh(rugBorderGeo, rugBorderMat);
  rugBorder.position.y = 0.032;
  rugBorder.receiveShadow = true;
  rugGroup.add(rugBorder);

  // Sculpted, hand-tufted 3D wool star inlays slightly recessed inside each carved pile cutout
  rugStarCutouts.forEach((star) => {
    const inlayShape = buildStarShape(star.outerR * 1.05, star.innerR * 1.05);
    const inlayGeo = new THREE.ExtrudeGeometry(inlayShape, {
      depth: 0.016,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.009,
      bevelSegments: 3,
      curveSegments: 8,
    });
    inlayGeo.rotateX(-Math.PI / 2);
    inlayGeo.computeVertexNormals();

    const starMat = mats.wovenRug.clone();
    starMat.color = new THREE.Color(star.color);
    starMat.bumpScale = 0.078;
    starMat.sheen = 0.72;
    starMat.sheenColor = new THREE.Color(star.color).lerp(new THREE.Color(0xffffff), 0.55);

    const inlayMesh = new THREE.Mesh(inlayGeo, starMat);
    // Seated 7mm recessed beneath the surrounding cream wool pile (top at y=0.033 vs cream y=0.040)
    inlayMesh.position.set(star.x, 0.012, -star.y);
    inlayMesh.rotation.y = star.rot;
    inlayMesh.receiveShadow = true;
    rugGroup.add(inlayMesh);
  });

  room.add(rugGroup);

  // 3. BACK GALLERY WALL WITH GRAND CLASSICAL ARCHWAY PORTAL (z = -5.4, front face at z = -5.22)
  const backWallZ = -5.4;
  const wallDepth = 0.36;
  const backFrontZ = backWallZ + wallDepth / 2; // -5.22

  const portalCenterX = 1.65;
  const portalW = 2.5;
  const portalH = 3.95;

  // Left-to-center solid bay: x = -6.2 to +0.40 (width 6.60, center -2.90)
  const backLeftBay = new THREE.Mesh(
    new THREE.BoxGeometry(6.6, wallH, wallDepth),
    mats.warmPlaster,
  );
  backLeftBay.position.set(-2.9, wallH / 2, backWallZ);
  backLeftBay.receiveShadow = true;
  room.add(backLeftBay);

  const backLeftMolding = buildWallMoldingRun(6.6, wallH, wallDepth / 2, mats, 4);
  backLeftMolding.position.set(-2.9, 0, backWallZ);
  room.add(backLeftMolding);

  // Right solid bay: x = +2.90 to +6.2 (width 3.30, center +4.55)
  const backRightBay = new THREE.Mesh(
    new THREE.BoxGeometry(3.3, wallH, wallDepth),
    mats.warmPlaster,
  );
  backRightBay.position.set(4.55, wallH / 2, backWallZ);
  backRightBay.receiveShadow = true;
  room.add(backRightBay);

  const backRightMolding = buildWallMoldingRun(3.3, wallH, wallDepth / 2, mats, 2);
  backRightMolding.position.set(4.55, 0, backWallZ);
  room.add(backRightMolding);

  // Upper spandrel / lintel wall above the open grand salon doorway (x = +0.40 to +2.90)
  const lintelH = wallH - portalH;
  const portalLintel = new THREE.Mesh(
    new THREE.BoxGeometry(portalW, lintelH, wallDepth),
    mats.warmPlaster,
  );
  portalLintel.position.set(portalCenterX, portalH + lintelH / 2, backWallZ);
  portalLintel.receiveShadow = true;
  room.add(portalLintel);

  // Crown cornice bridging seamlessly across the doorway lintel
  const portalCornice = new THREE.Mesh(
    new THREE.BoxGeometry(portalW, 0.17, 0.34),
    mats.moldingTrim,
  );
  portalCornice.position.set(portalCenterX, wallH - 0.085, backFrontZ + 0.17);
  portalCornice.castShadow = true;
  portalCornice.receiveShadow = true;
  room.add(portalCornice);

  const portalCorniceMid = new THREE.Mesh(
    new THREE.BoxGeometry(portalW, 0.15, 0.22),
    mats.moldingTrim,
  );
  portalCorniceMid.position.set(portalCenterX, wallH - 0.25, backFrontZ + 0.11);
  portalCorniceMid.castShadow = true;
  portalCorniceMid.receiveShadow = true;
  room.add(portalCorniceMid);

  const portalFriezeRail = new THREE.Mesh(
    new THREE.BoxGeometry(portalW, 0.068, 0.11),
    mats.moldingTrim,
  );
  portalFriezeRail.position.set(portalCenterX, wallH - 0.56, backFrontZ + 0.055);
  portalFriezeRail.castShadow = true;
  portalFriezeRail.receiveShadow = true;
  room.add(portalFriezeRail);

  // Classical deeply-recessed doorway casing & stepped pediment header framing the open rear portal
  const portalDepth = wallDepth + 0.24;
  [-portalW / 2, portalW / 2].forEach((dx) => {
    const jamb = new THREE.Mesh(
      new RoundedBoxGeometry(0.18, portalH, portalDepth, 2, 0.014),
      mats.moldingTrim,
    );
    jamb.position.set(portalCenterX + dx, portalH / 2, backWallZ - 0.04);
    jamb.castShadow = true;
    jamb.receiveShadow = true;
    room.add(jamb);
  });

  const portalSoffit = new THREE.Mesh(
    new THREE.BoxGeometry(portalW - 0.18, 0.08, portalDepth),
    mats.wainscotRecess,
  );
  portalSoffit.position.set(portalCenterX, portalH - 0.04, backWallZ - 0.04);
  portalSoffit.receiveShadow = true;
  room.add(portalSoffit);

  const portalHeader = new THREE.Mesh(
    new RoundedBoxGeometry(portalW + 0.48, 0.18, portalDepth + 0.08, 2, 0.014),
    mats.moldingTrim,
  );
  portalHeader.position.set(portalCenterX, portalH + 0.09, backWallZ - 0.02);
  portalHeader.castShadow = true;
  portalHeader.receiveShadow = true;
  room.add(portalHeader);

  const portalPedimentCap = new THREE.Mesh(
    new RoundedBoxGeometry(portalW + 0.68, 0.1, portalDepth + 0.18, 2, 0.014),
    mats.moldingTrim,
  );
  portalPedimentCap.position.set(portalCenterX, portalH + 0.22, backWallZ + 0.02);
  portalPedimentCap.castShadow = true;
  portalPedimentCap.receiveShadow = true;
  room.add(portalPedimentCap);

  // Subtle brushed-brass threshold inlay marking the passage into the inner Salon Wall
  const thresholdInlay = new THREE.Mesh(
    new THREE.BoxGeometry(portalW - 0.22, 0.014, 0.18),
    mats.brushedBrass,
  );
  thresholdInlay.position.set(portalCenterX, 0.008, backFrontZ + 0.04);
  thresholdInlay.receiveShadow = true;
  room.add(thresholdInlay);

  // Invisible doorway raycast hotspot so clicking the archway smoothly glides into the Salon Wall
  const salonPortalHitProxy = new THREE.Mesh(
    new THREE.PlaneGeometry(portalW - 0.12, portalH - 0.08),
    new THREE.MeshBasicMaterial({ visible: false }),
  );
  salonPortalHitProxy.position.set(portalCenterX, portalH / 2, backFrontZ + 0.04);
  salonPortalHitProxy.userData = { isSalonPortal: true };
  room.add(salonPortalHitProxy);
  const salonPortalAnchor = new THREE.Vector3(portalCenterX, portalH * 0.56, backFrontZ + 0.08);

  // Tall fluted classical pilasters dividing the back gallery bays
  [-5.95, -2.18, 0.24, 3.06, 5.95].forEach((px) => {
    const pilaster = buildClassicalPilaster(wallH - 0.14, 0.36, mats);
    pilaster.position.set(px, 0, backFrontZ + 0.08);
    room.add(pilaster);
  });

  // Soft vertical corner AO strips cleanly bounded between dado rail and cornice
  const cornerAoH = wallH - 2.02;
  [-5.76, 5.76].forEach((cx) => {
    const cornerAo = new THREE.Mesh(new THREE.PlaneGeometry(cornerAoH, 0.56), mats.archAo);
    cornerAo.rotation.z = cx < 0 ? -Math.PI / 2 : Math.PI / 2;
    cornerAo.position.set(cx, 1.02 + cornerAoH / 2, backFrontZ + 0.016);
    cornerAo.renderOrder = 1;
    room.add(cornerAo);
  });

  // 4. GRAND INNER SALON WALL GALLERY CHAMBER (visible through the open archway at x = +1.65)
  const alcoveGroup = new THREE.Group();
  alcoveGroup.position.set(portalCenterX, 0, backWallZ - 0.18);

  const alcoveW = 9.4;
  const alcoveD = 5.4;
  const alcoveWallMat = new THREE.MeshStandardMaterial({
    color: 0xe9e2d6,
    map: mats.warmPlaster.map,
    roughnessMap: mats.warmPlaster.roughnessMap,
    bumpMap: mats.warmPlaster.bumpMap,
    bumpScale: 0.012,
    roughness: 0.92,
    metalness: 0.0,
    envMapIntensity: 0.18,
    emissive: new THREE.Color(0xf2dcc0),
    emissiveIntensity: 0.025,
  });

  const alcoveBack = new THREE.Mesh(new THREE.BoxGeometry(alcoveW, wallH, 0.24), alcoveWallMat);
  alcoveBack.position.set(0, wallH / 2, -alcoveD);
  alcoveBack.receiveShadow = true;
  alcoveGroup.add(alcoveBack);

  // Clean low classical baseboard & overhanging crown cornice on the Salon Wall (no dado rail so frames hang floor-to-ceiling)
  const salonWallFrontZ = -alcoveD + 0.12;
  const salonBaseboard = new THREE.Mesh(
    new THREE.BoxGeometry(alcoveW, 0.22, 0.08),
    mats.moldingTrim,
  );
  salonBaseboard.position.set(0, 0.11, salonWallFrontZ + 0.04);
  salonBaseboard.receiveShadow = true;
  alcoveGroup.add(salonBaseboard);

  const salonBaseLip = new THREE.Mesh(
    new THREE.BoxGeometry(alcoveW, 0.032, 0.1),
    mats.moldingTrim,
  );
  salonBaseLip.position.set(0, 0.236, salonWallFrontZ + 0.05);
  salonBaseLip.receiveShadow = true;
  alcoveGroup.add(salonBaseLip);

  const salonFloorAo = new THREE.Mesh(new THREE.PlaneGeometry(alcoveW, 0.55), mats.archAo);
  salonFloorAo.rotation.x = -Math.PI / 2;
  salonFloorAo.position.set(0, 0.012, salonWallFrontZ + 0.3);
  salonFloorAo.renderOrder = 1;
  alcoveGroup.add(salonFloorAo);

  const salonCorniceMid = new THREE.Mesh(
    new THREE.BoxGeometry(alcoveW, 0.15, 0.22),
    mats.moldingTrim,
  );
  salonCorniceMid.position.set(0, wallH - 0.24, salonWallFrontZ + 0.11);
  salonCorniceMid.receiveShadow = true;
  alcoveGroup.add(salonCorniceMid);

  const salonCorniceTop = new THREE.Mesh(
    new THREE.BoxGeometry(alcoveW, 0.17, 0.34),
    mats.moldingTrim,
  );
  salonCorniceTop.position.set(0, wallH - 0.085, salonWallFrontZ + 0.17);
  salonCorniceTop.receiveShadow = true;
  alcoveGroup.add(salonCorniceTop);

  // Overhead brass gallery track rail running along the Salon Wall
  const salonTrackRail = new THREE.Mesh(
    new THREE.BoxGeometry(alcoveW - 1.0, 0.045, 0.06),
    mats.charcoalBronze,
  );
  salonTrackRail.position.set(0, wallH - 0.32, salonWallFrontZ + 1.45);
  alcoveGroup.add(salonTrackRail);

  [-3.2, -1.6, 0, 1.6, 3.2].forEach((lx) => {
    const fixture = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.052, 0.14, 12),
      mats.charcoalBronze,
    );
    fixture.position.set(lx, wallH - 0.4, salonWallFrontZ + 1.45);
    fixture.rotation.x = -0.58;
    alcoveGroup.add(fixture);
  });

  // Side return walls enclosing the inner Salon Gallery chamber
  const alcoveSideMeshes: THREE.Mesh[] = [];
  [-alcoveW / 2, alcoveW / 2].forEach((sx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.24, wallH, alcoveD), alcoveWallMat);
    side.position.set(sx, wallH / 2, -alcoveD / 2);
    side.receiveShadow = true;
    alcoveGroup.add(side);
    alcoveSideMeshes.push(side);
  });

  // Inner carved gallery viewing bench positioned cleanly forward for museum depth without occluding bottom frames
  const rearBenchGroup = new THREE.Group();
  rearBenchGroup.position.set(0, 0, -2.15);
  const benchSeat = new THREE.Mesh(
    new RoundedBoxGeometry(1.56, 0.085, 0.44, 2, 0.014),
    mats.carvedCreamStone,
  );
  benchSeat.position.y = 0.41;
  benchSeat.castShadow = true;
  benchSeat.receiveShadow = true;
  rearBenchGroup.add(benchSeat);
  [-0.58, 0.58].forEach((lx) => {
    const leg = new THREE.Mesh(
      new RoundedBoxGeometry(0.14, 0.37, 0.34, 2, 0.012),
      mats.moldingTrim,
    );
    leg.position.set(lx, 0.185, 0);
    leg.castShadow = true;
    leg.receiveShadow = true;
    rearBenchGroup.add(leg);
  });
  const benchShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.96, 0.84),
    mats.contactShadow,
  );
  benchShadow.rotation.x = -Math.PI / 2;
  benchShadow.position.y = 0.01;
  rearBenchGroup.add(benchShadow);
  alcoveGroup.add(rearBenchGroup);

  // Soft warm luminous skylight diffuser overhead inside the Salon Gallery chamber
  const alcoveSkylight = new THREE.Mesh(
    new THREE.PlaneGeometry(alcoveW - 0.6, alcoveD - 0.6),
    new THREE.MeshBasicMaterial({ color: 0xf1e3cd }),
  );
  alcoveSkylight.rotation.x = Math.PI / 2;
  alcoveSkylight.position.set(0, wallH - 0.06, -alcoveD / 2);
  alcoveGroup.add(alcoveSkylight);

  room.add(alcoveGroup);

  // 5. LEFT & RIGHT CLASSICAL SALON WING WALLS (angled gently outward to frame the salon seamlessly)
  const wingLen = 8.4;
  const wingSplay = 0.25; // ~14.3 deg gentle splay matching natural gallery perspective
  const wingRotY = Math.PI / 2 - wingSplay;

  // Left Wing Wall
  const leftWing = new THREE.Group();
  leftWing.position.set(-7.18, 0, -1.35);
  leftWing.rotation.y = wingRotY;

  const leftWallSlab = new THREE.Mesh(
    new THREE.BoxGeometry(wingLen, wallH, wallDepth),
    mats.warmPlaster,
  );
  leftWallSlab.position.set(0, wallH / 2, 0);
  leftWallSlab.receiveShadow = true;
  leftWing.add(leftWallSlab);

  leftWing.add(buildWallMoldingRun(wingLen, wallH, wallDepth / 2, mats, 5));

  [-3.85, -1.05, 1.15, 3.85].forEach((lx) => {
    const pil = buildClassicalPilaster(wallH - 0.14, 0.34, mats);
    pil.position.set(lx, 0, wallDepth / 2 + 0.06);
    leftWing.add(pil);
  });
  room.add(leftWing);

  // Right Wing Wall (symmetric mirror)
  const rightWing = new THREE.Group();
  rightWing.position.set(7.18, 0, -1.35);
  rightWing.rotation.y = -wingRotY;

  const rightWallSlab = new THREE.Mesh(
    new THREE.BoxGeometry(wingLen, wallH, wallDepth),
    mats.warmPlaster,
  );
  rightWallSlab.position.set(0, wallH / 2, 0);
  rightWallSlab.receiveShadow = true;
  rightWing.add(rightWallSlab);

  rightWing.add(buildWallMoldingRun(wingLen, wallH, wallDepth / 2, mats, 5));

  [-3.85, -1.15, 1.05, 3.85].forEach((rx) => {
    const pil = buildClassicalPilaster(wallH - 0.14, 0.34, mats);
    pil.position.set(rx, 0, wallDepth / 2 + 0.06);
    rightWing.add(pil);
  });
  room.add(rightWing);

  // 6. COFFERED CEILING PERIMETER & LUMINOUS SKYLIGHT BEAM TRIM AT y = 5.35
  const ceilingBeamBack = new THREE.Mesh(
    new THREE.BoxGeometry(14.8, 0.24, 1.4),
    mats.moldingTrim,
  );
  ceilingBeamBack.position.set(0, wallH + 0.06, -4.9);
  room.add(ceilingBeamBack);

  const skylightDiffuser = new THREE.Mesh(
    new THREE.PlaneGeometry(14, 9.5),
    new THREE.MeshBasicMaterial({ color: 0xede1ce }),
  );
  skylightDiffuser.rotation.x = Math.PI / 2;
  skylightDiffuser.position.set(0, wallH + 0.28, -1.1);
  room.add(skylightDiffuser);

  // 7. HANG MAIN ROOM GALLERY FRAMES + FLOOR-TO-CEILING INNER SALON WALL FRAMES
  // Load front-facing back-wall frames first so the establishing view sharpens immediately
  const orderedMainFrames = [
    ...GALLERY_WALL_FRAMES.filter((f) => f.wall === 'back'),
    ...GALLERY_WALL_FRAMES.filter((f) => f.wall !== 'back'),
  ];

  orderedMainFrames.forEach((frameDef, idx) => {
    const frameObj = buildSalonPictureFrame(
      frameDef,
      idx,
      portraitUrl,
      mats,
      textureQueue,
      maxAnisotropy,
      frameHitMeshes,
      false,
    );

    if (frameDef.wall === 'back') {
      frameObj.position.set(frameDef.wallPos[0], frameDef.wallPos[1], backFrontZ + 0.008);
      room.add(frameObj);
    } else if (frameDef.wall === 'left') {
      frameObj.position.set(frameDef.wallPos[0], frameDef.wallPos[1], wallDepth / 2 + 0.008);
      leftWing.add(frameObj);
    } else if (frameDef.wall === 'right') {
      frameObj.position.set(frameDef.wallPos[0], frameDef.wallPos[1], wallDepth / 2 + 0.008);
      rightWing.add(frameObj);
    }
  });

  // Hang all curated floor-to-ceiling Salon Wall frames inside the inner chamber;
  // frames visible straight through the archway load in primary pass, others trickle politely afterward
  const archwayVisibleSalonIds = new Set([
    'salon-hero-center',
    'salon-bot-3',
    'salon-bot-4',
    'salon-top-3',
    'salon-top-4',
  ]);

  SALON_WALL_FRAMES.forEach((frameDef, idx) => {
    const frameObj = buildSalonPictureFrame(
      frameDef,
      GALLERY_WALL_FRAMES.length + idx,
      portraitUrl,
      mats,
      textureQueue,
      maxAnisotropy,
      frameHitMeshes,
      !archwayVisibleSalonIds.has(frameDef.id),
    );
    frameObj.position.set(frameDef.wallPos[0], frameDef.wallPos[1], salonWallFrontZ + 0.008);
    alcoveGroup.add(frameObj);
  });

  const wallOccluderMeshes: THREE.Mesh[] = [
    backLeftBay,
    backRightBay,
    portalLintel,
    leftWallSlab,
    rightWallSlab,
    alcoveBack,
    ...alcoveSideMeshes,
  ];

  return {
    room,
    salonPortalHitProxy,
    salonPortalAnchor,
    frameHitMeshes,
    wallOccluderMeshes,
    prioritizeSalonWall: () => textureQueue.prioritizeDeferred(),
    cancelPendingLoads: () => textureQueue.cancelAll(),
  };
}

/**
 * Helper for a matte-pastel lacquer pedestal with softly rounded corners,
 * crisp ivory (#FFFCF8) top cap, grounded shadow, and hover highlight collar.
 */
function buildPlinthBase(
  mats: GalleryMaterials,
  width: number,
  height: number,
  depth: number,
  plinthColorHex: number,
): {
  baseGroup: THREE.Group;
  topY: number;
  highlightRing: THREE.Mesh;
} {
  const baseGroup = new THREE.Group();

  // Crisp grounded floor shadow sitting cleanly above the plush rug top surface (y = 0.040)
  const floorShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 2.05, depth * 2.05),
    mats.floorShadow,
  );
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.y = 0.047;
  floorShadow.renderOrder = 1;
  baseGroup.add(floorShadow);

  // Subtle recessed dark-ink plinth base reveal seated flush on the rug
  const reveal = new THREE.Mesh(
    createRoundedPlinthGeometry(width * 0.84, 0.075, depth * 0.84, 0.1, 0.01),
    mats.charcoalBronze,
  );
  reveal.position.y = 0.075;
  reveal.castShadow = true;
  baseGroup.add(reveal);

  // Main satin-pastel architectural lacquer pedestal block with subtle clearcoat bevel roll-off
  const pastelLacquerMat = new THREE.MeshPhysicalMaterial({
    color: plinthColorHex,
    roughness: 0.54,
    metalness: 0.01,
    clearcoat: 0.22,
    clearcoatRoughness: 0.38,
    envMapIntensity: 0.5,
  });

  const bodyHeight = Math.max(0.2, height - 0.05);
  const column = new THREE.Mesh(
    createRoundedPlinthGeometry(width, bodyHeight, depth, 0.12, 0.022),
    pastelLacquerMat,
  );
  column.position.y = 0.085 + bodyHeight / 2;
  column.castShadow = true;
  column.receiveShadow = true;
  baseGroup.add(column);

  // Dark oiled walnut wood pedestal top cap (roughness: 0.38, metalness: 0.05) with subtle overhang
  const capHeight = 0.052;
  const walnutCap = new THREE.Mesh(
    createRoundedPlinthGeometry(width * 1.025, capHeight, depth * 1.025, 0.125, 0.014),
    mats.oiledWalnut,
  );
  walnutCap.position.y = 0.085 + bodyHeight + capHeight / 2 - 0.004;
  walnutCap.castShadow = true;
  walnutCap.receiveShadow = true;
  baseGroup.add(walnutCap);

  // Brushed brass perimeter highlight collar (brightens & scales gently on hover/active)
  const collarMat = mats.brushedBrass.clone();
  const highlightRing = new THREE.Mesh(
    createRoundedPlinthGeometry(width * 0.92, 0.02, depth * 0.92, 0.12, 0.005),
    collarMat,
  );
  highlightRing.position.y = 0.085 + bodyHeight + capHeight + 0.005;
  baseGroup.add(highlightRing);

  const topY = 0.085 + bodyHeight + capHeight + 0.016;

  // Soft radial contact shadow directly beneath sculpture object
  const topShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.78, depth * 0.78),
    mats.contactShadow,
  );
  topShadow.rotation.x = -Math.PI / 2;
  topShadow.position.y = topY + 0.008;
  topShadow.renderOrder = 2;
  baseGroup.add(topShadow);

  return { baseGroup, topY, highlightRing };
}

export interface RoomExhibitObject {
  sectionId: SectionId;
  root: THREE.Group;
  artifactGroup: THREE.Group;
  floatMesh?: THREE.Object3D;
  highlightRing: THREE.Mesh;
  hitProxy: THREE.Mesh;
  baseArtifactY: number;
  labelAnchor: THREE.Vector3;
  phase: number;
}

/**
 * Helper: Creates a classical fluted cylindrical column drum with concave vertical flutes.
 */
function createFlutedColumnGeometry(
  radius: number,
  height: number,
  flutes = 16,
  fluteDepth = 0.011,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const totalSteps = flutes * 6;
  for (let i = 0; i <= totalSteps; i++) {
    const t = i / totalSteps;
    const angle = t * Math.PI * 2;
    const fluteWave = Math.pow(Math.abs(Math.sin(t * flutes * Math.PI)), 0.72);
    const r = radius - fluteDepth * fluteWave;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: height,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 4,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper: Creates an arched-top carved stone stele or arched portal monolith.
 */
function createArchedSlabGeometry(
  width: number,
  height: number,
  depth: number,
  bevel = 0.018,
  cutout?: { width: number; height: number },
): THREE.ExtrudeGeometry {
  const hw = width / 2;
  const archR = hw;
  const straightH = Math.max(0.05, height - archR);
  const bottomY = -height / 2;

  const shape = new THREE.Shape();
  shape.moveTo(-hw, bottomY);
  shape.lineTo(hw, bottomY);
  shape.lineTo(hw, bottomY + straightH);
  shape.absarc(0, bottomY + straightH, archR, 0, Math.PI, false);
  shape.lineTo(-hw, bottomY);

  if (cutout) {
    const chw = cutout.width / 2;
    const cArchR = chw;
    const cStraight = Math.max(0.04, cutout.height - cArchR);
    const hole = new THREE.Path();
    hole.moveTo(-chw, bottomY + 0.06);
    hole.lineTo(-chw, bottomY + 0.06 + cStraight);
    hole.absarc(0, bottomY + 0.06 + cStraight, cArchR, Math.PI, 0, true);
    hole.lineTo(chw, bottomY + 0.06);
    hole.lineTo(-chw, bottomY + 0.06);
    shape.holes.push(hole);
  }

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, depth - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.8,
    bevelSegments: 3,
    curveSegments: 24,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Helper: Creates an organic oval sculpted relief plaque.
 */
function createOvalMedallionGeometry(
  radiusX: number,
  radiusY: number,
  depth: number,
  bevel = 0.016,
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absellipse(0, 0, radiusX, radiusY, 0, Math.PI * 2, false, 0);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, depth - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.85,
    bevelSegments: 4,
    curveSegments: 32,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/**
 * Optional external .glb sculpture loader with smooth procedural fallback.
 * Only attempts network load if a URL is explicitly configured in EXHIBIT_GLB_URLS.
 */
function attachOptionalGlbSculpture(
  sectionId: SectionId,
  artifactGroup: THREE.Group,
  proceduralGroup: THREE.Group,
): void {
  const url = EXHIBIT_GLB_URLS[sectionId];
  if (!url) return;

  const loader = new GLTFLoader();
  loader.load(
    url,
    (gltf) => {
      const model = gltf.scene;
      const box = new THREE.Box3().setFromObject(model);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);

      const maxDim = Math.max(size.x, size.y, size.z, 0.001);
      const targetSize = 0.92;
      const scale = targetSize / maxDim;
      model.scale.setScalar(scale);
      model.position.set(-center.x * scale, -box.min.y * scale, -center.z * scale);

      model.traverse((child) => {
        child.userData.sectionId = sectionId;
        if ((child as THREE.Mesh).isMesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
      });

      proceduralGroup.visible = false;
      artifactGroup.add(model);
    },
    undefined,
    () => {
      // Keep procedural sculpture visible on fallback
    },
  );
}

/**
 * Creates the EXACT FIVE clickable 3D exhibits arranged in the museum room,
 * each upgraded to a realistic gallery sculpture seated on its color-blocked
 * matte-pastel lacquer pedestal and tagged with userData.sectionId.
 */
export function createRoomExhibits(mats: GalleryMaterials): RoomExhibitObject[] {
  const exhibits: RoomExhibitObject[] = [];
  const invisibleHitMat = new THREE.MeshBasicMaterial({ visible: false });

  ROOM_EXHIBITS.forEach((meta, idx) => {
    const root = new THREE.Group();
    root.position.set(meta.worldPosition[0], meta.worldPosition[1], meta.worldPosition[2]);
    root.rotation.y = meta.rotationY;
    root.userData.sectionId = meta.id;

    const plinthSize =
      meta.id === 'school'
        ? { w: 1.48, h: 0.74, d: 1.05 }
        : meta.id === 'my-work'
          ? { w: 1.38, h: 0.82, d: 1.12 }
          : { w: 1.18, h: 0.86, d: 1.18 };

    const { baseGroup, topY, highlightRing } = buildPlinthBase(
      mats,
      plinthSize.w,
      plinthSize.h,
      plinthSize.d,
      EXHIBIT_PLINTH_COLORS[meta.id],
    );
    root.add(baseGroup);

    const artifactGroup = new THREE.Group();
    artifactGroup.position.y = topY;
    root.add(artifactGroup);

    const proceduralGroup = new THREE.Group();
    artifactGroup.add(proceduralGroup);

    let floatMesh: THREE.Object3D | undefined;

    if (meta.id === 'about-me') {
      // 1. ABOUT ME (Blush Pink #F9D8E4):
      // Realistic matte-white veined Carrara marble bust on a fluted column pedestal.
      const marble = mats.carraraMarble;

      // Classical square plinth foot beneath fluted column
      const colFoot = new THREE.Mesh(
        new RoundedBoxGeometry(0.46, 0.048, 0.46, 4, 0.012),
        marble,
      );
      colFoot.position.y = 0.024;
      colFoot.castShadow = true;
      colFoot.receiveShadow = true;
      proceduralGroup.add(colFoot);

      // Turned Attic torus-scotia-torus base molding
      const baseMoldingPts = [
        new THREE.Vector2(0.001, 0),
        new THREE.Vector2(0.205, 0),
        new THREE.Vector2(0.212, 0.014),
        new THREE.Vector2(0.19, 0.028),
        new THREE.Vector2(0.172, 0.042),
        new THREE.Vector2(0.184, 0.056),
        new THREE.Vector2(0.16, 0.068),
      ];
      const baseMolding = new THREE.Mesh(new THREE.LatheGeometry(baseMoldingPts, 40), marble);
      baseMolding.position.y = 0.046;
      baseMolding.castShadow = true;
      baseMolding.receiveShadow = true;
      proceduralGroup.add(baseMolding);

      // 16-flute carved Carrara marble column drum
      const flutedDrum = new THREE.Mesh(
        createFlutedColumnGeometry(0.158, 0.21, 16, 0.011),
        marble,
      );
      flutedDrum.position.y = 0.215;
      flutedDrum.castShadow = true;
      flutedDrum.receiveShadow = true;
      proceduralGroup.add(flutedDrum);

      // Flared echinus capital + slim square abacus slab
      const capMoldingPts = [
        new THREE.Vector2(0.155, 0),
        new THREE.Vector2(0.168, 0.015),
        new THREE.Vector2(0.195, 0.04),
        new THREE.Vector2(0.202, 0.054),
        new THREE.Vector2(0.001, 0.054),
      ];
      const capMolding = new THREE.Mesh(new THREE.LatheGeometry(capMoldingPts, 40), marble);
      capMolding.position.y = 0.318;
      capMolding.castShadow = true;
      capMolding.receiveShadow = true;
      proceduralGroup.add(capMolding);

      const abacus = new THREE.Mesh(
        new RoundedBoxGeometry(0.4, 0.028, 0.4, 3, 0.008),
        marble,
      );
      abacus.position.y = 0.382;
      abacus.castShadow = true;
      abacus.receiveShadow = true;
      proceduralGroup.add(abacus);

      // Turned Classical marble socle (bust foot)
      const soclePts = [
        new THREE.Vector2(0.001, 0),
        new THREE.Vector2(0.125, 0),
        new THREE.Vector2(0.132, 0.018),
        new THREE.Vector2(0.102, 0.036),
        new THREE.Vector2(0.072, 0.062),
        new THREE.Vector2(0.068, 0.092),
        new THREE.Vector2(0.094, 0.118),
      ];
      const socle = new THREE.Mesh(new THREE.LatheGeometry(soclePts, 40), marble);
      socle.position.y = 0.394;
      socle.castShadow = true;
      socle.receiveShadow = true;
      proceduralGroup.add(socle);

      // Sculpted draped classical bust torso & shoulders
      const bustGroup = new THREE.Group();
      bustGroup.position.y = 0.505;
      proceduralGroup.add(bustGroup);

      const torsoPts = [
        new THREE.Vector2(0.088, 0),
        new THREE.Vector2(0.128, 0.045),
        new THREE.Vector2(0.188, 0.11),
        new THREE.Vector2(0.232, 0.185),
        new THREE.Vector2(0.228, 0.235),
        new THREE.Vector2(0.175, 0.268),
        new THREE.Vector2(0.086, 0.278),
      ];
      const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 44), marble);
      torso.scale.set(1.16, 1.0, 0.64);
      torso.castShadow = true;
      torso.receiveShadow = true;
      bustGroup.add(torso);

      // Soft shoulder caps & draped chiton toga folds sweeping across chest
      [-0.225, 0.225].forEach((sx) => {
        const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.095, 24, 20), marble);
        shoulder.scale.set(1.05, 0.82, 0.92);
        shoulder.position.set(sx, 0.195, -0.005);
        shoulder.castShadow = true;
        shoulder.receiveShadow = true;
        bustGroup.add(shoulder);
      });

      const drapeCurves = [
        [
          new THREE.Vector3(-0.24, 0.23, 0.04),
          new THREE.Vector3(-0.08, 0.145, 0.145),
          new THREE.Vector3(0.11, 0.09, 0.125),
          new THREE.Vector3(0.21, 0.135, 0.03),
        ],
        [
          new THREE.Vector3(-0.22, 0.185, 0.065),
          new THREE.Vector3(-0.04, 0.105, 0.142),
          new THREE.Vector3(0.14, 0.055, 0.11),
          new THREE.Vector3(0.2, 0.095, 0.025),
        ],
        [
          new THREE.Vector3(-0.18, 0.255, 0.015),
          new THREE.Vector3(-0.02, 0.205, 0.125),
          new THREE.Vector3(0.16, 0.215, 0.055),
        ],
      ];
      drapeCurves.forEach((pts, cIdx) => {
        const curve = new THREE.CatmullRomCurve3(pts);
        const fold = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 28, cIdx === 0 ? 0.028 : 0.021, 14, false),
          marble,
        );
        fold.castShadow = true;
        fold.receiveShadow = true;
        bustGroup.add(fold);
      });

      // Tapered Classical neck
      const neckPts = [
        new THREE.Vector2(0.096, 0),
        new THREE.Vector2(0.072, 0.038),
        new THREE.Vector2(0.062, 0.095),
        new THREE.Vector2(0.064, 0.145),
      ];
      const neck = new THREE.Mesh(new THREE.LatheGeometry(neckPts, 32), marble);
      neck.position.set(0, 0.248, -0.005);
      neck.castShadow = true;
      neck.receiveShadow = true;
      bustGroup.add(neck);

      // Sculpted Classical Head (gentle gallery poise turn)
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 0.455, 0.008);
      headGroup.rotation.set(-0.04, 0.16, 0);
      bustGroup.add(headGroup);

      // Refined cranial ovoid + tapered classical chin profile
      const headPts = [
        new THREE.Vector2(0.001, -0.132),
        new THREE.Vector2(0.036, -0.125),
        new THREE.Vector2(0.072, -0.095),
        new THREE.Vector2(0.098, -0.042),
        new THREE.Vector2(0.112, 0.02),
        new THREE.Vector2(0.114, 0.082),
        new THREE.Vector2(0.096, 0.132),
        new THREE.Vector2(0.054, 0.162),
        new THREE.Vector2(0.001, 0.172),
      ];
      const cranium = new THREE.Mesh(new THREE.LatheGeometry(headPts, 36), marble);
      cranium.scale.set(0.84, 1.0, 0.96);
      cranium.castShadow = true;
      cranium.receiveShadow = true;
      headGroup.add(cranium);

      // Subtle sculpted facial planes: brow ridge, straight classical nose bridge, lips
      const browRidge = new THREE.Mesh(
        new THREE.TorusGeometry(0.072, 0.012, 12, 24, Math.PI * 0.62),
        marble,
      );
      browRidge.rotation.set(Math.PI / 2 + 0.18, 0, Math.PI * 0.19);
      browRidge.position.set(0, 0.038, 0.044);
      headGroup.add(browRidge);

      const noseGeo = new THREE.ConeGeometry(0.022, 0.068, 4);
      const nose = new THREE.Mesh(noseGeo, marble);
      nose.rotation.set(0.24, Math.PI / 4, 0);
      nose.scale.set(0.68, 1.0, 0.92);
      nose.position.set(0, 0.002, 0.106);
      nose.castShadow = true;
      headGroup.add(nose);

      const upperLip = new THREE.Mesh(
        new THREE.TorusGeometry(0.026, 0.0075, 10, 20, Math.PI * 0.68),
        marble,
      );
      upperLip.rotation.set(Math.PI / 2, 0, Math.PI * 0.16);
      upperLip.position.set(0, -0.052, 0.084);
      headGroup.add(upperLip);

      // Sculpted wavy Classical hair crown & gathered chignon bun at nape
      const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.116, 28, 24), marble);
      hairCap.scale.set(0.89, 0.96, 1.02);
      hairCap.position.set(0, 0.058, -0.024);
      hairCap.castShadow = true;
      hairCap.receiveShadow = true;
      headGroup.add(hairCap);

      const chignon = new THREE.Mesh(new THREE.SphereGeometry(0.058, 22, 18), marble);
      chignon.scale.set(1.06, 0.92, 0.95);
      chignon.position.set(0, -0.008, -0.125);
      chignon.castShadow = true;
      headGroup.add(chignon);

      [-1, 1].forEach((side) => {
        const waveLock = new THREE.CatmullRomCurve3([
          new THREE.Vector3(0, 0.148, 0.035),
          new THREE.Vector3(side * 0.082, 0.095, 0.042),
          new THREE.Vector3(side * 0.096, 0.015, -0.012),
          new THREE.Vector3(side * 0.052, -0.012, -0.108),
        ]);
        const lockMesh = new THREE.Mesh(
          new THREE.TubeGeometry(waveLock, 24, 0.022, 12, false),
          marble,
        );
        lockMesh.castShadow = true;
        headGroup.add(lockMesh);
      });
    } else if (meta.id === 'my-work') {
      // 2. MY WORK (Sky Blue #CDE8F5):
      // Layered stone/marble relief arch & carved slab stack inside a clean glass/acrylic vitrine
      // with subtle edge highlights.
      const vitrineW = 1.06;
      const vitrineH = 1.02;
      const vitrineD = 0.78;

      // Low museum bronze/charcoal base channel tray holding the acrylic vitrine
      const vitrineTray = new THREE.Mesh(
        new RoundedBoxGeometry(vitrineW + 0.02, 0.036, vitrineD + 0.02, 3, 0.008),
        mats.charcoalBronze,
      );
      vitrineTray.position.y = 0.018;
      vitrineTray.castShadow = true;
      vitrineTray.receiveShadow = true;
      proceduralGroup.add(vitrineTray);

      // Stepped honed cream-stone gallery riser inside vitrine
      const innerRiser = new THREE.Mesh(
        new RoundedBoxGeometry(0.86, 0.052, 0.58, 4, 0.014),
        mats.carvedCreamStone,
      );
      innerRiser.position.y = 0.062;
      innerRiser.castShadow = true;
      innerRiser.receiveShadow = true;
      proceduralGroup.add(innerRiser);

      // Back monumental carved cream-stone relief arch monolith with open recessed portal
      const archMonolith = new THREE.Mesh(
        createArchedSlabGeometry(0.62, 0.78, 0.115, 0.018, { width: 0.25, height: 0.44 }),
        mats.carvedCreamStone,
      );
      archMonolith.position.set(-0.08, 0.475, -0.13);
      archMonolith.rotation.y = 0.09;
      archMonolith.castShadow = true;
      archMonolith.receiveShadow = true;
      proceduralGroup.add(archMonolith);

      // Mid-layer veined Carrara marble fluted relief slab
      const marbleSlabGroup = new THREE.Group();
      marbleSlabGroup.position.set(0.14, 0.405, 0.025);
      marbleSlabGroup.rotation.y = -0.12;
      proceduralGroup.add(marbleSlabGroup);

      const marbleSlab = new THREE.Mesh(
        new RoundedBoxGeometry(0.45, 0.63, 0.08, 4, 0.018),
        mats.carraraMarble,
      );
      marbleSlab.castShadow = true;
      marbleSlab.receiveShadow = true;
      marbleSlabGroup.add(marbleSlab);

      // Carved vertical bas-relief ribs & alabaster seal on marble slab
      [-0.12, 0, 0.12].forEach((rx) => {
        const rib = new THREE.Mesh(
          new RoundedBoxGeometry(0.028, 0.46, 0.026, 2, 0.008),
          mats.carraraMarble,
        );
        rib.position.set(rx, -0.02, 0.044);
        rib.castShadow = true;
        marbleSlabGroup.add(rib);
      });

      const reliefDisc = new THREE.Mesh(
        new THREE.CylinderGeometry(0.085, 0.085, 0.026, 32),
        mats.sculptedAlabaster,
      );
      reliefDisc.rotation.x = Math.PI / 2;
      reliefDisc.position.set(0, 0.15, 0.045);
      reliefDisc.castShadow = true;
      marbleSlabGroup.add(reliefDisc);

      // Front interlocking carved alabaster & travertine slab stack
      const frontBlockLow = new THREE.Mesh(
        new RoundedBoxGeometry(0.38, 0.22, 0.13, 4, 0.02),
        mats.sculptedAlabaster,
      );
      frontBlockLow.position.set(-0.15, 0.195, 0.145);
      frontBlockLow.rotation.y = 0.16;
      frontBlockLow.castShadow = true;
      frontBlockLow.receiveShadow = true;
      proceduralGroup.add(frontBlockLow);

      const frontBlockTall = new THREE.Mesh(
        new RoundedBoxGeometry(0.24, 0.34, 0.105, 4, 0.018),
        mats.carvedCreamStone,
      );
      frontBlockTall.position.set(-0.22, 0.38, 0.135);
      frontBlockTall.rotation.y = 0.05;
      frontBlockTall.castShadow = true;
      frontBlockTall.receiveShadow = true;
      proceduralGroup.add(frontBlockTall);

      // Subtle suspended warm-bronze plumb ring & bead inside the carved arch opening
      const archPlumb = new THREE.Group();
      archPlumb.position.set(-0.08, 0.56, -0.12);
      const plumbRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.082, 0.011, 14, 42),
        mats.warmBronze,
      );
      archPlumb.add(plumbRing);
      const plumbOrb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 20, 20), mats.warmBronze);
      archPlumb.add(plumbOrb);
      proceduralGroup.add(archPlumb);
      floatMesh = archPlumb;

      // Clean optical acrylic/glass museum vitrine hood with crisp edge highlights
      const glassHood = new THREE.Mesh(
        new RoundedBoxGeometry(vitrineW, vitrineH, vitrineD, 3, 0.016),
        mats.museumGlass,
      );
      glassHood.position.y = 0.036 + vitrineH / 2;
      glassHood.renderOrder = 5;
      proceduralGroup.add(glassHood);

      const vitrineEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(vitrineW - 0.004, vitrineH - 0.004, vitrineD - 0.004), 20),
        new THREE.LineBasicMaterial({
          color: 0xf4fbff,
          transparent: true,
          opacity: 0.72,
        }),
      );
      vitrineEdges.position.y = 0.036 + vitrineH / 2;
      vitrineEdges.renderOrder = 6;
      proceduralGroup.add(vitrineEdges);

      // Minimalist hairline brushed-brass corner brackets at vitrine base
      const topEdgeGlow = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(vitrineW - 0.02, 0.008, vitrineD - 0.02)),
        new THREE.LineBasicMaterial({
          color: 0xffffff,
          transparent: true,
          opacity: 0.55,
        }),
      );
      topEdgeGlow.position.y = 0.036 + vitrineH - 0.006;
      topEdgeGlow.renderOrder = 6;
      proceduralGroup.add(topEdgeGlow);
    } else if (meta.id === 'school') {
      // 3. SCHOOL / MMDC (Butter Yellow #F7F6B8):
      // Carved cream-stone archive tablet/stele beside a compact museum specimen block.
      const displayDeck = new THREE.Mesh(
        new RoundedBoxGeometry(1.22, 0.052, 0.78, 4, 0.014),
        mats.charcoalBronze,
      );
      displayDeck.position.y = 0.026;
      displayDeck.castShadow = true;
      displayDeck.receiveShadow = true;
      proceduralGroup.add(displayDeck);

      // Carved cream-stone archive tablet / stele mounted in fitted museum cradle
      const steleGroup = new THREE.Group();
      steleGroup.position.set(-0.22, 0.052, -0.03);
      steleGroup.rotation.set(-0.06, 0.12, 0);
      proceduralGroup.add(steleGroup);

      const steleCradle = new THREE.Mesh(
        new RoundedBoxGeometry(0.64, 0.08, 0.22, 3, 0.014),
        mats.carvedCreamStone,
      );
      steleCradle.position.y = 0.04;
      steleCradle.castShadow = true;
      steleCradle.receiveShadow = true;
      steleGroup.add(steleCradle);

      const steleBody = new THREE.Mesh(
        createArchedSlabGeometry(0.56, 0.82, 0.105, 0.02),
        mats.carvedCreamStone,
      );
      steleBody.position.y = 0.455;
      steleBody.castShadow = true;
      steleBody.receiveShadow = true;
      steleGroup.add(steleBody);

      // Carved inner arch relief frame & seal medallion on stele face
      const steleSeal = new THREE.Mesh(
        new THREE.TorusGeometry(0.088, 0.012, 14, 36),
        mats.carvedCreamStone,
      );
      steleSeal.position.set(0, 0.67, 0.054);
      steleGroup.add(steleSeal);

      const stelePin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 0.016, 24),
        mats.warmBronze,
      );
      stelePin.rotation.x = Math.PI / 2;
      stelePin.position.set(0, 0.67, 0.054);
      steleGroup.add(stelePin);

      // Sculpted horizontal carved inscription relief bands across the tablet face
      const inscriptionRows: { y: number; w: number; xOffset: number }[] = [
        { y: 0.51, w: 0.34, xOffset: 0 },
        { y: 0.45, w: 0.38, xOffset: 0 },
        { y: 0.39, w: 0.32, xOffset: -0.02 },
        { y: 0.33, w: 0.36, xOffset: 0.01 },
        { y: 0.27, w: 0.28, xOffset: -0.03 },
        { y: 0.21, w: 0.35, xOffset: 0 },
        { y: 0.15, w: 0.22, xOffset: -0.06 },
      ];
      inscriptionRows.forEach((row) => {
        const lineBar = new THREE.Mesh(
          new RoundedBoxGeometry(row.w, 0.018, 0.018, 2, 0.005),
          mats.sculptedAlabaster,
        );
        lineBar.position.set(row.xOffset, row.y, 0.054);
        lineBar.castShadow = true;
        steleGroup.add(lineBar);
      });

      // Brass museum accession plaque tucked along base of cradle
      const accessionPlate = new THREE.Mesh(
        new RoundedBoxGeometry(0.18, 0.032, 0.012, 2, 0.003),
        mats.brushedBrass,
      );
      accessionPlate.position.set(0, 0.042, 0.112);
      steleGroup.add(accessionPlate);

      // Compact museum specimen block beside the stele
      const specimenGroup = new THREE.Group();
      specimenGroup.position.set(0.35, 0.052, 0.08);
      specimenGroup.rotation.y = -0.2;
      proceduralGroup.add(specimenGroup);

      const specimenPad = new THREE.Mesh(
        new RoundedBoxGeometry(0.38, 0.042, 0.36, 3, 0.01),
        mats.carvedCreamStone,
      );
      specimenPad.position.y = 0.021;
      specimenPad.castShadow = true;
      specimenPad.receiveShadow = true;
      specimenGroup.add(specimenPad);

      const specimenCube = new THREE.Mesh(
        new RoundedBoxGeometry(0.31, 0.29, 0.29, 5, 0.024),
        mats.carraraMarble,
      );
      specimenCube.position.y = 0.185;
      specimenCube.castShadow = true;
      specimenCube.receiveShadow = true;
      specimenGroup.add(specimenCube);

      // Inset stepped alabaster core & bronze specimen caliper ring atop the block
      const specimenInset = new THREE.Mesh(
        new RoundedBoxGeometry(0.17, 0.06, 0.17, 3, 0.012),
        mats.sculptedAlabaster,
      );
      specimenInset.position.set(-0.02, 0.345, 0.02);
      specimenInset.castShadow = true;
      specimenGroup.add(specimenInset);

      const specimenStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.012, 0.11, 16),
        mats.warmBronze,
      );
      specimenStem.position.set(-0.02, 0.42, 0.02);
      specimenGroup.add(specimenStem);

      const specimenCalibrator = new THREE.Mesh(
        new THREE.TorusGeometry(0.072, 0.011, 14, 36),
        mats.warmBronze,
      );
      specimenCalibrator.position.set(-0.02, 0.51, 0.02);
      specimenCalibrator.rotation.x = 0.32;
      specimenCalibrator.castShadow = true;
      specimenGroup.add(specimenCalibrator);
      floatMesh = specimenCalibrator;
    } else if (meta.id === 'sidequests') {
      // 4. SIDEQUESTS (Lavender #E5DCF7):
      // Sculpted alabaster/marble vessel & open-palm relief with soft curved shading.
      const plinthMat = new THREE.Mesh(
        new RoundedBoxGeometry(0.92, 0.052, 0.72, 4, 0.016),
        mats.carvedCreamStone,
      );
      plinthMat.position.y = 0.026;
      plinthMat.castShadow = true;
      plinthMat.receiveShadow = true;
      proceduralGroup.add(plinthMat);

      // Hero sculpted alabaster organic museum vessel (left-back)
      const vesselGroup = new THREE.Group();
      vesselGroup.position.set(-0.18, 0.052, -0.04);
      proceduralGroup.add(vesselGroup);

      const vesselPts = [
        new THREE.Vector2(0.001, 0),
        new THREE.Vector2(0.138, 0),
        new THREE.Vector2(0.145, 0.02),
        new THREE.Vector2(0.112, 0.048),
        new THREE.Vector2(0.118, 0.092),
        new THREE.Vector2(0.175, 0.18),
        new THREE.Vector2(0.228, 0.31),
        new THREE.Vector2(0.236, 0.42),
        new THREE.Vector2(0.205, 0.535),
        new THREE.Vector2(0.135, 0.625),
        new THREE.Vector2(0.092, 0.705),
        new THREE.Vector2(0.102, 0.768),
        new THREE.Vector2(0.132, 0.815),
        new THREE.Vector2(0.118, 0.825),
        new THREE.Vector2(0.084, 0.76),
        new THREE.Vector2(0.068, 0.67),
      ];
      const vesselMesh = new THREE.Mesh(
        new THREE.LatheGeometry(vesselPts, 64),
        mats.glazedPorcelain,
      );
      vesselMesh.castShadow = true;
      vesselMesh.receiveShadow = true;
      vesselGroup.add(vesselMesh);

      // Twin sculpted curved glazed-porcelain ribbon handles
      [-1, 1].forEach((side) => {
        const handleCurve = new THREE.CatmullRomCurve3([
          new THREE.Vector3(side * 0.185, 0.51, 0),
          new THREE.Vector3(side * 0.275, 0.605, 0),
          new THREE.Vector3(side * 0.225, 0.72, 0),
          new THREE.Vector3(side * 0.105, 0.735, 0),
        ]);
        const handle = new THREE.Mesh(
          new THREE.TubeGeometry(handleCurve, 28, 0.019, 14, false),
          mats.glazedPorcelain,
        );
        handle.castShadow = true;
        handle.receiveShadow = true;
        vesselGroup.add(handle);
      });

      // Subtle brushed-brass collar ring accenting the vessel neck
      const neckFillet = new THREE.Mesh(
        new THREE.TorusGeometry(0.095, 0.0085, 14, 48),
        mats.warmBronze,
      );
      neckFillet.rotation.x = Math.PI / 2;
      neckFillet.position.y = 0.69;
      vesselGroup.add(neckFillet);

      // Sculpted Open-Palm Carrara Marble & Alabaster Relief Medallion on brass easel stand
      const palmStandGroup = new THREE.Group();
      palmStandGroup.position.set(0.24, 0.052, 0.1);
      palmStandGroup.rotation.y = -0.28;
      proceduralGroup.add(palmStandGroup);

      const standFoot = new THREE.Mesh(
        new THREE.CylinderGeometry(0.072, 0.088, 0.026, 28),
        mats.warmBronze,
      );
      standFoot.position.y = 0.013;
      standFoot.castShadow = true;
      palmStandGroup.add(standFoot);

      const standPost = new THREE.Mesh(
        new THREE.CylinderGeometry(0.011, 0.013, 0.15, 16),
        mats.warmBronze,
      );
      standPost.position.y = 0.09;
      palmStandGroup.add(standPost);

      const medallionGroup = new THREE.Group();
      medallionGroup.position.set(0, 0.365, 0);
      medallionGroup.rotation.x = -0.11;
      palmStandGroup.add(medallionGroup);

      const ovalPlaque = new THREE.Mesh(
        createOvalMedallionGeometry(0.175, 0.235, 0.054, 0.016),
        mats.carraraMarble,
      );
      ovalPlaque.castShadow = true;
      ovalPlaque.receiveShadow = true;
      medallionGroup.add(ovalPlaque);

      // Soft curved Open-Palm relief carved onto the front of the marble medallion
      const palmGroup = new THREE.Group();
      palmGroup.position.set(0, -0.022, 0.028);
      medallionGroup.add(palmGroup);

      const wrist = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.036, 0.055, 12, 20),
        mats.sculptedAlabaster,
      );
      wrist.scale.set(1.1, 1.0, 0.45);
      wrist.position.set(0, -0.095, 0);
      palmGroup.add(wrist);

      const palmPad = new THREE.Mesh(
        new THREE.SphereGeometry(0.086, 28, 24),
        mats.sculptedAlabaster,
      );
      palmPad.scale.set(0.95, 1.04, 0.34);
      palmPad.position.set(0, -0.015, 0.004);
      palmPad.castShadow = true;
      palmGroup.add(palmPad);

      // Five sculpted open fingers with natural curvature and proportions
      const fingerSpecs: { x: number; y: number; r: number; len: number; rotZ: number }[] = [
        { x: -0.088, y: 0.012, r: 0.0175, len: 0.066, rotZ: 0.62 }, // Thumb
        { x: -0.048, y: 0.098, r: 0.015, len: 0.095, rotZ: 0.14 }, // Index
        { x: -0.004, y: 0.112, r: 0.0155, len: 0.108, rotZ: 0.01 }, // Middle
        { x: 0.039, y: 0.098, r: 0.0145, len: 0.094, rotZ: -0.11 }, // Ring
        { x: 0.075, y: 0.072, r: 0.013, len: 0.072, rotZ: -0.25 }, // Pinky
      ];
      fingerSpecs.forEach((f) => {
        const finger = new THREE.Mesh(
          new THREE.CapsuleGeometry(f.r, f.len, 10, 18),
          mats.sculptedAlabaster,
        );
        finger.scale.set(1.0, 1.0, 0.68);
        finger.position.set(f.x, f.y, 0.005);
        finger.rotation.z = f.rotZ;
        finger.castShadow = true;
        palmGroup.add(finger);
      });

      // Tiny recessed warm-bronze celestial seal dot at palm center
      const palmDot = new THREE.Mesh(
        new THREE.SphereGeometry(0.018, 18, 18),
        mats.warmBronze,
      );
      palmDot.scale.set(1, 1, 0.5);
      palmDot.position.set(0, -0.012, 0.032);
      palmGroup.add(palmDot);
    } else if (meta.id === 'contact') {
      // 5. CONTACT (Soft Peach #F7DDD0):
      // Warm brushed brass/bronze sculptural astrolabe & companion bronze bell seated on a stone plinth.
      const stonePlinthLower = new THREE.Mesh(
        new RoundedBoxGeometry(0.88, 0.072, 0.74, 4, 0.02),
        mats.carvedCreamStone,
      );
      stonePlinthLower.position.y = 0.036;
      stonePlinthLower.castShadow = true;
      stonePlinthLower.receiveShadow = true;
      proceduralGroup.add(stonePlinthLower);

      const stonePlinthUpper = new THREE.Mesh(
        new RoundedBoxGeometry(0.68, 0.046, 0.56, 4, 0.015),
        mats.carraraMarble,
      );
      stonePlinthUpper.position.set(-0.04, 0.095, -0.02);
      stonePlinthUpper.castShadow = true;
      stonePlinthUpper.receiveShadow = true;
      proceduralGroup.add(stonePlinthUpper);

      // Hero Warm Brushed Brass / Bronze Sculptural Astrolabe (Armillary Sphere)
      const astrolabeGroup = new THREE.Group();
      astrolabeGroup.position.set(-0.11, 0.118, -0.04);
      proceduralGroup.add(astrolabeGroup);

      // Turned bronze pedestal foot & baluster cradle stem
      const stemPts = [
        new THREE.Vector2(0.001, 0),
        new THREE.Vector2(0.155, 0),
        new THREE.Vector2(0.16, 0.016),
        new THREE.Vector2(0.125, 0.038),
        new THREE.Vector2(0.068, 0.072),
        new THREE.Vector2(0.042, 0.125),
        new THREE.Vector2(0.056, 0.165),
        new THREE.Vector2(0.034, 0.205),
        new THREE.Vector2(0.058, 0.232),
      ];
      const astroStem = new THREE.Mesh(new THREE.LatheGeometry(stemPts, 40), mats.warmBronze);
      astroStem.castShadow = true;
      astroStem.receiveShadow = true;
      astrolabeGroup.add(astroStem);

      // Outer stationary graduated meridian ring
      const outerMeridian = new THREE.Mesh(
        new THREE.TorusGeometry(0.315, 0.017, 20, 72),
        mats.warmBronze,
      );
      outerMeridian.position.y = 0.54;
      outerMeridian.castShadow = true;
      astrolabeGroup.add(outerMeridian);

      // Zenith hanging crown finial
      const crownFinial = new THREE.Mesh(
        new THREE.TorusGeometry(0.042, 0.009, 12, 28),
        mats.brushedBrass,
      );
      crownFinial.position.y = 0.895;
      astrolabeGroup.add(crownFinial);

      // Nested rotating armillary gimbal rings & central celestial sphere
      const gimbalGroup = new THREE.Group();
      gimbalGroup.position.y = 0.54;
      gimbalGroup.rotation.z = 0.38;
      astrolabeGroup.add(gimbalGroup);

      // Wide beveled ecliptic ring
      const eclipticBand = new THREE.Mesh(
        new THREE.TorusGeometry(0.262, 0.015, 18, 64),
        mats.brushedBrass,
      );
      eclipticBand.rotation.x = Math.PI / 2 + 0.42;
      eclipticBand.castShadow = true;
      gimbalGroup.add(eclipticBand);

      // Equatorial ring
      const equatorRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.252, 0.011, 16, 64),
        mats.warmBronze,
      );
      equatorRing.rotation.x = Math.PI / 2;
      equatorRing.castShadow = true;
      gimbalGroup.add(equatorRing);

      // Inner colure meridian ring
      const colureRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.205, 0.0095, 14, 56),
        mats.brushedBrass,
      );
      colureRing.rotation.y = Math.PI / 2;
      gimbalGroup.add(colureRing);

      // Diagonal polar axis spear with arrow tip
      const axisRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.0075, 0.0075, 0.72, 16),
        mats.warmBronze,
      );
      axisRod.castShadow = true;
      gimbalGroup.add(axisRod);

      const arrowTip = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.068, 16), mats.brushedBrass);
      arrowTip.position.y = 0.375;
      gimbalGroup.add(arrowTip);

      // Central sculpted alabaster & brass celestial core sphere
      const celestialCore = new THREE.Mesh(
        new THREE.SphereGeometry(0.068, 32, 32),
        mats.sculptedAlabaster,
      );
      celestialCore.castShadow = true;
      gimbalGroup.add(celestialCore);

      const coreBand = new THREE.Mesh(
        new THREE.TorusGeometry(0.072, 0.007, 12, 36),
        mats.brushedBrass,
      );
      coreBand.rotation.x = Math.PI / 2;
      gimbalGroup.add(coreBand);

      floatMesh = gimbalGroup;

      // Companion Warm Brushed Bronze Sculptural Museum Bell seated on the stone plinth front-right
      const bellGroup = new THREE.Group();
      bellGroup.position.set(0.26, 0.072, 0.17);
      proceduralGroup.add(bellGroup);

      const bellPts = [
        new THREE.Vector2(0.118, 0),
        new THREE.Vector2(0.112, 0.018),
        new THREE.Vector2(0.088, 0.055),
        new THREE.Vector2(0.072, 0.115),
        new THREE.Vector2(0.068, 0.165),
        new THREE.Vector2(0.052, 0.205),
        new THREE.Vector2(0.022, 0.222),
        new THREE.Vector2(0.016, 0.252),
        new THREE.Vector2(0.032, 0.275),
        new THREE.Vector2(0.022, 0.295),
        new THREE.Vector2(0.001, 0.302),
      ];
      const bellMesh = new THREE.Mesh(new THREE.LatheGeometry(bellPts, 44), mats.warmBronze);
      bellMesh.castShadow = true;
      bellMesh.receiveShadow = true;
      bellGroup.add(bellMesh);

      const bellRimFillet = new THREE.Mesh(
        new THREE.TorusGeometry(0.086, 0.006, 12, 36),
        mats.brushedBrass,
      );
      bellRimFillet.rotation.x = Math.PI / 2;
      bellRimFillet.position.y = 0.056;
      bellGroup.add(bellRimFillet);

      const bellClapper = new THREE.Mesh(
        new THREE.SphereGeometry(0.024, 18, 18),
        mats.brushedBrass,
      );
      bellClapper.position.y = 0.024;
      bellGroup.add(bellClapper);
    }

    attachOptionalGlbSculpture(meta.id, artifactGroup, proceduralGroup);

    // Invisible simplified hit-box proxy for smooth, generous hover & tap raycasting
    const hitProxy = new THREE.Mesh(
      new THREE.BoxGeometry(plinthSize.w + 0.38, meta.labelHeight + 0.15, plinthSize.d + 0.38),
      invisibleHitMat,
    );
    hitProxy.position.y = (meta.labelHeight + 0.15) / 2;
    hitProxy.userData.sectionId = meta.id;
    root.add(hitProxy);

    // Tag all descendants with userData.sectionId too
    root.traverse((child) => {
      child.userData.sectionId = meta.id;
    });

    exhibits.push({
      sectionId: meta.id,
      root,
      artifactGroup,
      floatMesh,
      highlightRing,
      hitProxy,
      baseArtifactY: topY,
      labelAnchor: new THREE.Vector3(
        meta.worldPosition[0],
        meta.labelHeight,
        meta.worldPosition[2],
      ),
      phase: idx * 1.15,
    });
  });

  return exhibits;
}
