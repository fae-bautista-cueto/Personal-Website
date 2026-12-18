import * as THREE from 'three';
import { ROOM_EXHIBITS, type SectionId } from '../data/exhibitionData';

export interface GalleryMaterials {
  travertine: THREE.MeshStandardMaterial;
  parchmentWall: THREE.MeshStandardMaterial;
  floorStone: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  oliveStone: THREE.MeshStandardMaterial;
  alabaster: THREE.MeshStandardMaterial;
  charcoalBronze: THREE.MeshStandardMaterial;
  warmWalnut: THREE.MeshStandardMaterial;
  brushedBrass: THREE.MeshPhysicalMaterial;
  frostedGlass: THREE.MeshPhysicalMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  floorShadow: THREE.MeshBasicMaterial;
  realShadowFloor: THREE.ShadowMaterial;
}

export function createGalleryMaterials(
  travertineMap: THREE.CanvasTexture,
  travertineRoughnessMap: THREE.CanvasTexture,
  contactShadowMap: THREE.CanvasTexture,
  floorShadowMap: THREE.CanvasTexture,
  isSoftwareGl: boolean,
): GalleryMaterials {
  return {
    travertine: new THREE.MeshStandardMaterial({
      color: 0xf7f2eb,
      map: travertineMap,
      roughnessMap: travertineRoughnessMap,
      roughness: 0.84,
      metalness: 0.02,
      envMapIntensity: 0.78,
    }),
    parchmentWall: new THREE.MeshStandardMaterial({
      color: 0xfffcf8,
      roughness: 0.92,
      metalness: 0.0,
      envMapIntensity: 0.45,
    }),
    floorStone: new THREE.MeshStandardMaterial({
      color: 0xf8f3ec,
      map: travertineMap,
      roughnessMap: travertineRoughnessMap,
      roughness: 0.86,
      metalness: 0.02,
      envMapIntensity: 0.56,
    }),
    terracotta: new THREE.MeshStandardMaterial({
      color: 0xd2634e,
      roughness: 0.68,
      metalness: 0.04,
      envMapIntensity: 0.8,
    }),
    oliveStone: new THREE.MeshStandardMaterial({
      color: 0x9ab8c8,
      roughness: 0.64,
      metalness: 0.06,
      envMapIntensity: 0.84,
    }),
    alabaster: new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.34,
      metalness: 0.02,
      envMapIntensity: 0.94,
    }),
    charcoalBronze: new THREE.MeshStandardMaterial({
      color: 0x2d2b26,
      roughness: 0.32,
      metalness: 0.72,
      envMapIntensity: 1.15,
    }),
    warmWalnut: new THREE.MeshStandardMaterial({
      color: 0x5c4636,
      roughness: 0.62,
      metalness: 0.06,
      envMapIntensity: 0.7,
    }),
    brushedBrass: new THREE.MeshPhysicalMaterial({
      color: 0xd0aa6e,
      roughness: 0.2,
      metalness: 0.94,
      clearcoat: 0.38,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.4,
    }),
    frostedGlass: new THREE.MeshPhysicalMaterial({
      color: 0xfffcf6,
      roughness: 0.14,
      metalness: 0.0,
      transmission: isSoftwareGl ? 0 : 0.84,
      transparent: true,
      opacity: isSoftwareGl ? 0.36 : 0.96,
      ior: 1.48,
      thickness: 0.26,
      clearcoat: 0.65,
      depthWrite: false,
      envMapIntensity: 1.15,
    }),
    contactShadow: new THREE.MeshBasicMaterial({
      map: contactShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.46,
    }),
    floorShadow: new THREE.MeshBasicMaterial({
      map: floorShadowMap,
      transparent: true,
      depthWrite: false,
      opacity: 0.72,
    }),
    realShadowFloor: new THREE.ShadowMaterial({
      opacity: 0.16,
      color: 0x292824,
      depthWrite: false,
    }),
  };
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

  const hw = w / 2;
  const hh = h / 2;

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
 * Builds the architectural sunlit museum gallery shell with travertine floor,
 * gallery walls, architectural pilasters, brass inlay lines, and framed portrait.
 */
