import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  getActivePortraitImage,
  ROOM_ESTABLISHING_CAMERA,
  ROOM_EXHIBITS,
  type SectionId,
} from '../data/exhibitionData';
import {
  checkWebGlSupport,
  createAlabasterTextures,
  createBrushedBrassTextures,
  createCarraraMarbleTextures,
  createCarvedCreamStoneTextures,
  createContactShadowTexture,
  createGalleryEnvironment,
  createLinearShadowGradientTexture,
  createParquetFloorTextures,
  createPlinthFloorShadowTexture,
  createTravertineTextures,
  createWarmPlasterTextures,
  createWovenRugTextures,
  disposeObject3D,
  prefersReducedMotion,
  scheduleAfterDraw,
} from '../three/webglUtils';
import {
  createGalleryMaterials,
  createGalleryRoom,
  createRoomExhibits,
  type RoomExhibitObject,
} from '../three/sculptures';
import { SquiggleAccent } from './SquiggleAccent';

const EXHIBIT_TAG_THEME: Record<
  SectionId,
  { pastel: string; ink: string; tiltClass: string }
> = {
  'about-me': { pastel: '#F9D8E4', ink: '#7B2547', tiltClass: '-rotate-2' },
  'my-work': { pastel: '#CDE8F5', ink: '#174E6B', tiltClass: 'rotate-[1.5deg]' },
  school: { pastel: '#F7F6B8', ink: '#5E5806', tiltClass: '-rotate-[1.5deg]' },
  sidequests: { pastel: '#E5DCF7', ink: '#4A337D', tiltClass: 'rotate-2' },
  contact: { pastel: '#F7DDD0', ink: '#8C3820', tiltClass: '-rotate-1' },
};

interface MuseumRoomCanvasProps {
  activeSection: SectionId | null;
  resetNonce: number;
  onSelectSection: (sectionId: SectionId) => void;
  onTweenArrived: (sectionId: SectionId | null) => void;
  onSkipToIndex?: () => void;
}

interface HoverPlacardState {
  id: SectionId;
  accession: string;
  label: string;
  subtitle: string;
  x: number;
  y: number;
}

interface CameraTween {
  active: boolean;
  startTime: number;
  duration: number;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
  destination: SectionId | null;
}

