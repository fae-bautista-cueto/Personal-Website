import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  PORTRAIT_IMAGE,
  ROOM_ESTABLISHING_CAMERA,
  ROOM_EXHIBITS,
  type SectionId,
} from '../data/exhibitionData';
import {
  checkWebGlSupport,
  createContactShadowTexture,
  createGalleryEnvironment,
  createPlinthFloorShadowTexture,
  createTravertineTextures,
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

interface MuseumRoomCanvasProps {
  activeSection: SectionId | null;
  resetNonce: number;
  onSelectSection: (sectionId: SectionId) => void;
  onTweenArrived: (sectionId: SectionId | null) => void;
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
    const bgHex = 0xf6f1e8;
    scene.background = new THREE.Color(bgHex);
    scene.fog = new THREE.Fog(bgHex, 13.5, 25);

    const initW = container.clientWidth || window.innerWidth;
    const initH = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(38, initW / initH, 0.1, 60);
    camera.position.set(...ROOM_ESTABLISHING_CAMERA.position);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.setSize(initW, initH);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const envTarget = createGalleryEnvironment(renderer);
    scene.environment = envTarget.texture;

    // Subtle warm-to-cool museum gallery lighting
    const hemiLight = new THREE.HemisphereLight(0xf2f6fc, 0xd8c8b4, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1dc, 1.82);
    keyLight.position.set(5.5, 9.2, 6.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -7.5;
    keyLight.shadow.camera.right = 7.5;
    keyLight.shadow.camera.top = 7.5;
    keyLight.shadow.camera.bottom = -7.5;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    const coolFill = new THREE.DirectionalLight(0xdce6f5, 0.48);
    coolFill.position.set(-7.5, 4.5, 3.5);
    scene.add(coolFill);

    const warmRim = new THREE.DirectionalLight(0xe5b293, 0.62);
    warmRim.position.set(0, 4.2, -7.2);
    scene.add(warmRim);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const travertine = createTravertineTextures(maxAniso);
    const contactShadowTex = createContactShadowTexture();
    const floorShadowTex = createPlinthFloorShadowTexture();
    const mats = createGalleryMaterials(
      travertine.map,
      travertine.roughnessMap,
      contactShadowTex,
      floorShadowTex,
      isSoftwareGl,
    );

    const galleryRoom = createGalleryRoom(mats, PORTRAIT_IMAGE, maxAniso);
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
          // Shift camera & target slightly right so focused sculpture sits handsomely left of the slide-over panel
          _forwardVec.subVectors(tween.toTarget, tween.toPos).normalize();
          _rightVec.crossVectors(_forwardVec, _upVec).normalize();
          tween.toPos.addScaledVector(_rightVec, 0.82);
          tween.toTarget.addScaledVector(_rightVec, 0.82);
        } else {
          // On mobile, lower target slightly so the sculpture frames in upper viewport above bottom sheet
          tween.toTarget.y -= 0.38;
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
      envTarget.dispose();
      renderer.dispose();
      if (canvasEl.parentNode === container) {
        container.removeChild(canvasEl);
      }
    };
  }, []);

  if (fallbackMode) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#F6F1E8] px-6 py-20">
        <p className="museum-caption text-[#B66D4C]">Interactive Gallery Floorplan</p>
        <p className="mt-2 font-serif text-2xl text-[#292824]">Select an Exhibit</p>
        <div className="mt-8 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROOM_EXHIBITS.map((ex) => (
            <button
              key={ex.id}
              type="button"
              onClick={() => onSelectSection(ex.id)}
              className="flex cursor-pointer flex-col border border-[#E6DCCE] bg-[#FFFCF6] p-5 text-left transition-colors hover:border-[#B66D4C]"
            >
              <span className="museum-caption text-[#B66D4C]">{ex.accession}</span>
              <span className="mt-2 font-serif text-xl text-[#292824]">{ex.label}</span>
              <span className="mt-1 text-xs text-[#292824]/65">{ex.subtitle}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#F6F1E8]">
      {/* Dedicated WebGL Mount Container */}
      <div ref={mountRef} className="h-full w-full touch-none" />

      {/* Crisp Floating Hover Placard (Solid warm paper, zero backdrop-blur over WebGL) */}
      {hoveredPlacard && !activeSection && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full border border-[#292824]/18 bg-[#FFFCF6] px-4 py-2.5 shadow-[0_14px_32px_-16px_rgba(41,40,36,0.3)]"
          style={{
            left: `${hoveredPlacard.x}px`,
            top: `${hoveredPlacard.y}px`,
          }}
        >
          <div className="flex items-baseline gap-2.5 whitespace-nowrap">
            <span className="text-[11px] font-medium tabular-nums text-[#B66D4C]">
              {hoveredPlacard.accession}
            </span>
            <span className="font-serif text-base leading-none text-[#292824]">
              {hoveredPlacard.label}
            </span>
          </div>
          <p className="mt-1 text-[11px] tracking-wide text-[#292824]/65 whitespace-nowrap">
            {hoveredPlacard.subtitle}
          </p>
        </div>
      )}
    </div>
  );
}