export function createGalleryRoom(
  mats: GalleryMaterials,
  portraitUrl: string,
  maxAnisotropy: number,
): THREE.Group {
  const room = new THREE.Group();

  // Wide limestone gallery floor
  const floor = new THREE.Mesh(new THREE.CircleGeometry(18, 72), mats.floorStone);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  floor.receiveShadow = true;
  room.add(floor);

  // Subtle floor brass architectural gallery circle inlay framing the 5 exhibits
  const floorRing = new THREE.Mesh(
    new THREE.RingGeometry(4.42, 4.46, 96),
    mats.brushedBrass,
  );
  floorRing.rotation.x = -Math.PI / 2;
  floorRing.position.y = 0.006;
  room.add(floorRing);

  const innerFloorRing = new THREE.Mesh(
    new THREE.RingGeometry(2.58, 2.6, 84),
    mats.oliveStone,
  );
  innerFloorRing.rotation.x = -Math.PI / 2;
  innerFloorRing.position.y = 0.005;
  room.add(innerFloorRing);

  // Real shadow receiver overlay (extra soft depth)
  const shadowCatcher = new THREE.Mesh(new THREE.PlaneGeometry(24, 20), mats.realShadowFloor);
  shadowCatcher.rotation.x = -Math.PI / 2;
  shadowCatcher.position.y = 0.004;
  shadowCatcher.receiveShadow = true;
  room.add(shadowCatcher);

  // Back architectural museum wall (curved-alcove gallery feeling via 3 angled wall panels)
  const backWall = new THREE.Mesh(
    createBeveledBoxGeometry(11.6, 5.6, 0.28, 0.02),
    mats.parchmentWall,
  );
  backWall.position.set(0, 2.8, -5.25);
  backWall.receiveShadow = true;
  room.add(backWall);

  // Recessed shadow-gap dark bronze baseboard along back wall
  const baseboard = new THREE.Mesh(
    new THREE.BoxGeometry(11.56, 0.14, 0.31),
    mats.charcoalBronze,
  );
  baseboard.position.set(0, 0.07, -5.24);
  room.add(baseboard);

  // Left and right architectural wing walls framing the crescent gently
  const leftWall = new THREE.Mesh(
    createBeveledBoxGeometry(7.2, 5.6, 0.28, 0.02),
    mats.parchmentWall,
  );
  leftWall.position.set(-7.35, 2.8, -2.35);
  leftWall.rotation.y = 0.72;
  leftWall.receiveShadow = true;
  room.add(leftWall);

  const rightWall = new THREE.Mesh(
    createBeveledBoxGeometry(7.2, 5.6, 0.28, 0.02),
    mats.parchmentWall,
  );
  rightWall.position.set(7.35, 2.8, -2.35);
  rightWall.rotation.y = -0.72;
  rightWall.receiveShadow = true;
  room.add(rightWall);

  // Architectural gallery pilasters along the back wall
  [-4.4, 4.4].forEach((x) => {
    const pilaster = new THREE.Mesh(
      createBeveledBoxGeometry(0.46, 5.6, 0.42, 0.02),
      mats.travertine,
    );
    pilaster.position.set(x, 2.8, -5.06);
    pilaster.castShadow = true;
    pilaster.receiveShadow = true;
    room.add(pilaster);
  });

  // Subtle brass picture-rail trim high on the back wall
  const brassRail = new THREE.Mesh(
    new THREE.BoxGeometry(11.2, 0.025, 0.04),
    mats.brushedBrass,
  );
  brassRail.position.set(0, 4.55, -5.08);
  room.add(brassRail);

  // Framed editorial portrait of Faye hung gracefully on the gallery back wall
  const frameGroup = new THREE.Group();
  frameGroup.position.set(-2.55, 2.65, -5.06);

  const outerFrame = new THREE.Mesh(
    createBeveledBoxGeometry(1.58, 2.02, 0.08, 0.015),
    mats.charcoalBronze,
  );
  outerFrame.castShadow = true;
  frameGroup.add(outerFrame);

  const matBoard = new THREE.Mesh(
    new THREE.BoxGeometry(1.44, 1.88, 0.088),
    mats.alabaster,
  );
  frameGroup.add(matBoard);

  // Portrait artwork texture (loads Faye's editorial portrait with clean warm fallback)
  const portraitMat = new THREE.MeshStandardMaterial({
    color: 0xe6d8c5,
    roughness: 0.65,
    metalness: 0.02,
  });

  const loader = new THREE.TextureLoader();
  loader.load(
    portraitUrl,
    (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(maxAnisotropy, 8);
      portraitMat.map = tex;
      portraitMat.color.setHex(0xffffff);
      portraitMat.needsUpdate = true;
    },
    undefined,
    () => {
      // Keep warm ivory fallback silently if texture fails
    },
  );

  const portraitCanvas = new THREE.Mesh(new THREE.PlaneGeometry(1.18, 1.56), portraitMat);
  portraitCanvas.position.z = 0.048;
  frameGroup.add(portraitCanvas);

  // Subtle brass gallery wall placard next to portrait
  const wallPlacard = new THREE.Mesh(
    createBeveledBoxGeometry(0.42, 0.24, 0.02, 0.004),
    mats.brushedBrass,
  );
  wallPlacard.position.set(1.12, -0.58, 0.01);
  frameGroup.add(wallPlacard);

  room.add(frameGroup);

  // Complementary minimalist relief sculpture panel on right side of back wall
  const reliefGroup = new THREE.Group();
  reliefGroup.position.set(2.55, 2.65, -5.06);

  const reliefBacking = new THREE.Mesh(
    createBeveledBoxGeometry(1.62, 1.84, 0.06, 0.012),
    mats.travertine,
  );
  reliefBacking.castShadow = true;
  reliefGroup.add(reliefBacking);

  const reliefArch = new THREE.Mesh(
    new THREE.TorusGeometry(0.48, 0.065, 16, 48, Math.PI),
    mats.terracotta,
  );
  reliefArch.position.set(0, -0.1, 0.05);
  reliefGroup.add(reliefArch);

  const reliefBar = new THREE.Mesh(
    createBeveledBoxGeometry(0.96, 0.08, 0.08, 0.01),
    mats.oliveStone,
  );
  reliefBar.position.set(0, -0.25, 0.05);
  reliefGroup.add(reliefBar);

  const reliefOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 24, 24),
    mats.brushedBrass,
  );
  reliefOrb.position.set(0, 0.22, 0.08);
  reliefGroup.add(reliefOrb);

  room.add(reliefGroup);

  return room;
}