const _raycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();
const _projVec = new THREE.Vector3();
const _forwardVec = new THREE.Vector3();
const _rightVec = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _brassBaseColor = new THREE.Color(0xd0aa6e);
const _brassHighlightColor = new THREE.Color(0xe6b47c);
const _emissiveOff = new THREE.Color(0x000000);
const _emissiveWarm = new THREE.Color(0x4a2614);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function MuseumRoomCanvas({
  activeSection,
  resetNonce,
  onSelectSection,
  onTweenArrived,
  onSkipToIndex,
}: MuseumRoomCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeSectionRef = useRef<SectionId | null>(activeSection);
  const onSelectRef = useRef(onSelectSection);
  const onArrivedRef = useRef(onTweenArrived);
  const triggerTweenRef = useRef<((dest: SectionId | null) => void) | null>(null);

  const [hoveredPlacard, setHoveredPlacard] = useState<HoverPlacardState | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);

  activeSectionRef.current = activeSection;
  onSelectRef.current = onSelectSection;
  onArrivedRef.current = onTweenArrived;

  // Trigger camera tween whenever activeSection or resetNonce updates
  useEffect(() => {
    if (triggerTweenRef.current) {
      triggerTweenRef.current(activeSection);
    }
  }, [activeSection, resetNonce]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { available, isSoftwareGl } = checkWebGlSupport();
    if (!available) {
      setFallbackMode(true);
      return;
    }

    const reducedMotion = prefersReducedMotion();

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe6dccd);
    scene.fog = new THREE.Fog(0xe4d9c9, 17, 34);

    const initW = container.clientWidth || window.innerWidth;
    const initH = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.4, 55);
    camera.position.set(...ROOM_ESTABLISHING_CAMERA.position);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallbackMode(true);
      return;
    }
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.88;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const envTarget = createGalleryEnvironment(renderer);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.48;

    // Deep 3D sculptural museum lighting rig: raking left-front key sunlight + rich shadow-side contrast
    const hemiLight = new THREE.HemisphereLight(0xf2e6d2, 0x6b5a48, 0.46);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffe9c8, 1.42);
    keyLight.position.set(-6.8, 6.4, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    const shadowRes = isSoftwareGl ? 1024 : 2048;
    keyLight.shadow.mapSize.set(shadowRes, shadowRes);
    keyLight.shadow.camera.left = -8.4;
    keyLight.shadow.camera.right = 8.4;
    keyLight.shadow.camera.top = 7.4;
    keyLight.shadow.camera.bottom = -7.4;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.03;
    scene.add(keyLight);

    // Subtle cool-neutral shadow-side architectural bounce so shadowed faces stay readable without flattening
    const coolBounce = new THREE.DirectionalLight(0xd9e1e8, 0.24);
    coolBounce.position.set(7.4, 3.8, 4.2);
    scene.add(coolBounce);

    // Warm gallery ceiling spotlight grazing the salon center & back portrait wall
    const gallerySpot = new THREE.SpotLight(0xffe6c0, 3.0, 15, Math.PI / 3.1, 0.85, 1.35);
    gallerySpot.position.set(-1.6, 4.95, 1.6);
    gallerySpot.target.position.set(0.2, 1.4, -3.8);
    scene.add(gallerySpot);
    scene.add(gallerySpot.target);

    // Soft warm skylight glow inside the rear gallery chamber for deep multi-room contrast
    const rearAlcoveGlow = new THREE.PointLight(0xffddb0, 0.95, 9.0, 1.6);
    rearAlcoveGlow.position.set(1.75, 3.9, -7.2);
    scene.add(rearAlcoveGlow);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const travertine = createTravertineTextures(maxAniso);
    const carrara = createCarraraMarbleTextures(maxAniso);
    const creamStone = createCarvedCreamStoneTextures(maxAniso);
    const alabaster = createAlabasterTextures(maxAniso);
    const brushedBrassTex = createBrushedBrassTextures(maxAniso);
    const parquetFloor = createParquetFloorTextures(maxAniso);
    const warmPlaster = createWarmPlasterTextures(maxAniso);
    const wovenRug = createWovenRugTextures(maxAniso);
    const archAoTex = createLinearShadowGradientTexture();
    const contactShadowTex = createContactShadowTexture();
    const floorShadowTex = createPlinthFloorShadowTexture();
    const mats = createGalleryMaterials(
      {
        travertineMap: travertine.map,
        travertineRoughnessMap: travertine.roughnessMap,
        carrara,
        creamStone,
        alabaster,
        brushedBrass: brushedBrassTex,
        parquetFloor,
        warmPlaster,
        wovenRug,
        archAoMap: archAoTex,
        contactShadowMap: contactShadowTex,
        floorShadowMap: floorShadowTex,
      },
      isSoftwareGl,
    );

    const galleryRoom = createGalleryRoom(mats, getActivePortraitImage(), maxAniso);
    scene.add(galleryRoom);

    const exhibits: RoomExhibitObject[] = createRoomExhibits(mats);
    const hitProxies: THREE.Object3D[] = [];
    exhibits.forEach((ex) => {
      scene.add(ex.root);
      hitProxies.push(ex.hitProxy);
    });

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...ROOM_ESTABLISHING_CAMERA.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.065;
    controls.enablePan = false;
    controls.rotateSpeed = 0.72;
    controls.zoomSpeed = 0.85;
    controls.minDistance = 2.6;
    controls.maxDistance = 13.4;
    controls.minPolarAngle = 0.24;
    controls.maxPolarAngle = Math.PI / 2 - 0.07;
    controls.minAzimuthAngle = -Math.PI * 0.42;
    controls.maxAzimuthAngle = Math.PI * 0.42;
    controls.update();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Camera Tween state
    const tween: CameraTween = {
      active: false,
      startTime: 0,
      duration: 750,
      fromPos: new THREE.Vector3(),
      toPos: new THREE.Vector3(),
      fromTarget: new THREE.Vector3(),
      toTarget: new THREE.Vector3(),
      destination: null,
    };

    const startCameraTween = (destination: SectionId | null) => {
      const rect = container.getBoundingClientRect();
      const isDesktop = (rect.width || window.innerWidth) >= 768;

      tween.fromPos.copy(camera.position);
      tween.fromTarget.copy(controls.target);

      if (destination === null) {
        tween.toPos.set(...ROOM_ESTABLISHING_CAMERA.position);
        tween.toTarget.set(...ROOM_ESTABLISHING_CAMERA.target);
        // Slightly widen establishing distance on narrow portrait mobile so all 5 exhibits breathe
        if (!isDesktop) {
          tween.toPos.set(0, 4.5, 11.4);
          tween.toTarget.set(0, 0.95, -0.35);
        }
      } else {
        const meta = ROOM_EXHIBITS.find((e) => e.id === destination);
        if (!meta) return;
        tween.toPos.set(...meta.cameraPreset.position);
        tween.toTarget.set(...meta.cameraPreset.target);

        if (isDesktop) {
          // Subtle balanced gallery framing centered on the exhibit's sculptural axis
          _forwardVec.subVectors(tween.toTarget, tween.toPos).normalize();
          _rightVec.crossVectors(_forwardVec, _upVec).normalize();
          tween.toPos.addScaledVector(_rightVec, 0.08);
        } else {
          // On mobile, keep exhibit comfortably visible in upper-center viewport
          tween.toTarget.y -= 0.14;
          tween.toPos.y += 0.12;
        }
      }

      tween.destination = destination;

      if (reducedMotion) {
        camera.position.copy(tween.toPos);
        controls.target.copy(tween.toTarget);
        controls.update();
        tween.active = false;
        onArrivedRef.current(destination);
        return;
      }

      // Briefly disable user orbit damping during smooth 750ms cubic ease-in-out flight
      controls.enableDamping = false;
      controls.enabled = false;
      tween.startTime = performance.now();
      tween.duration = 750;
      tween.active = true;
    };

    triggerTweenRef.current = startCameraTween;

    // Initial narrow-screen framing adjustment on mount
    if (initW < 768 && !activeSectionRef.current) {
      camera.position.set(0, 4.5, 11.4);
      controls.target.set(0, 0.95, -0.35);
      controls.update();
    }

    // Hover & Click Raycasting
    let hoveredId: SectionId | null = null;
    let lastRaycastMs = 0;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let isPointerDown = false;
    let contextLost = false;

    const pickSection = (clientX: number, clientY: number): SectionId | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointerNdc, camera);
      const hits = _raycaster.intersectObjects(hitProxies, false);
      if (hits.length > 0 && typeof hits[0].object.userData.sectionId === 'string') {
        return hits[0].object.userData.sectionId as SectionId;
      }
      return null;
    };

    const projectLabel = (id: SectionId | null) => {
      if (!id) {
        setHoveredPlacard((prev) => (prev ? null : prev));
        return;
      }
      const ex = exhibits.find((item) => item.sectionId === id);
      const meta = ROOM_EXHIBITS.find((item) => item.id === id);
      if (!ex || !meta) return;

      const rect = renderer.domElement.getBoundingClientRect();
      _projVec.copy(ex.labelAnchor);
      _projVec.project(camera);

      const x = ((_projVec.x + 1) / 2) * rect.width;
      const y = ((-_projVec.y + 1) / 2) * rect.height;

      const clampedX = THREE.MathUtils.clamp(x, 110, Math.max(110, rect.width - 110));
      const clampedY = THREE.MathUtils.clamp(y, 82, Math.max(82, rect.height - 80));

      setHoveredPlacard({
        id: meta.id,
        accession: meta.accession,
        label: meta.label,
        subtitle: meta.subtitle,
        x: clampedX,
        y: clampedY,
      });
    };

    const onPointerDown = (e: PointerEvent) => {
      isPointerDown = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastRaycastMs < 36) return;
      lastRaycastMs = now;

      if (tween.active) {
        hoveredId = null;
        renderer.domElement.style.cursor = 'default';
        projectLabel(null);
        return;
      }

      const found = pickSection(e.clientX, e.clientY);
      hoveredId = found;
      renderer.domElement.style.cursor = found ? 'pointer' : isPointerDown ? 'grabbing' : 'grab';
      projectLabel(found);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isPointerDown) return;
      isPointerDown = false;
      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (dist < 6 && !tween.active) {
        const clickedId = pickSection(e.clientX, e.clientY);
        if (clickedId) {
          hoveredId = null;
          projectLabel(null);
          onSelectRef.current(clickedId);
        }
      }
      renderer.domElement.style.cursor = hoveredId ? 'pointer' : 'grab';
    };

    const onPointerLeave = () => {
      isPointerDown = false;
      hoveredId = null;
      renderer.domElement.style.cursor = 'default';
      projectLabel(null);
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
    };

    const onContextRestored = () => {
      contextLost = false;
    };

    const canvasEl = renderer.domElement;
    canvasEl.style.cursor = 'grab';
    canvasEl.addEventListener('pointerdown', onPointerDown);
    canvasEl.addEventListener('pointermove', onPointerMove);
    canvasEl.addEventListener('pointerup', onPointerUp);
    canvasEl.addEventListener('pointerleave', onPointerLeave);
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let disposed = false;
    let frameId = 0;
    let timerId = 0;
    let elapsed = 0;
    let lastTime = performance.now();

    const tick = () => {
      if (disposed) return;

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!contextLost) {
        if (!reducedMotion) {
          elapsed += dt;
        }

        // Advance camera cubic ease-in-out tween if active
        if (tween.active) {
          const progress = Math.min(1, (now - tween.startTime) / tween.duration);
          const eased = easeInOutCubic(progress);

          camera.position.lerpVectors(tween.fromPos, tween.toPos, eased);
          controls.target.lerpVectors(tween.fromTarget, tween.toTarget, eased);
          camera.lookAt(controls.target);

          if (progress >= 1) {
            tween.active = false;
            controls.enabled = true;
            controls.enableDamping = !isSoftwareGl;
            controls.update();
            onArrivedRef.current(tween.destination);
          }
        } else {
          controls.update();
        }

        // Gentle idle breathing/float + hover/active highlight elevation for each exhibit
        for (let i = 0; i < exhibits.length; i++) {
          const ex = exhibits[i];
          const isHovered = hoveredId === ex.sectionId;
          const isActive = activeSectionRef.current === ex.sectionId;
          const emphasized = isHovered || isActive;

          const liftTarget = isHovered ? 0.13 : isActive ? 0.08 : 0;
          const breath = !reducedMotion ? Math.sin(elapsed * 1.15 + ex.phase) * 0.012 : 0;

          ex.artifactGroup.position.y = THREE.MathUtils.damp(
            ex.artifactGroup.position.y,
            ex.baseArtifactY + liftTarget + breath,
            6.5,
            dt,
          );

          if (ex.floatMesh && !reducedMotion) {
            ex.floatMesh.rotation.y += dt * (emphasized ? 0.65 : 0.24);
          }

          // Subtle brass collar scale & warmth highlight
          const ringScale = emphasized ? 1.035 : 1.0;
          const curScale = THREE.MathUtils.damp(ex.highlightRing.scale.x, ringScale, 7.0, dt);
          ex.highlightRing.scale.set(curScale, 1, curScale);

          const collarMat = ex.highlightRing.material as THREE.MeshPhysicalMaterial;
          collarMat.color.lerp(emphasized ? _brassHighlightColor : _brassBaseColor, Math.min(1, dt * 8));
          collarMat.emissive.lerp(emphasized ? _emissiveWarm : _emissiveOff, Math.min(1, dt * 8));
        }

        // Keep floating placard locked above hovered sculpture even while orbiting
        if (hoveredId && !tween.active) {
          projectLabel(hoveredId);
        }

        renderer.render(scene, camera);
      }

      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      triggerTweenRef.current = null;
      cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      resizeObserver.disconnect();
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      canvasEl.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('pointerup', onPointerUp);
      canvasEl.removeEventListener('pointerleave', onPointerLeave);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);
      controls.dispose();
      disposeObject3D(scene);
      Object.values(mats).forEach((m) => m.dispose());
      [
        travertine.map,
        travertine.roughnessMap,
        carrara.map,
        carrara.roughnessMap,
        carrara.bumpMap,
        creamStone.map,
        creamStone.roughnessMap,
        creamStone.bumpMap,
        alabaster.map,
        alabaster.roughnessMap,
        alabaster.bumpMap,
        brushedBrassTex.map,
        brushedBrassTex.roughnessMap,
        brushedBrassTex.bumpMap,
        parquetFloor.map,
        parquetFloor.roughnessMap,
        parquetFloor.bumpMap,
        warmPlaster.map,
        warmPlaster.roughnessMap,
        warmPlaster.bumpMap,
        wovenRug.map,
        wovenRug.roughnessMap,
        wovenRug.bumpMap,
        archAoTex,
        contactShadowTex,
        floorShadowTex,
      ].forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div
        data-route="room"
        className="route-page-canvas flex h-full w-full flex-col items-center justify-center px-6 py-20"
      >
        <p className="museum-caption text-[#C81D25]">ISSUE 01 · INTERACTIVE STUDIO ROOM</p>
        <p className="mt-2 font-serif text-4xl tracking-[-0.03em] text-[#111111]">
          Pick a Corner to Explore
        </p>
        <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROOM_EXHIBITS.map((ex) => {
            const tagTheme = EXHIBIT_TAG_THEME[ex.id];
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => onSelectSection(ex.id)}
                className="group relative cursor-pointer text-left"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[2px] border-[1.5px] border-[#111111]"
                  style={{ backgroundColor: tagTheme.pastel }}
                />
                <span className="relative flex flex-col rounded-[2px] border-[1.5px] border-[#111111] bg-[#FFFFFF] p-5 transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
                  <span className="font-mono-index text-[10px] font-medium tracking-[0.1em] tabular-nums text-[#C81D25] uppercase">
                    {ex.accession}
                  </span>
                  <span className="mt-2 font-serif text-2xl tracking-[-0.02em] text-[#111111]">
                    {ex.label}
                  </span>
                  <span className="mt-1 text-xs text-[#42403C]">{ex.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const activeTagTheme = hoveredPlacard ? EXHIBIT_TAG_THEME[hoveredPlacard.id] : null;
  const zineSpotAccent =
    hoveredPlacard?.id === 'sidequests'
      ? '#E02B7A'
      : hoveredPlacard?.id === 'school' || hoveredPlacard?.id === 'my-work'
        ? '#2D3A8C'
        : '#C81D25';

  return (
    <div
      data-route="room"
      className="relative h-full w-full overflow-hidden bg-[#F6F4EF]"
    >
      {/* Dedicated WebGL Mount Container */}
      <div ref={mountRef} className="h-full w-full touch-none" />

      {/* Subtle Warm Gallery Perimeter Falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 80% 74% at 50% 48%, transparent 58%, rgba(17, 17, 17, 0.1) 100%)',
        }}
      />

      {/* Warm Handmade Corner Stamp (Bottom-Left) */}
      {!activeSection && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-5 left-5 z-10 hidden select-none sm:bottom-6 sm:left-7 md:block"
        >
          <p className="font-mono-index text-[11px] font-medium tracking-[0.04em] text-[#111111]/80 lowercase">
            welcome to my brain · fae
          </p>
          <SquiggleAccent variant="loop" color="#E02B7A" className="-mt-1 w-24" />
        </div>
      )}

      {/* Subtle Non-Intrusive Skip-to-Index Link for Mobile Visitors & Busy Recruiters (Bottom-Right) */}
      {!activeSection && (
        <div className="no-print absolute right-3 bottom-[72px] z-20 md:right-7 md:bottom-5">
          <button
            type="button"
            onClick={() => (onSkipToIndex ? onSkipToIndex() : onSelectSection('my-work'))}
            className="font-mono-index inline-flex cursor-pointer items-center gap-1.5 rounded-[2px] border border-[#111111] bg-[#F6F4EF]/95 px-3 py-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#111111] lowercase shadow-[2px_2px_0_#111111] transition-all hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[#111111] hover:text-[#FFFFFF]"
          >
            <span>skip to index →</span>
          </button>
        </div>
      )}

      {/* Sharp Printed Zine-Stamp Hover Tag (Zero backdrop-blur over WebGL) */}
      {hoveredPlacard && activeTagTheme && !activeSection && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          style={{
            left: `${hoveredPlacard.x}px`,
            top: `${hoveredPlacard.y}px`,
          }}
        >
          <div className={`relative ${activeTagTheme.tiltClass}`}>
            {/* Crisp hard offset riso plate backing */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-[5px] translate-y-[5px] rounded-[2px] border-[1.5px] border-[#111111]"
              style={{ backgroundColor: zineSpotAccent }}
            />
            {/* Sharp newsprint ink-bordered zine stamp card */}
            <div className="relative rounded-[2px] border-[1.5px] border-[#111111] bg-[#F6F4EF] px-4 py-2.5">
              <div className="flex items-center gap-2.5 whitespace-nowrap">
                <span
                  className="font-mono-index px-1.5 py-0.5 text-[10px] font-medium tracking-[0.08em] tabular-nums text-[#FFFFFF] uppercase"
                  style={{ backgroundColor: zineSpotAccent }}
                >
                  {hoveredPlacard.accession}
                </span>
                <span className="font-serif text-[21px] leading-none tracking-[-0.025em] text-[#111111]">
                  {hoveredPlacard.label}
                </span>
              </div>
              <p className="font-mono-index mt-1.5 border-t border-[#111111]/20 pt-1 text-[10.5px] tracking-[0.03em] text-[#42403C] lowercase whitespace-nowrap">
                {hoveredPlacard.subtitle}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
