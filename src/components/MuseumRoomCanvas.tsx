import { useCallback, useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ArrowLeft } from 'lucide-react';
import {
  getActivePortraitImage,
  ROOM_ESTABLISHING_CAMERA,
  ROOM_EXHIBITS,
  SALON_WALL_CAMERA,
  type SectionId,
} from '../data/exhibitionData';
import {
  checkWebGlSupport,
  createAlabasterTextures,
  createBakedContactShadows,
  createBrushedBrassTextures,
  createCarraraMarbleTextures,
  createCarvedCreamStoneTextures,
  createContactShadowTexture,
  createGalleryEnvironment,
  createLinearShadowGradientTexture,
  createOiledWalnutTextures,
  createParquetFloorTextures,
  createPlinthFloorShadowTexture,
  createTravertineTextures,
  createWarmPlasterTextures,
  createWovenRugTextures,
  disposeObject3D,
  prefersReducedMotion,
  scheduleAfterDraw,
  type BakedContactShadowsHandle,
} from '../three/webglUtils';
import {
  createGalleryMaterials,
  createGalleryRoom,
  createRoomExhibits,
  type RoomExhibitObject,
} from '../three/sculptures';
import { useArtworkInspect, type ArtworkSourceRect } from './ArtworkInspectModal';

interface MuseumRoomCanvasProps {
  activeSection: SectionId | null;
  resetNonce: number;
  isOccluded?: boolean;
  onSelectSection: (sectionId: SectionId) => void;
  onTweenArrived: (sectionId: SectionId | null) => void;
  onSkipToIndex?: () => void;
  onSalonModeChange?: (inSalon: boolean) => void;
}

type HoverPlacardKind = SectionId | 'salon-wall';

interface HoverPlacardState {
  id: HoverPlacardKind;
  accession: string;
  label: string;
  subtitle: string;
  x: number;
  y: number;
}

type CameraDestination = SectionId | 'salon-wall' | null;

interface CameraTween {
  active: boolean;
  startTime: number;
  duration: number;
  fromPos: THREE.Vector3;
  toPos: THREE.Vector3;
  fromTarget: THREE.Vector3;
  toTarget: THREE.Vector3;
  destination: CameraDestination;
}

const _raycaster = new THREE.Raycaster();
const _occlusionRaycaster = new THREE.Raycaster();
const _pointerNdc = new THREE.Vector2();
const _projVec = new THREE.Vector3();
const _cornerVec = new THREE.Vector3();
const _forwardVec = new THREE.Vector3();
const _rightVec = new THREE.Vector3();
const _camDirVec = new THREE.Vector3();
const _toTargetVec = new THREE.Vector3();
const _exhibitBodyVec = new THREE.Vector3();
const _upVec = new THREE.Vector3(0, 1, 0);
const _brassBaseColor = new THREE.Color(0xb58d46);
const _brassHighlightColor = new THREE.Color(0xd8b16a);
const _emissiveOff = new THREE.Color(0x000000);
const _emissiveWarm = new THREE.Color(0x3a1e0e);

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const MOBILE_ESTABLISHING_POS: [number, number, number] = [0, 2.75, 7.65];
const MOBILE_ESTABLISHING_TARGET: [number, number, number] = [0, 1.25, -0.95];

function getResponsiveFov(aspect: number): number {
  if (aspect < 0.68) return 50;
  if (aspect < 0.92) return 47;
  if (aspect < 1.15) return 44;
  return 40;
}

function projectArtMeshToScreenRect(
  mesh: THREE.Mesh,
  camera: THREE.PerspectiveCamera,
  canvasRect: DOMRect,
): ArtworkSourceRect | null {
  const w = typeof mesh.userData.artWidth === 'number' ? mesh.userData.artWidth : 1;
  const h = typeof mesh.userData.artHeight === 'number' ? mesh.userData.artHeight : 1;
  const hw = w / 2;
  const hh = h / 2;

  mesh.updateWorldMatrix(true, false);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  const corners: [number, number][] = [
    [-hw, -hh],
    [hw, -hh],
    [hw, hh],
    [-hw, hh],
  ];

  for (let i = 0; i < corners.length; i++) {
    _cornerVec.set(corners[i][0], corners[i][1], 0).applyMatrix4(mesh.matrixWorld);
    _cornerVec.project(camera);
    const sx = canvasRect.left + ((_cornerVec.x + 1) / 2) * canvasRect.width;
    const sy = canvasRect.top + ((-_cornerVec.y + 1) / 2) * canvasRect.height;
    if (sx < minX) minX = sx;
    if (sx > maxX) maxX = sx;
    if (sy < minY) minY = sy;
    if (sy > maxY) maxY = sy;
  }

  const rectW = maxX - minX;
  const rectH = maxY - minY;
  if (!Number.isFinite(rectW) || !Number.isFinite(rectH) || rectW < 12 || rectH < 12) {
    return null;
  }
  return { left: minX, top: minY, width: rectW, height: rectH };
}