/**
 * Helper for a museum pedestal base with crisp floor grounding shadow & highlight collar.
 */
function buildPlinthBase(
  mats: GalleryMaterials,
  width: number,
  height: number,
  depth: number,
): {
  baseGroup: THREE.Group;
  topY: number;
  highlightRing: THREE.Mesh;
} {
  const baseGroup = new THREE.Group();

  // Crisp grounded floor shadow beneath plinth
  const floorShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 2.1, depth * 2.1),
    mats.floorShadow,
  );
  floorShadow.rotation.x = -Math.PI / 2;
  floorShadow.position.y = 0.012;
  floorShadow.renderOrder = 1;
  baseGroup.add(floorShadow);

  // Recessed shadow reveal
  const reveal = new THREE.Mesh(
    createBeveledBoxGeometry(width * 0.84, 0.08, depth * 0.84, 0.01),
    mats.charcoalBronze,
  );
  reveal.position.y = 0.04;
  reveal.castShadow = true;
  baseGroup.add(reveal);

  // Main beveled travertine plinth column
  const column = new THREE.Mesh(
    createBeveledBoxGeometry(width, height, depth, 0.024),
    mats.travertine,
  );
  column.position.y = 0.08 + height / 2;
  column.castShadow = true;
  column.receiveShadow = true;
  baseGroup.add(column);

  // Brushed brass perimeter collar (brightens/scales gently on hover & selection)
  const collarMat = mats.brushedBrass.clone();
  const highlightRing = new THREE.Mesh(
    createBeveledBoxGeometry(width * 0.94, 0.022, depth * 0.94, 0.004),
    collarMat,
  );
  highlightRing.position.y = 0.08 + height + 0.011;
  baseGroup.add(highlightRing);

  const topY = 0.08 + height + 0.022;

  // Soft radial contact shadow directly beneath sculpture object
  const topShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(width * 0.82, depth * 0.82),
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
 * Creates the EXACT FIVE clickable 3D exhibits arranged in the museum room,
 * each tagged with userData.sectionId for raycasting & camera focus presets.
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
    );
    root.add(baseGroup);

    const artifactGroup = new THREE.Group();
    artifactGroup.position.y = topY;
    root.add(artifactGroup);

    let floatMesh: THREE.Object3D | undefined;

    if (meta.id === 'about-me') {
      // 1. ABOUT ME: Sculpted brass-bound dossier / monograph plinth
      const lecternStand = new THREE.Mesh(
        createBeveledBoxGeometry(0.76, 0.14, 0.56, 0.015),
        mats.charcoalBronze,
      );
      lecternStand.position.set(0, 0.08, 0);
      lecternStand.rotation.x = 0.24;
      lecternStand.castShadow = true;
      artifactGroup.add(lecternStand);

      // Brass-bound open monograph book cover + cotton pages
      const cover = new THREE.Mesh(
        createBeveledBoxGeometry(0.84, 0.04, 0.62, 0.008),
        mats.terracotta,
      );
      cover.position.set(0, 0.17, 0.02);
      cover.rotation.x = 0.24;
      cover.castShadow = true;
      artifactGroup.add(cover);

      const leftPage = new THREE.Mesh(
        createBeveledBoxGeometry(0.38, 0.055, 0.56, 0.008),
        mats.alabaster,
      );
      leftPage.position.set(-0.2, 0.215, 0.02);
      leftPage.rotation.set(0.24, 0, -0.06);
      leftPage.castShadow = true;
      artifactGroup.add(leftPage);

      const rightPage = new THREE.Mesh(
        createBeveledBoxGeometry(0.38, 0.055, 0.56, 0.008),
        mats.alabaster,
      );
      rightPage.position.set(0.2, 0.215, 0.02);
      rightPage.rotation.set(0.24, 0, 0.06);
      rightPage.castShadow = true;
      artifactGroup.add(rightPage);

      // Brass spine & three binding rings
      const spine = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 0.58, 16),
        mats.brushedBrass,
      );
      spine.rotation.x = Math.PI / 2 + 0.24;
      spine.position.set(0, 0.205, 0.02);
      artifactGroup.add(spine);

      // Subtle floating alabaster poise orb + brass halo above dossier
      const orbGroup = new THREE.Group();
      orbGroup.position.set(0, 0.68, -0.06);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 28, 28), mats.alabaster);
      orb.castShadow = true;
      orbGroup.add(orb);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.22, 0.012, 12, 42),
        mats.brushedBrass,
      );
      ring.rotation.set(0.75, 0.4, 0);
      orbGroup.add(ring);
      artifactGroup.add(orbGroup);
      floatMesh = orbGroup;
    } else if (meta.id === 'my-work') {
      // 2. MY WORK: Architectural vitrine / framed case-study slab
      // Frosted museum display vitrine hood with brass corner frame posts
      const vitrineW = 1.06;
      const vitrineH = 1.02;
      const vitrineD = 0.78;

      const glassHood = new THREE.Mesh(
        createBeveledBoxGeometry(vitrineW, vitrineH, vitrineD, 0.014),
        mats.frostedGlass,
      );
      glassHood.position.y = vitrineH / 2 + 0.02;
      glassHood.renderOrder = 4;
      artifactGroup.add(glassHood);

      // Four slender brushed brass corner rails
      [
        [-vitrineW / 2, -vitrineD / 2],
        [vitrineW / 2, -vitrineD / 2],
        [-vitrineW / 2, vitrineD / 2],
        [vitrineW / 2, vitrineD / 2],
      ].forEach(([cx, cz]) => {
        const post = new THREE.Mesh(
          new THREE.CylinderGeometry(0.012, 0.012, vitrineH + 0.02, 12),
          mats.brushedBrass,
        );
        post.position.set(cx, vitrineH / 2 + 0.02, cz);
        artifactGroup.add(post);
      });

      // Top brass perimeter frame
      const topFrame = new THREE.Mesh(
        createBeveledBoxGeometry(vitrineW + 0.03, 0.022, vitrineD + 0.03, 0.004),
        mats.brushedBrass,
      );
      topFrame.position.y = vitrineH + 0.03;
      artifactGroup.add(topFrame);

      // Layered architectural case-study slabs inside the vitrine
      const slabBack = new THREE.Mesh(
        createBeveledBoxGeometry(0.58, 0.74, 0.08, 0.014),
        mats.oliveStone,
      );
      slabBack.position.set(-0.14, 0.44, -0.14);
      slabBack.rotation.y = 0.16;
      slabBack.castShadow = true;
      artifactGroup.add(slabBack);

      const slabMid = new THREE.Mesh(
        createBeveledBoxGeometry(0.52, 0.64, 0.075, 0.014),
        mats.alabaster,
      );
      slabMid.position.set(0.06, 0.41, 0.02);
      slabMid.rotation.y = -0.1;
      slabMid.castShadow = true;
      artifactGroup.add(slabMid);

      const slabFront = new THREE.Mesh(
        createBeveledBoxGeometry(0.36, 0.48, 0.07, 0.012),
        mats.terracotta,
      );
      slabFront.position.set(0.2, 0.36, 0.18);
      slabFront.rotation.y = -0.22;
      slabFront.castShadow = true;
      artifactGroup.add(slabFront);

      // Floating brass compass ring inside upper vitrine
      const floatingRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.014, 14, 48),
        mats.brushedBrass,
      );
      floatingRing.position.set(-0.08, 0.78, 0.12);
      floatingRing.rotation.set(0.45, 0.3, 0);
      artifactGroup.add(floatingRing);
      floatMesh = floatingRing;
    } else if (meta.id === 'school') {
      // 3. SCHOOL (MMDC): Minimalist study desk / architectural campus model
      // Cantilevered warm walnut tabletop slab
      const deskTop = new THREE.Mesh(
        createBeveledBoxGeometry(1.36, 0.065, 0.92, 0.014),
        mats.warmWalnut,
      );
      deskTop.position.set(0, 0.05, 0);
      deskTop.castShadow = true;
      deskTop.receiveShadow = true;
      artifactGroup.add(deskTop);

      // Architectural pavilion scale model (MMDC campus studio)
      const sitePlate = new THREE.Mesh(
        createBeveledBoxGeometry(0.76, 0.04, 0.58, 0.008),
        mats.alabaster,
      );
      sitePlate.position.set(-0.14, 0.1, 0.02);
      sitePlate.castShadow = true;
      artifactGroup.add(sitePlate);

      const mainWing = new THREE.Mesh(
        createBeveledBoxGeometry(0.42, 0.28, 0.26, 0.012),
        mats.travertine,
      );
      mainWing.position.set(-0.22, 0.26, -0.06);
      mainWing.castShadow = true;
      artifactGroup.add(mainWing);

      const upperStudio = new THREE.Mesh(
        createBeveledBoxGeometry(0.32, 0.18, 0.22, 0.01),
        mats.terracotta,
      );
      upperStudio.position.set(-0.12, 0.48, -0.04);
      upperStudio.castShadow = true;
      artifactGroup.add(upperStudio);

      const courtyardBlock = new THREE.Mesh(
        createBeveledBoxGeometry(0.24, 0.12, 0.22, 0.01),
        mats.oliveStone,
      );
      courtyardBlock.position.set(0.06, 0.18, 0.14);
      courtyardBlock.castShadow = true;
      artifactGroup.add(courtyardBlock);

      // Slender brushed brass architect's desk lamp curving over the model
      const lampStem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.014, 0.018, 0.68, 16),
        mats.brushedBrass,
      );
      lampStem.position.set(0.46, 0.42, -0.22);
      artifactGroup.add(lampStem);

      const lampArm = new THREE.Mesh(
        new THREE.CylinderGeometry(0.012, 0.012, 0.36, 16),
        mats.brushedBrass,
      );
      lampArm.position.set(0.32, 0.72, -0.12);
      lampArm.rotation.set(0.22, 0, Math.PI / 2.4);
      artifactGroup.add(lampArm);

      const lampShade = new THREE.Mesh(
        new THREE.ConeGeometry(0.11, 0.14, 24),
        mats.charcoalBronze,
      );
      lampShade.position.set(0.18, 0.68, -0.04);
      lampShade.rotation.z = 0.28;
      lampShade.castShadow = true;
      artifactGroup.add(lampShade);

      // Stacked study notebooks on right front corner
      const bookA = new THREE.Mesh(
        createBeveledBoxGeometry(0.28, 0.045, 0.36, 0.006),
        mats.charcoalBronze,
      );
      bookA.position.set(0.42, 0.105, 0.18);
      bookA.rotation.y = 0.18;
      bookA.castShadow = true;
      artifactGroup.add(bookA);

      const bookB = new THREE.Mesh(
        createBeveledBoxGeometry(0.24, 0.04, 0.32, 0.006),
        mats.alabaster,
      );
      bookB.position.set(0.41, 0.148, 0.17);
      bookB.rotation.y = -0.08;
      bookB.castShadow = true;
      artifactGroup.add(bookB);

      // Subtle floating brass calibration diamond above the campus model
      const campusBeacon = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.085, 0),
        mats.brushedBrass,
      );
      campusBeacon.position.set(-0.14, 0.84, -0.02);
      artifactGroup.add(campusBeacon);
      floatMesh = campusBeacon;
    } else if (meta.id === 'sidequests') {
      // 4. SIDEQUESTS: Cabinet of curiosities / archive drawer
      const cabinet = new THREE.Mesh(
        createBeveledBoxGeometry(0.86, 0.88, 0.64, 0.02),
        mats.warmWalnut,
      );
      cabinet.position.y = 0.45;
      cabinet.castShadow = true;
      cabinet.receiveShadow = true;
      artifactGroup.add(cabinet);

      // Three archive drawer fronts with brushed brass pulls (middle drawer slightly ajar!)
      [0.2, 0.45, 0.7].forEach((dy, dIdx) => {
        const pullOut = dIdx === 1 ? 0.14 : 0.02;
        const drawerFront = new THREE.Mesh(
          createBeveledBoxGeometry(0.74, 0.2, 0.05, 0.008),
          dIdx === 1 ? mats.terracotta : mats.charcoalBronze,
        );
        drawerFront.position.set(0, dy, 0.31 + pullOut);
        drawerFront.castShadow = true;
        artifactGroup.add(drawerFront);

        const brassPull = new THREE.Mesh(
          createBeveledBoxGeometry(0.18, 0.026, 0.04, 0.004),
          mats.brushedBrass,
        );
        brassPull.position.set(0, dy, 0.35 + pullOut);
        artifactGroup.add(brassPull);

        // Peeking cream poetry/prose folio inside the open middle drawer
        if (dIdx === 1) {
          const folio = new THREE.Mesh(
            createBeveledBoxGeometry(0.62, 0.04, 0.24, 0.005),
            mats.alabaster,
          );
          folio.position.set(0, dy + 0.03, 0.28);
          artifactGroup.add(folio);
        }
      });

      // Glass curiosity bell jar seated on top of cabinet housing floating relic
      const dome = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.42, 32),
        mats.frostedGlass,
      );
      dome.position.set(-0.08, 1.12, 0);
      dome.renderOrder = 4;
      artifactGroup.add(dome);

      const domeBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.27, 0.28, 0.045, 32),
        mats.brushedBrass,
      );
      domeBase.position.set(-0.08, 0.91, 0);
      artifactGroup.add(domeBase);

      const relic = new THREE.Mesh(
        new THREE.TorusKnotGeometry(0.1, 0.03, 48, 12),
        mats.terracotta,
      );
      relic.position.set(-0.08, 1.12, 0);
      relic.castShadow = true;
      artifactGroup.add(relic);
      floatMesh = relic;

      // Olive ceramic vessel beside the bell jar
      const vessel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.11, 0.26, 24),
        mats.oliveStone,
      );
      vessel.position.set(0.26, 1.02, -0.04);
      vessel.castShadow = true;
      artifactGroup.add(vessel);
    } else if (meta.id === 'contact') {
      // 5. CONTACT: Reception plinth with brass wax seal & calligraphy stand
      const tablet = new THREE.Mesh(
        createBeveledBoxGeometry(0.84, 0.055, 0.64, 0.012),
        mats.alabaster,
      );
      tablet.position.set(0, 0.06, 0);
      tablet.rotation.x = 0.12;
      tablet.castShadow = true;
      tablet.receiveShadow = true;
      artifactGroup.add(tablet);

      const brassInlay = new THREE.Mesh(
        createBeveledBoxGeometry(0.76, 0.015, 0.56, 0.003),
        mats.brushedBrass,
      );
      brassInlay.position.set(0, 0.09, 0);
      brassInlay.rotation.x = 0.12;
      artifactGroup.add(brassInlay);

      // Turned brushed-brass wax seal stamp (LatheGeometry)
      const sealPoints = [
        new THREE.Vector2(0.001, 0),
        new THREE.Vector2(0.14, 0),
        new THREE.Vector2(0.14, 0.05),
        new THREE.Vector2(0.075, 0.11),
        new THREE.Vector2(0.055, 0.22),
        new THREE.Vector2(0.1, 0.34),
        new THREE.Vector2(0.09, 0.42),
        new THREE.Vector2(0.001, 0.46),
      ];
      const brassSeal = new THREE.Mesh(
        new THREE.LatheGeometry(sealPoints, 32),
        mats.brushedBrass,
      );
      brassSeal.position.set(-0.18, 0.11, 0.02);
      brassSeal.castShadow = true;
      artifactGroup.add(brassSeal);

      // Terracotta wax impression medallion beside the seal
      const waxImpression = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.12, 0.028, 28),
        mats.terracotta,
      );
      waxImpression.position.set(0.08, 0.115, 0.14);
      waxImpression.rotation.x = 0.12;
      artifactGroup.add(waxImpression);

      // Ceramic inkwell & bronze calligraphy stylus angled cleanly on stand
      const inkwell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.075, 0.105, 0.16, 24),
        mats.charcoalBronze,
      );
      inkwell.position.set(0.24, 0.16, -0.14);
      inkwell.castShadow = true;
      artifactGroup.add(inkwell);

      const stylus = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.016, 0.62, 14),
        mats.brushedBrass,
      );
      stylus.position.set(0.22, 0.42, -0.12);
      stylus.rotation.set(0.22, 0.15, -0.34);
      stylus.castShadow = true;
      artifactGroup.add(stylus);
      floatMesh = stylus;
    }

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