export function MuseumRoomCanvas({
  activeSection,
  resetNonce,
  isOccluded = false,
  onSelectSection,
  onTweenArrived,
  onSalonModeChange,
}: MuseumRoomCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activeSectionRef = useRef<SectionId | null>(activeSection);
  const onSelectRef = useRef(onSelectSection);
  const onArrivedRef = useRef(onTweenArrived);
  const onSalonChangeRef = useRef(onSalonModeChange);
  const triggerTweenRef = useRef<((dest: CameraDestination) => void) | null>(null);
  const pauseLoopRef = useRef(false);
  const resumeLoopRef = useRef<(() => void) | null>(null);

  const { openInspect, isOpen: isArtworkInspectOpen } = useArtworkInspect();
  const openInspectRef = useRef(openInspect);
  const isArtworkInspectOpenRef = useRef(isArtworkInspectOpen);

  const [inSalonWall, setInSalonWall] = useState(false);
  const inSalonWallRef = useRef(false);
  const [hoveredPlacard, setHoveredPlacard] = useState<HoverPlacardState | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [hasPannedMobile, setHasPannedMobile] = useState(false);
  const hasPannedMobileRef = useRef(false);

  activeSectionRef.current = activeSection;
  onSelectRef.current = onSelectSection;
  onArrivedRef.current = onTweenArrived;
  onSalonChangeRef.current = onSalonModeChange;
  openInspectRef.current = openInspect;
  isArtworkInspectOpenRef.current = isArtworkInspectOpen;

  // Pause the 3D render loop when completely covered by a full-page view (after its fade-in settles)
  useEffect(() => {
    if (!isOccluded) {
      pauseLoopRef.current = false;
      resumeLoopRef.current?.();
      return;
    }
    const timer = window.setTimeout(() => {
      pauseLoopRef.current = true;
    }, 420);
    return () => window.clearTimeout(timer);
  }, [isOccluded]);

  const setSalonState = useCallback((next: boolean) => {
    inSalonWallRef.current = next;
    setInSalonWall(next);
    onSalonChangeRef.current?.(next);
  }, []);

  const handleStepBackFromSalon = useCallback(() => {
    if (!inSalonWallRef.current) return;
    setSalonState(false);
    setHoveredPlacard(null);
    triggerTweenRef.current?.(null);
  }, [setSalonState]);

  // Trigger camera tween whenever activeSection or resetNonce updates
  useEffect(() => {
    if (inSalonWallRef.current) {
      setSalonState(false);
    }
    if (triggerTweenRef.current) {
      triggerTweenRef.current(activeSection);
    }
  }, [activeSection, resetNonce, setSalonState]);

  // Escape key returns cleanly from the inner Salon Wall back to the main gallery room
  // (runs after ArtworkInspectModal's capture-phase Escape listener so zoomed photos close first)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (isArtworkInspectOpenRef.current) return;
      if (inSalonWallRef.current && !activeSectionRef.current) {
        e.preventDefault();
        e.stopImmediatePropagation();
        handleStepBackFromSalon();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleStepBackFromSalon]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const { available, isSoftwareGl } = checkWebGlSupport();
    if (!available) {
      setFallbackMode(true);
      return;
    }

    const reducedMotion = prefersReducedMotion();
    let disposed = false;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe6dccd);
    scene.fog = new THREE.Fog(0xe4d9c9, 19, 38);

    const initW = container.clientWidth || window.innerWidth;
    const initH = container.clientHeight || window.innerHeight;
    const isCompactViewport = initW < 768;

    const camera = new THREE.PerspectiveCamera(
      getResponsiveFov(initW / Math.max(1, initH)),
      initW / Math.max(1, initH),
      0.35,
      58,
    );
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
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isCompactViewport ? 1.5 : 2),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // Subtle apartment / gallery interior HDRI reflections (0.35 intensity so shadows stay rich)
    const envTarget = createGalleryEnvironment(renderer);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.35;

    // Restrained low ambient & architectural hemisphere fill (kills the flat CGI wash)
    const ambientLight = new THREE.AmbientLight(0xfff8ef, 0.12);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xf3ece0, 0x5c4b3c, 0.14);
    scene.add(hemiLight);

    // Warm side-window directional sunlight (#fff3e0) casting soft diagonal shadows across oak & rug
    const keyLight = new THREE.DirectionalLight(0xfff3e0, 1.8);
    keyLight.position.set(-7.8, 5.8, 4.6);
    keyLight.castShadow = !isSoftwareGl;
    const shadowRes = isSoftwareGl || isCompactViewport ? 1024 : 2048;
    keyLight.shadow.mapSize.set(shadowRes, shadowRes);
    keyLight.shadow.camera.left = -8.5;
    keyLight.shadow.camera.right = 8.5;
    keyLight.shadow.camera.top = 7.5;
    keyLight.shadow.camera.bottom = -7.5;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 26;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.radius = 3;
    scene.add(keyLight);

    // Whisper-soft cool shadow-side room bounce so deep shadows stay readable with photographic contrast
    const coolBounce = new THREE.DirectionalLight(0xd9e3ec, 0.14);
    coolBounce.position.set(7.6, 3.6, 4.0);
    scene.add(coolBounce);

    // Warm museum ceiling track spotlights (#ffecd2) angled gently down toward portrait & pedestals
    const portraitSpot = new THREE.SpotLight(0xffecd2, 4.2, 13, Math.PI / 5.2, 0.72, 1.5);
    portraitSpot.position.set(-1.05, 4.95, -1.6);
    portraitSpot.target.position.set(-0.96, 2.48, -5.2);
    scene.add(portraitSpot);
    scene.add(portraitSpot.target);

    const leftTrackSpot = new THREE.SpotLight(0xffecd2, 3.6, 13, Math.PI / 4.2, 0.78, 1.4);
    leftTrackSpot.position.set(-2.8, 4.95, 2.2);
    leftTrackSpot.target.position.set(-2.4, 1.25, -0.3);
    scene.add(leftTrackSpot);
    scene.add(leftTrackSpot.target);

    const rightTrackSpot = new THREE.SpotLight(0xffecd2, 3.6, 13, Math.PI / 4.2, 0.78, 1.4);
    rightTrackSpot.position.set(2.4, 4.95, 2.2);
    rightTrackSpot.target.position.set(2.2, 1.25, -0.2);
    scene.add(rightTrackSpot);
    scene.add(rightTrackSpot.target);

    // Soft warm museum wall-washer gallery lighting inside the inner Salon Wall chamber
    const rearAlcoveGlow = new THREE.PointLight(0xffe7c6, 1.45, 13.5, 1.35);
    rearAlcoveGlow.position.set(1.65, 3.85, -7.8);
    scene.add(rearAlcoveGlow);

    const salonSpotLeft = new THREE.SpotLight(0xffedd4, 5.2, 13.5, Math.PI / 2.5, 0.85, 1.25);
    salonSpotLeft.position.set(-0.65, 4.85, -8.35);
    salonSpotLeft.target.position.set(-0.65, 2.5, -10.86);
    scene.add(salonSpotLeft);
    scene.add(salonSpotLeft.target);

    const salonSpotRight = new THREE.SpotLight(0xffedd4, 5.2, 13.5, Math.PI / 2.5, 0.85, 1.25);
    salonSpotRight.position.set(3.95, 4.85, -8.35);
    salonSpotRight.target.position.set(3.95, 2.5, -10.86);
    scene.add(salonSpotRight);
    scene.add(salonSpotRight.target);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const travertine = createTravertineTextures(maxAniso);
    const carrara = createCarraraMarbleTextures(maxAniso);
    const creamStone = createCarvedCreamStoneTextures(maxAniso);
    const alabaster = createAlabasterTextures(maxAniso);
    const brushedBrassTex = createBrushedBrassTextures(maxAniso);
    const parquetFloor = createParquetFloorTextures(maxAniso);
    const oiledWalnut = createOiledWalnutTextures(maxAniso);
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
        oiledWalnut,
        warmPlaster,
        wovenRug,
        archAoMap: archAoTex,
        contactShadowMap: contactShadowTex,
        floorShadowMap: floorShadowTex,
      },
      isSoftwareGl,
    );

    const {
      room: galleryRoom,
      salonPortalHitProxy,
      salonPortalAnchor,
      frameHitMeshes,
      wallOccluderMeshes,
      prioritizeSalonWall,
      cancelPendingLoads,
    } = createGalleryRoom(mats, getActivePortraitImage(), maxAniso, () => disposed);
    scene.add(galleryRoom);

    const outerFrameHitMeshes = frameHitMeshes.filter((m) => !m.userData.isSalonWall);
    const salonFrameHitMeshes = frameHitMeshes.filter((m) => Boolean(m.userData.isSalonWall));
    const salonEntryProxies: THREE.Object3D[] = [salonPortalHitProxy, ...salonFrameHitMeshes];

    const exhibits: RoomExhibitObject[] = createRoomExhibits(mats);
    const hitProxies: THREE.Object3D[] = [];
    const exhibitRoots: THREE.Object3D[] = [];
    exhibits.forEach((ex) => {
      scene.add(ex.root);
      hitProxies.push(ex.hitProxy);
      exhibitRoots.push(ex.root);
    });

    // Soft one-shot baked floor ContactShadows (blur: 2.2, far: 4, opacity: 0.45, scale: 12)
    let contactShadowsHandle: BakedContactShadowsHandle | null = null;
    if (!isSoftwareGl) {
      contactShadowsHandle = createBakedContactShadows(renderer, exhibitRoots, {
        scale: 12,
        far: 4,
        blur: 2.2,
        opacity: 0.45,
        resolution: 512,
        center: [0, 0.042, -0.45],
      });
      scene.add(contactShadowsHandle.mesh);
    }

    const controls = new OrbitControls(camera, renderer.domElement);
    let isCompactMode = isCompactViewport;

    const applyMainRoomControlBounds = () => {
      const vw = container.clientWidth || window.innerWidth;
      const vh = Math.max(1, container.clientHeight || window.innerHeight);
      const compact = vw < 768;
      const aspect = vw / vh;
      const halfHFov = Math.atan(aspect * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)));
      isCompactMode = compact;

      if (compact) {
        const safeMobileAzimuth = THREE.MathUtils.clamp(0.46 - halfHFov * 0.55, 0.16, 0.28);
        controls.enablePan = true;
        controls.screenSpacePanning = true;
        controls.panSpeed = 1.05;
        controls.touches = {
          ONE: THREE.TOUCH.PAN,
          TWO: THREE.TOUCH.DOLLY_ROTATE,
        };
        controls.rotateSpeed = 0.52;
        controls.zoomSpeed = 0.85;
        controls.minDistance = 4.2;
        controls.maxDistance = 10.0;
        controls.minPolarAngle = 1.16;
        controls.maxPolarAngle = 1.44;
        controls.minAzimuthAngle = -safeMobileAzimuth;
        controls.maxAzimuthAngle = safeMobileAzimuth;
      } else {
        // Keep left/right camera frustum edges cleanly inside the splayed wing-wall front edges
        const safeDesktopAzimuth = THREE.MathUtils.clamp(0.88 - halfHFov, 0.16, 0.36);
        controls.enablePan = false;
        controls.touches = {
          ONE: THREE.TOUCH.ROTATE,
          TWO: THREE.TOUCH.DOLLY_PAN,
        };
        controls.rotateSpeed = 0.68;
        controls.zoomSpeed = 0.85;
        controls.minDistance = 3.8;
        controls.maxDistance = 10.8;
        controls.minPolarAngle = 1.18;
        controls.maxPolarAngle = 1.42;
        controls.minAzimuthAngle = -safeDesktopAzimuth;
        controls.maxAzimuthAngle = safeDesktopAzimuth;
      }
    };

    const applySalonWallControlBounds = () => {
      const compact = (container.clientWidth || window.innerWidth) < 768;
      isCompactMode = compact;
      controls.enablePan = true;
      controls.screenSpacePanning = true;
      controls.panSpeed = compact ? 0.92 : 0.65;
      controls.touches = compact
        ? {
            ONE: THREE.TOUCH.PAN,
            TWO: THREE.TOUCH.DOLLY_ROTATE,
          }
        : {
            ONE: THREE.TOUCH.ROTATE,
            TWO: THREE.TOUCH.DOLLY_PAN,
          };
      controls.rotateSpeed = 0.44;
      controls.zoomSpeed = 0.85;
      controls.minDistance = 1.75;
      controls.maxDistance = compact ? 5.6 : 5.0;
      controls.minPolarAngle = Math.PI * 0.38;
      controls.maxPolarAngle = Math.PI * 0.62;
      controls.minAzimuthAngle = -0.26;
      controls.maxAzimuthAngle = 0.26;
    };

    controls.target.set(...ROOM_ESTABLISHING_CAMERA.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.055;
    applyMainRoomControlBounds();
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

    const startCameraTween = (destination: CameraDestination) => {
      const rect = container.getBoundingClientRect();
      const isDesktop = (rect.width || window.innerWidth) >= 768;

      tween.fromPos.copy(camera.position);
      tween.fromTarget.copy(controls.target);

      if (destination === null) {
        applyMainRoomControlBounds();
        tween.toPos.set(...ROOM_ESTABLISHING_CAMERA.position);
        tween.toTarget.set(...ROOM_ESTABLISHING_CAMERA.target);
        if (!isDesktop) {
          tween.toPos.set(...MOBILE_ESTABLISHING_POS);
          tween.toTarget.set(...MOBILE_ESTABLISHING_TARGET);
        }
      } else if (destination === 'salon-wall') {
        applySalonWallControlBounds();
        tween.toPos.set(...SALON_WALL_CAMERA.position);
        tween.toTarget.set(...SALON_WALL_CAMERA.target);
        if (!isDesktop) {
          tween.toPos.set(1.65, 2.55, -5.85);
          tween.toTarget.set(1.65, 2.55, -10.85);
        }
      } else {
        applyMainRoomControlBounds();
        // Temporarily allow close-up section preset angle while the full-page view opens
        controls.minDistance = 2.4;
        controls.minAzimuthAngle = -Math.PI * 0.45;
        controls.maxAzimuthAngle = Math.PI * 0.45;
        const meta = ROOM_EXHIBITS.find((e) => e.id === destination);
        if (!meta) return;
        tween.toPos.set(...meta.cameraPreset.position);
        tween.toTarget.set(...meta.cameraPreset.target);

        if (isDesktop) {
          _forwardVec.subVectors(tween.toTarget, tween.toPos).normalize();
          _rightVec.crossVectors(_forwardVec, _upVec).normalize();
          tween.toPos.addScaledVector(_rightVec, 0.08);
        } else {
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
        if (destination !== 'salon-wall') {
          onArrivedRef.current(destination);
        }
        return;
      }

      controls.enableDamping = false;
      controls.enabled = false;
      tween.startTime = performance.now();
      tween.duration = destination === 'salon-wall' ? 920 : 750;
      tween.active = true;
      resumeLoopRef.current?.();
    };

    triggerTweenRef.current = startCameraTween;

    // Initial narrow-screen portrait-centered framing on mount (large readable pedestals + pan room)
    if (initW < 768 && !activeSectionRef.current) {
      camera.position.set(...MOBILE_ESTABLISHING_POS);
      controls.target.set(...MOBILE_ESTABLISHING_TARGET);
      controls.update();
    }

    // Hover & Click Raycasting
    let hoveredId: SectionId | null = null;
    let hoveredSalonPortal = false;
    let hoveredFrameMesh: THREE.Mesh | null = null;
    let lastRaycastMs = 0;
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastDesktopClientX = 0;
    let lastDesktopClientY = 0;
    let hasDesktopPointer = false;
    let isPointerDown = false;
    let isUserInteractingControls = false;
    const activePointerIds = new Set<number>();
    let hadMultiTouch = false;
    let contextLost = false;

    const clearHoverPlacard = () => {
      hoveredId = null;
      hoveredSalonPortal = false;
      setHoveredPlacard((prev) => (prev ? null : prev));
    };

    const setPointerRay = (clientX: number, clientY: number): boolean => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      _pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      _raycaster.setFromCamera(_pointerNdc, camera);
      return true;
    };

    const isRayBlockedByWall = (hitDistance: number, margin = 0.05): boolean => {
      const wallHits = _raycaster.intersectObjects(wallOccluderMeshes, false);
      return wallHits.length > 0 && wallHits[0].distance < hitDistance - margin;
    };

    const isWorldPointOccludedByWall = (worldPoint: THREE.Vector3): boolean => {
      _toTargetVec.subVectors(worldPoint, camera.position);
      const dist = _toTargetVec.length();
      if (dist <= 0.2) return false;
      _toTargetVec.divideScalar(dist);
      _occlusionRaycaster.set(camera.position, _toTargetVec);
      _occlusionRaycaster.near = 0.05;
      _occlusionRaycaster.far = Math.max(0.1, dist - 0.16);
      const wallHits = _occlusionRaycaster.intersectObjects(wallOccluderMeshes, false);
      return wallHits.length > 0;
    };

    const isPointDirectlyFacingAndVisible = (
      anchorPoint: THREE.Vector3,
      bodyPoint?: THREE.Vector3,
    ): { visible: boolean; ndcX: number; ndcY: number } => {
      camera.getWorldDirection(_camDirVec);
      const checkPoint = bodyPoint ?? anchorPoint;
      _toTargetVec.subVectors(checkPoint, camera.position).normalize();

      // Require camera gaze to be directly facing toward the pedestal/portal
      if (_camDirVec.dot(_toTargetVec) < 0.58) {
        return { visible: false, ndcX: 0, ndcY: 0 };
      }

      _projVec.copy(anchorPoint).project(camera);
      // Must be in front of camera and cleanly inside the viewport (never clamped onto a blank wall)
      if (
        _projVec.z < -1 ||
        _projVec.z > 1 ||
        Math.abs(_projVec.x) > 0.92 ||
        Math.abs(_projVec.y) > 0.88
      ) {
        return { visible: false, ndcX: 0, ndcY: 0 };
      }

      // Occlude if any gallery wall sits between the camera and the pedestal/portal
      if (isWorldPointOccludedByWall(anchorPoint)) {
        return { visible: false, ndcX: 0, ndcY: 0 };
      }
      if (bodyPoint && isWorldPointOccludedByWall(bodyPoint)) {
        return { visible: false, ndcX: 0, ndcY: 0 };
      }

      return { visible: true, ndcX: _projVec.x, ndcY: _projVec.y };
    };

    const pickSection = (clientX: number, clientY: number): SectionId | null => {
      if (!setPointerRay(clientX, clientY)) return null;
      const hits = _raycaster.intersectObjects(hitProxies, false);
      if (
        hits.length > 0 &&
        typeof hits[0].object.userData.sectionId === 'string' &&
        !isRayBlockedByWall(hits[0].distance, 0.04)
      ) {
        return hits[0].object.userData.sectionId as SectionId;
      }
      return null;
    };

    const pickSalonPortal = (clientX: number, clientY: number): boolean => {
      if (!setPointerRay(clientX, clientY)) return false;
      const hits = _raycaster.intersectObjects(salonEntryProxies, false);
      if (hits.length === 0) return false;
      return !isRayBlockedByWall(hits[0].distance, 0.06);
    };

    const pickFrameMesh = (
      clientX: number,
      clientY: number,
      pool: THREE.Mesh[],
    ): THREE.Mesh | null => {
      if (!setPointerRay(clientX, clientY)) return null;
      const hits = _raycaster.intersectObjects(pool, false);
      if (hits.length > 0 && !isRayBlockedByWall(hits[0].distance, 0.08)) {
        return hits[0].object as THREE.Mesh;
      }
      return null;
    };

    const projectLabel = (id: HoverPlacardKind | null) => {
      if (
        !id ||
        isUserInteractingControls ||
        isPointerDown ||
        tween.active ||
        activeSectionRef.current ||
        inSalonWallRef.current ||
        isArtworkInspectOpenRef.current
      ) {
        setHoveredPlacard((prev) => (prev ? null : prev));
        return;
      }

      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        setHoveredPlacard((prev) => (prev ? null : prev));
        return;
      }

      if (id === 'salon-wall') {
        const vis = isPointDirectlyFacingAndVisible(salonPortalAnchor);
        if (!vis.visible) {
          clearHoverPlacard();
          return;
        }
        const x = ((vis.ndcX + 1) / 2) * rect.width;
        const y = ((-vis.ndcY + 1) / 2) * rect.height;
        setHoveredPlacard({
          id: 'salon-wall',
          accession: 'WALL',
          label: 'Salon Wall',
          subtitle: 'Step inside archive',
          x: THREE.MathUtils.clamp(x, 128, Math.max(128, rect.width - 128)),
          y: THREE.MathUtils.clamp(y, 158, Math.max(158, rect.height - 96)),
        });
        return;
      }

      const ex = exhibits.find((item) => item.sectionId === id);
      const meta = ROOM_EXHIBITS.find((item) => item.id === id);
      if (!ex || !meta) {
        clearHoverPlacard();
        return;
      }

      _exhibitBodyVec.set(ex.root.position.x, 1.05, ex.root.position.z);
      const vis = isPointDirectlyFacingAndVisible(ex.labelAnchor, _exhibitBodyVec);
      if (!vis.visible) {
        clearHoverPlacard();
        return;
      }

      const x = ((vis.ndcX + 1) / 2) * rect.width;
      const y = ((-vis.ndcY + 1) / 2) * rect.height;

      const clampedX = THREE.MathUtils.clamp(x, 128, Math.max(128, rect.width - 128));
      const clampedY = THREE.MathUtils.clamp(y, 158, Math.max(158, rect.height - 96));

      setHoveredPlacard({
        id: meta.id,
        accession: meta.accession,
        label: meta.label,
        subtitle: meta.subtitle,
        x: clampedX,
        y: clampedY,
      });
    };

    const verifyHoverUnderPointer = () => {
      if (
        !hasDesktopPointer ||
        isUserInteractingControls ||
        isPointerDown ||
        tween.active ||
        activeSectionRef.current ||
        inSalonWallRef.current ||
        isArtworkInspectOpenRef.current
      ) {
        if (hoveredId || hoveredSalonPortal) {
          clearHoverPlacard();
        }
        return;
      }

      const foundSection = pickSection(lastDesktopClientX, lastDesktopClientY);
      if (foundSection) {
        hoveredId = foundSection;
        hoveredSalonPortal = false;
        hoveredFrameMesh = null;
        renderer.domElement.style.cursor = 'pointer';
        projectLabel(foundSection);
        return;
      }

      if (pickSalonPortal(lastDesktopClientX, lastDesktopClientY)) {
        hoveredId = null;
        hoveredSalonPortal = true;
        hoveredFrameMesh = null;
        renderer.domElement.style.cursor = 'pointer';
        projectLabel('salon-wall');
        return;
      }

      clearHoverPlacard();
      const outerFrame = pickFrameMesh(lastDesktopClientX, lastDesktopClientY, outerFrameHitMeshes);
      hoveredFrameMesh = outerFrame;
      renderer.domElement.style.cursor = outerFrame ? 'zoom-in' : 'grab';
    };

    const onControlsStart = () => {
      isUserInteractingControls = true;
      clearHoverPlacard();
    };

    const onControlsEnd = () => {
      isUserInteractingControls = false;
      if (hasDesktopPointer && !isPointerDown) {
        verifyHoverUnderPointer();
      }
    };

    let lastControlsHoverCheckMs = 0;
    const onControlsChange = () => {
      if (!hoveredId && !hoveredSalonPortal) return;
      if (isUserInteractingControls || isPointerDown) {
        clearHoverPlacard();
        return;
      }
      const now = performance.now();
      if (now - lastControlsHoverCheckMs < 48) return;
      lastControlsHoverCheckMs = now;
      verifyHoverUnderPointer();
    };

    controls.addEventListener('start', onControlsStart);
    controls.addEventListener('end', onControlsEnd);
    controls.addEventListener('change', onControlsChange);

    const open3DFrameInspect = (mesh: THREE.Mesh) => {
      const url = typeof mesh.userData.imageUrl === 'string' ? mesh.userData.imageUrl : '';
      if (!url) return;
      const alt =
        typeof mesh.userData.slotLabel === 'string'
          ? mesh.userData.slotLabel
          : 'Framed gallery artwork';
      const canvasRect = renderer.domElement.getBoundingClientRect();
      const sourceRect = projectArtMeshToScreenRect(mesh, camera, canvasRect);
      openInspectRef.current({ src: url, alt, sourceRect });
    };

    const onPointerDown = (e: PointerEvent) => {
      activePointerIds.add(e.pointerId);
      if (activePointerIds.size > 1) {
        hadMultiTouch = true;
      }
      isPointerDown = true;
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      // Skip hover placards & raycasting during touch drags so mobile stays silky and placard-free
      if (e.pointerType === 'touch') {
        hasDesktopPointer = false;
        if (isPointerDown && !hasPannedMobileRef.current) {
          const moved = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
          if (moved > 22) {
            hasPannedMobileRef.current = true;
            setHasPannedMobile(true);
          }
        }
        if (hoveredId || hoveredSalonPortal) {
          clearHoverPlacard();
        }
        return;
      }

      hasDesktopPointer = true;
      lastDesktopClientX = e.clientX;
      lastDesktopClientY = e.clientY;

      // Hide hover tooltips immediately while dragging/orbiting the camera
      if (isPointerDown) {
        if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) > 4) {
          if (hoveredId || hoveredSalonPortal) {
            clearHoverPlacard();
          }
          hoveredFrameMesh = null;
          renderer.domElement.style.cursor = 'grabbing';
        }
        return;
      }

      const now = performance.now();
      if (now - lastRaycastMs < 36) return;
      lastRaycastMs = now;

      if (tween.active || activeSectionRef.current || isArtworkInspectOpenRef.current) {
        hoveredFrameMesh = null;
        renderer.domElement.style.cursor = 'default';
        clearHoverPlacard();
        return;
      }

      // Inside Salon Wall mode: prioritize individual salon wall frames for artwork inspection
      if (inSalonWallRef.current) {
        clearHoverPlacard();
        const hitFrame = pickFrameMesh(e.clientX, e.clientY, salonFrameHitMeshes);
        hoveredFrameMesh = hitFrame;
        renderer.domElement.style.cursor = hitFrame ? 'zoom-in' : 'grab';
        return;
      }

      // Main gallery room mode: exhibits -> salon archway -> outer gallery frames
      const foundSection = pickSection(e.clientX, e.clientY);
      if (foundSection) {
        hoveredId = foundSection;
        hoveredSalonPortal = false;
        hoveredFrameMesh = null;
        renderer.domElement.style.cursor = 'pointer';
        projectLabel(foundSection);
        return;
      }

      hoveredId = null;

      if (pickSalonPortal(e.clientX, e.clientY)) {
        hoveredSalonPortal = true;
        hoveredFrameMesh = null;
        renderer.domElement.style.cursor = 'pointer';
        projectLabel('salon-wall');
        return;
      }

      hoveredSalonPortal = false;
      projectLabel(null);

      const outerFrame = pickFrameMesh(e.clientX, e.clientY, outerFrameHitMeshes);
      hoveredFrameMesh = outerFrame;
      renderer.domElement.style.cursor = outerFrame ? 'zoom-in' : 'grab';
    };

    const onPointerUp = (e: PointerEvent) => {
      activePointerIds.delete(e.pointerId);
      const isPinchRelease = hadMultiTouch;
      if (activePointerIds.size === 0) {
        hadMultiTouch = false;
      }
      if (!isPointerDown) return;
      if (activePointerIds.size === 0) {
        isPointerDown = false;
      }
      if (isPinchRelease || activePointerIds.size > 0) return;

      const dist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      const tapThreshold = e.pointerType === 'touch' ? 14 : 6;

      if (dist < tapThreshold && !tween.active && !activeSectionRef.current) {
        if (inSalonWallRef.current) {
          const clickedFrame = pickFrameMesh(e.clientX, e.clientY, salonFrameHitMeshes);
          if (clickedFrame) {
            open3DFrameInspect(clickedFrame);
          }
        } else {
          const clickedId = pickSection(e.clientX, e.clientY);
          if (clickedId) {
            hoveredFrameMesh = null;
            clearHoverPlacard();
            onSelectRef.current(clickedId);
          } else if (pickSalonPortal(e.clientX, e.clientY)) {
            hoveredFrameMesh = null;
            clearHoverPlacard();
            prioritizeSalonWall();
            setSalonState(true);
            startCameraTween('salon-wall');
          } else {
            const clickedOuterFrame = pickFrameMesh(e.clientX, e.clientY, outerFrameHitMeshes);
            if (clickedOuterFrame) {
              open3DFrameInspect(clickedOuterFrame);
            }
          }
        }
      } else if (e.pointerType !== 'touch' && hasDesktopPointer) {
        verifyHoverUnderPointer();
      }

      renderer.domElement.style.cursor =
        hoveredId || hoveredSalonPortal ? 'pointer' : hoveredFrameMesh ? 'zoom-in' : 'grab';
    };

    const onPointerCancel = (e: PointerEvent) => {
      activePointerIds.delete(e.pointerId);
      if (activePointerIds.size === 0) {
        isPointerDown = false;
        hadMultiTouch = false;
      }
      clearHoverPlacard();
    };

    const onPointerLeave = () => {
      isPointerDown = false;
      hasDesktopPointer = false;
      activePointerIds.clear();
      hadMultiTouch = false;
      hoveredFrameMesh = null;
      renderer.domElement.style.cursor = 'default';
      clearHoverPlacard();
    };

    const onCanvasWheel = () => {
      if (hoveredId || hoveredSalonPortal) {
        clearHoverPlacard();
      }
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
    canvasEl.addEventListener('pointercancel', onPointerCancel);
    canvasEl.addEventListener('pointerleave', onPointerLeave);
    canvasEl.addEventListener('wheel', onCanvasWheel, { passive: true });
    canvasEl.addEventListener('webglcontextlost', onContextLost);
    canvasEl.addEventListener('webglcontextrestored', onContextRestored);
    window.addEventListener('blur', onPointerLeave);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      const aspect = w / h;
      camera.aspect = aspect;
      camera.fov = getResponsiveFov(aspect);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, w < 768 ? 1.5 : 2),
      );
      renderer.setSize(w, h);
      if (inSalonWallRef.current) {
        applySalonWallControlBounds();
      } else if (!activeSectionRef.current) {
        applyMainRoomControlBounds();
      }
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let timerId = 0;
    let loopRunning = false;
    let elapsed = 0;
    let lastTime = performance.now();

    const shouldPause = () =>
      document.hidden || (pauseLoopRef.current && !tween.active);

    const scheduleNextFrame = () => {
      if (disposed || shouldPause()) {
        loopRunning = false;
        return;
      }
      if (isSoftwareGl) {
        scheduleAfterDraw(renderer, tick, (id) => {
          timerId = id;
        });
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const resumeLoop = () => {
      if (disposed || loopRunning || shouldPause()) return;
      loopRunning = true;
      lastTime = performance.now();
      tick();
    };
    resumeLoopRef.current = resumeLoop;

    const onVisibilityChange = () => {
      if (!document.hidden) {
        resumeLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const tick = () => {
      if (disposed) {
        loopRunning = false;
        return;
      }

      if (shouldPause()) {
        loopRunning = false;
        return;
      }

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
            if (tween.destination !== 'salon-wall') {
              onArrivedRef.current(tween.destination);
            }
          }
        } else {
          controls.update();
          // Keep panning & orbiting cleanly bounded inside the architectural walls
          if (inSalonWallRef.current) {
            const clampedX = THREE.MathUtils.clamp(controls.target.x, -1.55, 4.85);
            const clampedY = THREE.MathUtils.clamp(controls.target.y, 1.35, 3.85);
            const clampedZ = THREE.MathUtils.clamp(controls.target.z, -10.9, -10.2);
            const dx = clampedX - controls.target.x;
            const dy = clampedY - controls.target.y;
            const dz = clampedZ - controls.target.z;
            if (dx !== 0 || dy !== 0 || dz !== 0) {
              controls.target.set(clampedX, clampedY, clampedZ);
              camera.position.x += dx;
              camera.position.y += dy;
              camera.position.z += dz;
            }
            camera.position.x = THREE.MathUtils.clamp(camera.position.x, -2.25, 5.55);
            camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.15, 4.45);
            camera.position.z = THREE.MathUtils.clamp(camera.position.z, -9.2, -5.85);
          } else if (isCompactMode && !activeSectionRef.current) {
            // Soft horizontal/vertical gallery rail bounds for smooth 1-finger touch panning on mobile
            const clampedX = THREE.MathUtils.clamp(controls.target.x, -3.65, 3.65);
            const clampedY = THREE.MathUtils.clamp(controls.target.y, 0.95, 1.65);
            const clampedZ = THREE.MathUtils.clamp(controls.target.z, -1.65, 0.45);
            const dx = clampedX - controls.target.x;
            const dy = clampedY - controls.target.y;
            const dz = clampedZ - controls.target.z;
            if (dx !== 0 || dy !== 0 || dz !== 0) {
              controls.target.set(clampedX, clampedY, clampedZ);
              camera.position.x += dx;
              camera.position.y += dy;
              camera.position.z += dz;
            }
            // Keep mobile camera strictly inside the front-facing gallery corridor
            const camClampedX = THREE.MathUtils.clamp(camera.position.x, -4.45, 4.45);
            const camDx = camClampedX - camera.position.x;
            if (camDx !== 0) {
              camera.position.x = camClampedX;
              controls.target.x = THREE.MathUtils.clamp(controls.target.x + camDx, -3.65, 3.65);
            }
            camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.45, 4.75);
            camera.position.z = THREE.MathUtils.clamp(camera.position.z, 3.2, 10.6);
          } else if (!activeSectionRef.current) {
            // Safety guard keeping desktop camera strictly inside front-facing interior walls
            camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.45, 5.2);
            camera.position.z = THREE.MathUtils.clamp(camera.position.z, 2.4, 11.0);
          }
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

          const ringScale = emphasized ? 1.035 : 1.0;
          const curScale = THREE.MathUtils.damp(ex.highlightRing.scale.x, ringScale, 7.0, dt);
          ex.highlightRing.scale.set(curScale, 1, curScale);

          const collarMat = ex.highlightRing.material as THREE.MeshPhysicalMaterial;
          collarMat.color.lerp(emphasized ? _brassHighlightColor : _brassBaseColor, Math.min(1, dt * 8));
          collarMat.emissive.lerp(emphasized ? _emissiveWarm : _emissiveOff, Math.min(1, dt * 8));
        }

        // Subtle tactile hover micro-lift on framed wall artworks (main room & Salon Wall)
        for (let i = 0; i < frameHitMeshes.length; i++) {
          const artMesh = frameHitMeshes[i];
          const frameGroup = artMesh.parent;
          if (!frameGroup) continue;
          const targetScale = hoveredFrameMesh === artMesh ? 1.028 : 1.0;
          const nextScale = THREE.MathUtils.damp(frameGroup.scale.x, targetScale, 10, dt);
          if (Math.abs(nextScale - frameGroup.scale.x) > 0.0001) {
            frameGroup.scale.set(nextScale, nextScale, 1);
          }
        }

        // Keep floating placard locked above hovered exhibit only while directly visible and unoccluded
        if (
          tween.active ||
          isUserInteractingControls ||
          isPointerDown ||
          activeSectionRef.current ||
          inSalonWallRef.current ||
          isArtworkInspectOpenRef.current
        ) {
          if (hoveredId || hoveredSalonPortal) {
            clearHoverPlacard();
          }
        } else if (hoveredId) {
          projectLabel(hoveredId);
        } else if (hoveredSalonPortal) {
          projectLabel('salon-wall');
        }

        renderer.render(scene, camera);
      }

      scheduleNextFrame();
    };

    resumeLoop();

    return () => {
      disposed = true;
      loopRunning = false;
      triggerTweenRef.current = null;
      resumeLoopRef.current = null;
      cancelPendingLoads();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      cancelAnimationFrame(frameId);
      window.clearTimeout(timerId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlsStart);
      controls.removeEventListener('end', onControlsEnd);
      controls.removeEventListener('change', onControlsChange);
      canvasEl.removeEventListener('pointerdown', onPointerDown);
      canvasEl.removeEventListener('pointermove', onPointerMove);
      canvasEl.removeEventListener('pointerup', onPointerUp);
      canvasEl.removeEventListener('pointercancel', onPointerCancel);
      canvasEl.removeEventListener('pointerleave', onPointerLeave);
      canvasEl.removeEventListener('wheel', onCanvasWheel);
      canvasEl.removeEventListener('webglcontextlost', onContextLost);
      canvasEl.removeEventListener('webglcontextrestored', onContextRestored);
      window.removeEventListener('blur', onPointerLeave);
      controls.dispose();
      contactShadowsHandle?.dispose();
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
        oiledWalnut.map,
        oiledWalnut.roughnessMap,
        oiledWalnut.bumpMap,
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
  }, [setSalonState]);

  if (fallbackMode) {
    return (
      <div
        data-route="room"
        className="route-page-canvas page-scroll flex h-full w-full flex-col items-center justify-start overflow-y-auto px-4 pt-24 pb-[max(6rem,calc(env(safe-area-inset-bottom)+5rem))] sm:justify-center sm:px-6 sm:py-24"
      >
        <p className="font-mono-index text-[10.5px] tracking-[0.16em] text-[#78716C] uppercase">
          FAYE BAUTISTA · Five Sections
        </p>
        <h1 className="font-serif mt-3 text-center text-3xl font-normal tracking-[-0.02em] text-[#1C1917] sm:text-5xl">
          Choose a section to explore
        </h1>
        <div className="mt-10 grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ROOM_EXHIBITS.map((ex, idx) => {
            const swatchColors = ['#E8D6D1', '#D9E2D5', '#D7E2E8', '#EFE7CE', '#E8D6D1'];
            const swatch = swatchColors[idx % swatchColors.length];
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => onSelectSection(ex.id)}
                className="museum-card-interactive group flex cursor-pointer flex-col overflow-hidden p-5 text-left"
              >
                <span
                  aria-hidden="true"
                  className="mb-4 block h-1 w-8 rounded-full"
                  style={{ backgroundColor: swatch }}
                />
                <span className="font-mono-index text-[10px] tracking-[0.14em] tabular-nums text-[#78716C] uppercase">
                  {ex.accession}
                </span>
                <span className="font-serif mt-1.5 text-[26px] leading-tight font-medium text-[#1C1917] transition-opacity group-hover:opacity-75">
                  {ex.label}
                </span>
                <span className="mt-1 text-xs leading-relaxed text-[#57534E]">
                  {ex.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const placardAccent =
    hoveredPlacard?.id === 'about-me'
      ? '#E8D6D1'
      : hoveredPlacard?.id === 'my-work'
        ? '#D9E2D5'
        : hoveredPlacard?.id === 'school'
          ? '#D7E2E8'
          : hoveredPlacard?.id === 'sidequests'
            ? '#EFE7CE'
            : hoveredPlacard?.id === 'salon-wall'
              ? '#D9E2D5'
              : '#E8D6D1';

  return (
    <div
      data-route="room"
      data-protected-media="true"
      className="relative h-full w-full overflow-hidden bg-[#EDE9E1] select-none"
    >
      {/* Dedicated WebGL Mount Container */}
      <div ref={mountRef} className="h-full w-full touch-none" />

      {/* Whisper Warm Gallery Perimeter Falloff */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'radial-gradient(ellipse 82% 76% at 50% 48%, transparent 60%, rgba(28, 25, 23, 0.08) 100%)',
        }}
      />

      {/* Subtle Mobile Swipe-to-Pan Cue (auto-fades once the visitor pans the room) */}
      {!activeSection && !inSalonWall && (
        <div
          aria-hidden="true"
          className={`no-print pointer-events-none absolute inset-x-3 top-[max(5.15rem,calc(env(safe-area-inset-top)+4.6rem))] z-20 flex justify-center transition-opacity duration-500 md:hidden ${
            hasPannedMobile ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <p className="museum-glass font-mono-index rounded-full border border-[#1C1917]/12 px-3.5 py-1.5 text-center text-[9.5px] font-normal tracking-[0.11em] text-[#57534E] uppercase shadow-[0_6px_22px_rgba(28,25,23,0.06)]">
            ← SWIPE TO PAN · TAP ANY PEDESTAL OR FRAME →
          </p>
        </div>
      )}

      {/* Salon Wall Subtle Step-Back Control & Quiet Hint (Only while inside the Salon Wall) */}
      {inSalonWall && !activeSection && (
        <>
          <div className="no-print absolute top-[max(5.25rem,calc(env(safe-area-inset-top)+4.65rem))] left-3 z-20 sm:top-[5.5rem] sm:left-7">
            <button
              type="button"
              onClick={handleStepBackFromSalon}
              className="museum-glass font-mono-index inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[#1C1917]/14 px-4 py-2 text-[10.5px] font-normal tracking-[0.12em] text-[#1C1917] uppercase shadow-[0_8px_28px_rgba(28,25,23,0.08)] transition-all duration-200 hover:border-[#1C1917]/32 hover:bg-[#FAF8F5]/95 sm:min-h-[38px]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Step Back</span>
              <span className="hidden text-[#78716C] sm:inline">· Esc</span>
            </button>
          </div>

          <div className="no-print pointer-events-none absolute inset-x-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 flex justify-center md:hidden">
            <p className="museum-glass font-mono-index rounded-full border border-[#1C1917]/12 px-4 py-1.5 text-center text-[9.5px] font-normal tracking-[0.12em] text-[#57534E] uppercase shadow-[0_8px_28px_rgba(28,25,23,0.06)]">
              SWIPE TO PAN · TAP ANY FRAME TO INSPECT
            </p>
          </div>

          <div className="no-print pointer-events-none absolute inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-20 hidden justify-center md:flex">
            <p className="museum-glass font-mono-index rounded-full border border-[#1C1917]/12 px-5 py-2 text-[10px] font-normal tracking-[0.15em] text-[#57534E] uppercase shadow-[0_8px_28px_rgba(28,25,23,0.06)]">
              <span className="text-[#1C1917]/35">[</span> DRAG TO EXPLORE · CLICK ANY FRAME TO
              INSPECT · ESC TO STEP BACK <span className="text-[#1C1917]/35">]</span>
            </p>
          </div>
        </>
      )}

      {/* Refined Museum Wall-Label Hover Placard */}
      {hoveredPlacard && !activeSection && !inSalonWall && (
        <div
          aria-live="polite"
          className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-full"
          style={{
            left: `${hoveredPlacard.x}px`,
            top: `${hoveredPlacard.y}px`,
          }}
        >
          <div className="overflow-hidden rounded-[8px] border border-[#1C1917]/14 bg-[#FAF8F5]/96 shadow-[0_14px_34px_rgba(28,25,23,0.10)]">
            <div className="h-[3px] w-full" style={{ backgroundColor: placardAccent }} />
            <div className="px-4 py-2.5">
              <div className="flex items-baseline gap-2.5 whitespace-nowrap">
                <span className="font-mono-index text-[10px] tracking-[0.14em] tabular-nums text-[#78716C] uppercase">
                  {hoveredPlacard.accession}
                </span>
                <span className="font-serif text-[22px] leading-none font-medium text-[#1C1917]">
                  {hoveredPlacard.label}
                </span>
              </div>
              <p className="font-mono-index mt-1.5 border-t border-[#1C1917]/10 pt-1.5 text-[10px] tracking-[0.06em] text-[#57534E] lowercase whitespace-nowrap">
                {hoveredPlacard.subtitle} ↗
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
