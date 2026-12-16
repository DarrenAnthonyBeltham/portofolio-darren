import React, { useEffect, useRef, useState } from 'react';
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  EdgesGeometry,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  Line,
  LineBasicMaterial,
  LineSegments,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Points,
  Raycaster,
  RingGeometry,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  TorusGeometry,
  Vector2,
  Vector3,
  WebGLRenderer,
  WireframeGeometry,
} from 'three';
import {
  INTERACTIVE_TECH_NODES,
  PROJECTS,
  STACK_LAYERS,
  TURNTABLE_TRACKS,
} from '../data/portfolioData';
import {
  playPadTone,
  playTrackClick,
  playWaveChord,
} from '../utils/AcousticAudioEngine';

function createKeycapTexture(label, badge, category, isActive, compact = false) {
  const canvas = document.createElement('canvas');
  canvas.width = compact ? 256 : 384;
  canvas.height = compact ? 176 : 264;
  const ctx = canvas.getContext('2d');
  const scale = canvas.width / 512;
  ctx.scale(scale, scale);

  ctx.fillStyle = isActive ? '#291C18' : '#1E1E1C';
  ctx.fillRect(0, 0, 512, 352);

  // Inner machined border
  ctx.strokeStyle = isActive ? 'rgba(217, 91, 62, 0.5)' : 'rgba(244, 242, 236, 0.1)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, 492, 332);

  // Top-left status dot
  ctx.beginPath();
  ctx.arc(38, 42, 6, 0, Math.PI * 2);
  ctx.fillStyle = isActive ? '#D95B3E' : 'rgba(244, 242, 236, 0.35)';
  ctx.fill();

  // Top-right badge
  ctx.font = '500 23px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isActive ? '#E6A48E' : 'rgba(244, 242, 236, 0.56)';
  ctx.fillText(badge, 478, 44);

  // Divider hairline
  ctx.strokeStyle = isActive ? 'rgba(217, 91, 62, 0.35)' : 'rgba(244, 242, 236, 0.12)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 76);
  ctx.lineTo(482, 76);
  ctx.stroke();

  // Main label
  ctx.font = '700 62px "Inter Tight", "Inter", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F4F2EC';
  ctx.fillText(label, 256, 198);

  // Category subtitle
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillStyle = isActive ? '#E6A48E' : 'rgba(163, 160, 152, 0.88)';
  ctx.fillText(category.toUpperCase(), 256, 296);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = compact ? 1 : 4;
  return texture;
}

function createRecordLabelTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const cx = 256;
  const cy = 256;

  // Terracotta editorial label
  ctx.fillStyle = '#B8432A';
  ctx.beginPath();
  ctx.arc(cx, cy, 250, 0, Math.PI * 2);
  ctx.fill();

  // Outer cream ring
  ctx.strokeStyle = '#F4F2EC';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 224, 0, Math.PI * 2);
  ctx.stroke();

  // Inner dark charcoal band
  ctx.fillStyle = '#141413';
  ctx.beginPath();
  ctx.arc(cx, cy, 132, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#F4F2EC';
  ctx.font = '700 28px "Inter Tight", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DARREN · LP-26', cx, cy - 166);

  ctx.font = '500 18px "JetBrains Mono", monospace';
  ctx.fillStyle = '#EAE6DC';
  ctx.fillText('SIDE A · 33⅓ RPM', cx, cy + 168);

  ctx.fillStyle = '#E6A48E';
  ctx.font = '500 16px "JetBrains Mono", monospace';
  ctx.fillText('FULL-STACK ARCHIVE', cx, cy - 68);
  ctx.fillText('JAKARTA · 2026', cx, cy + 68);

  // Spindle hole surround
  ctx.fillStyle = '#EAE6DC';
  ctx.beginPath();
  ctx.arc(cx, cy, 22, 0, Math.PI * 2);
  ctx.fill();

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBeveledRoundedRectGeo(w, h, r, depth) {
  const hw = w / 2;
  const hh = h / 2;
  const shape = new Shape();
  shape.moveTo(-hw + r, -hh);
  shape.lineTo(hw - r, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
  shape.lineTo(hw, hh - r);
  shape.quadraticCurveTo(hw, hh, hw - r, hh);
  shape.lineTo(-hw + r, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
  shape.lineTo(-hw, -hh + r);
  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);

  const geo = new ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.02,
    bevelSegments: 2,
    curveSegments: 6,
  });
  geo.center();
  return geo;
}

function buildStudioEnvironment(renderer) {
  const pmrem = new PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new Scene();
  envScene.background = new Color(0x141413);

  const panelGeo = new PlaneGeometry(8, 4);
  const topPanel = new Mesh(
    panelGeo,
    new MeshBasicMaterial({ color: 0xf4f2ec, side: DoubleSide })
  );
  topPanel.position.set(0, 4.5, 1.5);
  topPanel.rotation.x = Math.PI / 2;
  envScene.add(topPanel);

  const rimPanel = new Mesh(
    new PlaneGeometry(6, 5),
    new MeshBasicMaterial({ color: 0xd95b3e, side: DoubleSide })
  );
  rimPanel.position.set(4.8, 1.2, -1.5);
  rimPanel.rotation.y = -Math.PI / 2;
  envScene.add(rimPanel);

  const coolPanel = new Mesh(
    new PlaneGeometry(6, 5),
    new MeshBasicMaterial({ color: 0x3b3935, side: DoubleSide })
  );
  coolPanel.position.set(-4.8, 0.6, 1.0);
  coolPanel.rotation.y = Math.PI / 2;
  envScene.add(coolPanel);

  const target = pmrem.fromScene(envScene, 0.04);
  panelGeo.dispose();
  topPanel.material.dispose();
  rimPanel.geometry.dispose();
  rimPanel.material.dispose();
  coolPanel.geometry.dispose();
  coolPanel.material.dispose();
  pmrem.dispose();

  return target;
}

const VINYL_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const VINYL_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uPulse;
  uniform vec2 uPulseOrigin;
  uniform float uActiveRadius;
  uniform float uOpacity;
  varying vec2 vUv;

  void main() {
    vec2 p = (vUv - 0.5) * 2.0;
    float r = length(p);
    if (r > 1.0) discard;

    float angle = atan(p.y, p.x);

    // Fine concentric lathe-cut micro-grooves
    float microGrooves = sin(r * 210.0) * 0.5 + 0.5;
    float trackBands = smoothstep(0.015, 0.0, abs(fract(r * 5.0) - 0.5) - 0.01);

    // Anisotropic studio specular sheen rotating slowly
    float spinAngle = angle - uTime * 0.45;
    float sheen = pow(max(0.0, cos(spinAngle * 2.0)), 6.0) * 0.16;
    float secondarySheen = pow(max(0.0, sin(spinAngle * 2.0 + 0.7)), 10.0) * 0.07;

    // Base deep charcoal vinyl tone
    vec3 baseCol = vec3(0.082, 0.080, 0.078);
    baseCol += vec3(0.045, 0.043, 0.040) * microGrooves * smoothstep(0.26, 0.98, r);
    baseCol += vec3(0.957, 0.949, 0.925) * (sheen + secondarySheen) * smoothstep(0.28, 0.96, r);
    baseCol -= vec3(0.03) * trackBands;

    // Highlight active track groove ring
    float activeDist = abs(r - uActiveRadius);
    float activeGlow = exp(-activeDist * 38.0) * 0.55;
    baseCol += vec3(0.851, 0.357, 0.243) * activeGlow;

    // Acoustic ripple shockwave radiating from click origin
    float dPulse = length(p - uPulseOrigin);
    float waveFront = abs(dPulse - (1.0 - uPulse) * 1.45);
    float ripple = exp(-waveFront * 14.0) * uPulse;
    baseCol += vec3(0.851, 0.357, 0.243) * ripple * 0.65;

    // Subtle outer rim highlight
    float rim = smoothstep(0.965, 0.998, r);
    baseCol = mix(baseCol, vec3(0.32, 0.30, 0.28), rim * 0.45);

    gl_FragColor = vec4(baseCol, uOpacity);
  }
`;

const PARTICLE_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uEnergy;
  attribute float aPhase;
  attribute float aAccent;
  varying float vAccent;
  varying float vAlpha;

  void main() {
    vAccent = aAccent;
    vec3 pos = position;
    float wave = sin(pos.x * 1.6 + uTime * 1.15 + aPhase) * (0.09 + uEnergy * 0.16);
    float harmonic = cos(pos.y * 2.1 - uTime * 0.85 + aPhase) * (0.06 + uEnergy * 0.12);
    pos.z += wave + harmonic;
    pos.y += sin(uTime * 0.7 + aPhase) * 0.04;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = (aAccent > 0.5 ? 4.2 : 2.8) * (5.2 / max(1.0, -mvPosition.z));
    vAlpha = 0.28 + 0.32 * (0.5 + 0.5 * sin(uTime * 1.4 + aPhase));
  }
`;

const PARTICLE_FRAGMENT_SHADER = `
  varying float vAccent;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float d = length(c);
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.1, d);
    vec3 cream = vec3(0.957, 0.949, 0.925);
    vec3 terracotta = vec3(0.851, 0.357, 0.243);
    vec3 col = mix(cream, terracotta, vAccent);
    gl_FragColor = vec4(col, soft * vAlpha);
  }
`;

function createFallbackVisual() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-6">
      <div className="grid grid-cols-3 gap-2 mb-4">
        {INTERACTIVE_TECH_NODES.map((node) => (
          <div
            key={node.id}
            className="px-3 py-2 border border-white/15 bg-white/[0.04] font-mono text-[10px] text-paper"
          >
            {node.shortLabel}
          </div>
        ))}
      </div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-ink-soft">
        Full-Stack Architecture · 9 Core Technologies
      </p>
    </div>
  );
}

export default function SystemStage3D({
  onFilterByTech,
  onSelectProject,
  motionPaused = false,
  soundEnabled = false,
}) {
  const containerRef = useRef(null);
  const [mode, setMode] = useState('tech');
  const [formation, setFormation] = useState('grid');
  const [activeTechId, setActiveTechId] = useState('nextjs');
  const [activeLayerId, setActiveLayerId] = useState('frontend');
  const [activeTrackId, setActiveTrackId] = useState(TURNTABLE_TRACKS[0].id);
  const [hoveredLabel, setHoveredLabel] = useState(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const stateRef = useRef({
    mode: 'tech',
    formation: 'grid',
    activeTechId: 'nextjs',
    activeLayerId: 'frontend',
    activeTrackId: TURNTABLE_TRACKS[0].id,
    hoveredId: null,
    motionPaused,
    soundEnabled,
  });

  const targetRotRef = useRef({ x: 0.14, y: -0.18 });
  const triggerTechPulseRef = useRef(null);
  const triggerWaveRef = useRef(null);
  const triggerVinylPulseRef = useRef(null);
  const invalidateRef = useRef(null);

  useEffect(() => {
    stateRef.current.motionPaused = motionPaused;
    invalidateRef.current?.();
  }, [motionPaused]);

  useEffect(() => {
    stateRef.current.soundEnabled = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    stateRef.current.mode = mode;
    invalidateRef.current?.();
    if (mode === 'tech') {
      targetRotRef.current =
        stateRef.current.formation === 'grid'
          ? { x: 0.14, y: -0.18 }
          : { x: 0.24, y: -0.35 };
    } else if (mode === 'stack') {
      targetRotRef.current = { x: 0.42, y: -0.62 };
    } else {
      targetRotRef.current = { x: 0.56, y: -0.26 };
    }
  }, [mode]);

  useEffect(() => {
    stateRef.current.formation = formation;
    invalidateRef.current?.();
    if (stateRef.current.mode === 'tech') {
      targetRotRef.current =
        formation === 'grid' ? { x: 0.14, y: -0.18 } : { x: 0.24, y: -0.35 };
    }
  }, [formation]);

  useEffect(() => {
    stateRef.current.activeTechId = activeTechId;
    invalidateRef.current?.();
  }, [activeTechId]);

  useEffect(() => {
    stateRef.current.activeLayerId = activeLayerId;
    invalidateRef.current?.();
  }, [activeLayerId]);

  useEffect(() => {
    stateRef.current.activeTrackId = activeTrackId;
    invalidateRef.current?.();
  }, [activeTrackId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return undefined;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const initialW = container.clientWidth || 480;
    const initialH = container.clientHeight || 400;
    const isCompactViewport = initialW < 520;
    const maxDpr = isCompactViewport ? 1.25 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(initialW, initialH);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(36, initialW / initialH, 0.1, 50);
    const initialAspect = initialW / initialH;
    camera.position.set(
      0,
      0,
      initialAspect < 1.05 ? 6.6 : initialAspect < 1.25 ? 5.9 : 5.2
    );

    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };

    // Procedural Studio Environment (desktop only; skip cubemap shader bake on narrow mobile)
    if (!isCompactViewport) {
      const envTarget = track(buildStudioEnvironment(renderer));
      scene.environment = envTarget.texture;
    }

    const hemiLight = new HemisphereLight(0xf4f2ec, 0x1a1917, isCompactViewport ? 1.25 : 0.9);
    scene.add(hemiLight);

    const keyLight = new DirectionalLight(0xfffaf0, isCompactViewport ? 1.6 : 1.35);
    keyLight.position.set(3.2, 4.6, 5.2);
    scene.add(keyLight);

    const rimLight = new PointLight(0xd95b3e, 2.0, 14);
    rimLight.position.set(-3.4, 1.8, 3.0);
    scene.add(rimLight);

    const rootGroup = new Group();
    scene.add(rootGroup);

    // =========================================================
    // 0. HARMONIC GLSL PARTICLE FIELD
    // =========================================================
    const particleCount = isCompactViewport ? 140 : 280;
    const particlePositions = new Float32Array(particleCount * 3);
    const particlePhases = new Float32Array(particleCount);
    const particleAccents = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i += 1) {
      const t = i / particleCount;
      const angle = t * Math.PI * 2 * 3.0;
      const radius = 1.55 + (i % 7) * 0.22;
      particlePositions[i * 3] = Math.cos(angle) * radius * 1.22;
      particlePositions[i * 3 + 1] = ((i % 19) / 18 - 0.5) * 2.55;
      particlePositions[i * 3 + 2] = Math.sin(angle) * 0.95 - 0.65;
      particlePhases[i] = t * Math.PI * 6.0;
      particleAccents[i] = i % 5 === 0 ? 1.0 : 0.0;
    }

    const particleGeo = track(new BufferGeometry());
    particleGeo.setAttribute(
      'position',
      new BufferAttribute(particlePositions, 3)
    );
    particleGeo.setAttribute(
      'aPhase',
      new BufferAttribute(particlePhases, 1)
    );
    particleGeo.setAttribute(
      'aAccent',
      new BufferAttribute(particleAccents, 1)
    );

    const particleMat = track(
      new ShaderMaterial({
        uniforms: {
          uTime: { value: 0 },
          uEnergy: { value: 0 },
        },
        vertexShader: PARTICLE_VERTEX_SHADER,
        fragmentShader: PARTICLE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
      })
    );
    const particleField = new Points(particleGeo, particleMat);
    rootGroup.add(particleField);

    // =========================================================
    // 1. TECH MATRIX GROUP (BEVELED PBR KEYCAPS + GLSL BACKDROP)
    // =========================================================
    const techGroup = new Group();
    rootGroup.add(techGroup);

    const techBackdropUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uPulseOrigin: { value: new Vector2(0, 0) },
      uActiveRadius: { value: 0.72 },
      uOpacity: { value: 0.48 },
    };
    const techVinylGeo = track(new CircleGeometry(2.15, 72));
    const techVinylMat = track(
      new ShaderMaterial({
        uniforms: techBackdropUniforms,
        vertexShader: VINYL_VERTEX_SHADER,
        fragmentShader: VINYL_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
      })
    );
    const techVinylBackdrop = new Mesh(techVinylGeo, techVinylMat);
    techVinylBackdrop.position.z = -0.38;
    techGroup.add(techVinylBackdrop);

    const orbitCoreGeo = track(new IcosahedronGeometry(0.42, 0));
    const orbitCoreWire = track(new WireframeGeometry(orbitCoreGeo));
    const orbitCoreMat = track(
      new LineBasicMaterial({
        color: 0xf4f2ec,
        transparent: true,
        opacity: 0.0,
      })
    );
    const orbitCore = new LineSegments(orbitCoreWire, orbitCoreMat);
    techGroup.add(orbitCore);

    const techRingGeo = track(new TorusGeometry(1.78, 0.005, 8, 96));
    const techRingMat = track(
      new MeshBasicMaterial({
        color: 0xf4f2ec,
        transparent: true,
        opacity: 0.14,
      })
    );
    const techRing = new Mesh(techRingGeo, techRingMat);
    techRing.rotation.x = Math.PI / 2.4;
    techGroup.add(techRing);

    const tileHandles = [];
    const hitTargetsTech = [];
    const keycapChassisGeo = track(createBeveledRoundedRectGeo(0.84, 0.56, 0.055, 0.1));
    const keycapFaceGeo = track(new PlaneGeometry(0.76, 0.49));
    const keycapEdgeGeo = track(new EdgesGeometry(keycapChassisGeo));

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const totalNodes = INTERACTIVE_TECH_NODES.length;

    INTERACTIVE_TECH_NODES.forEach((node, idx) => {
      const [col, row] = node.gridPos;
      const gridPos = new Vector3(
        col * 1.04,
        row * 0.74,
        (col + row) % 2 === 0 ? 0.07 : -0.03
      );

      const yNorm = 1 - (idx / (totalNodes - 1)) * 2;
      const rSlice = Math.sqrt(1 - yNorm * yNorm);
      const theta = goldenAngle * idx * 1.65;
      const orbitRadius = 1.38;
      const orbitPos = new Vector3(
        Math.cos(theta) * rSlice * orbitRadius,
        yNorm * orbitRadius * 0.88,
        Math.sin(theta) * rSlice * orbitRadius
      );

      const chassisMat = track(
        new MeshStandardMaterial({
          color: 0x181817,
          roughness: 0.34,
          metalness: 0.58,
          envMapIntensity: 1.15,
        })
      );

      const chassisMesh = new Mesh(keycapChassisGeo, chassisMat);
      chassisMesh.userData = {
        type: 'tech',
        id: node.id,
        index: idx,
        label: `${node.label} — ${node.category}`,
      };
      hitTargetsTech.push(chassisMesh);

      const defaultTex = track(
        createKeycapTexture(node.label, node.badge, node.category, false, isCompactViewport)
      );
      const activeTex = track(
        createKeycapTexture(node.label, node.badge, node.category, true, isCompactViewport)
      );
      const faceMat = track(
        new MeshStandardMaterial({
          map: defaultTex,
          roughness: 0.42,
          metalness: 0.14,
          emissive: new Color(0x000000),
        })
      );

      const faceMesh = new Mesh(keycapFaceGeo, faceMat);
      faceMesh.position.z = 0.074;
      faceMesh.userData = chassisMesh.userData;
      hitTargetsTech.push(faceMesh);

      const edgeMat = track(
        new LineBasicMaterial({
          color: 0xf4f2ec,
          transparent: true,
          opacity: 0.3,
        })
      );
      const edgeLines = new LineSegments(keycapEdgeGeo, edgeMat);

      const tileGroup = new Group();
      tileGroup.position.copy(gridPos);
      tileGroup.add(chassisMesh);
      tileGroup.add(faceMesh);
      tileGroup.add(edgeLines);

      techGroup.add(tileGroup);
      tileHandles.push({
        id: node.id,
        index: idx,
        pairs: node.pairs,
        col,
        row,
        group: tileGroup,
        gridPos,
        orbitPos,
        chassisMat,
        faceMat,
        defaultTex,
        activeTex,
        edgeMat,
        springZ: 0,
        velZ: 0,
        delayedImpulses: [],
      });
    });

    // Curved 3D Bezier synergy arcs between paired tiles
    const synergyLinks = [];
    const seenPairs = new Set();
    const ARC_SEGMENTS = 18;
    tileHandles.forEach((a) => {
      a.pairs.forEach((bId) => {
        const pairKey = [a.id, bId].sort().join(':');
        if (seenPairs.has(pairKey)) return;
        const b = tileHandles.find((t) => t.id === bId);
        if (!b) return;
        seenPairs.add(pairKey);

        const pts = new Float32Array((ARC_SEGMENTS + 1) * 3);
        const lineGeo = track(new BufferGeometry());
        lineGeo.setAttribute('position', new BufferAttribute(pts, 3));

        const lineMat = track(
          new LineBasicMaterial({
            color: 0xd95b3e,
            transparent: true,
            opacity: 0.0,
          })
        );
        const line = new Line(lineGeo, lineMat);
        techGroup.add(line);
        synergyLinks.push({ a, b, lineGeo, lineMat });
      });
    });

    const shockwaves = [];
    const shockRingGeo = track(new RingGeometry(0.36, 0.4, 32));
    for (let i = 0; i < 4; i += 1) {
      const mat = track(
        new MeshBasicMaterial({
          color: 0xd95b3e,
          side: DoubleSide,
          transparent: true,
          opacity: 0,
        })
      );
      const mesh = new Mesh(shockRingGeo, mat);
      mesh.visible = false;
      techGroup.add(mesh);
      shockwaves.push({ mesh, mat, active: false, age: 0 });
    }

    const spawnShockwave = (pos) => {
      const slot = shockwaves.find((s) => !s.active) || shockwaves[0];
      slot.active = true;
      slot.age = 0;
      slot.mesh.visible = true;
      slot.mesh.position.copy(pos);
      slot.mesh.position.z += 0.09;
      slot.mesh.scale.setScalar(0.55);
      slot.mat.opacity = 0.85;
    };

    const triggerTechPulse = (techId) => {
      const source = tileHandles.find((t) => t.id === techId);
      if (!source) return;
      source.velZ -= 0.14;
      spawnShockwave(source.group.position);

      techBackdropUniforms.uPulse.value = 1.0;
      techBackdropUniforms.uPulseOrigin.value.set(
        source.group.position.x / 2.15,
        source.group.position.y / 2.15
      );
      particleMat.uniforms.uEnergy.value = 1.0;

      playPadTone(source.index, stateRef.current.soundEnabled);

      const now = performance.now();
      tileHandles.forEach((other) => {
        if (other.id === techId) return;
        const dist = source.group.position.distanceTo(other.group.position);
        const delayMs = dist * 75;
        const strength = Math.max(0.03, 0.095 - dist * 0.025);
        other.delayedImpulses.push({
          triggerAt: now + delayMs,
          impulse: -strength,
        });
      });
    };

    const triggerWave = () => {
      const now = performance.now();
      techBackdropUniforms.uPulse.value = 1.0;
      techBackdropUniforms.uPulseOrigin.value.set(0, 0);
      particleMat.uniforms.uEnergy.value = 1.2;
      playWaveChord(stateRef.current.soundEnabled);

      tileHandles.forEach((tile) => {
        const order = tile.col + 1 + (1 - tile.row);
        tile.delayedImpulses.push({
          triggerAt: now + order * 65,
          impulse: -0.11,
        });
      });
    };

    triggerTechPulseRef.current = triggerTechPulse;
    triggerWaveRef.current = triggerWave;

    // =========================================================
    // 2. STACK LAYERS SCULPTURE GROUP (PBR MACHINED PLATES)
    // =========================================================
    const stackGroup = new Group();
    stackGroup.visible = false;
    stackGroup.scale.setScalar(0.001);
    rootGroup.add(stackGroup);

    const slabHandles = [];
    const hitTargetsStack = [];
    const slabConfigs = [
      { id: 'frontend', baseY: 0.86, expandedY: 1.12 },
      { id: 'api', baseY: 0.0, expandedY: 0.0 },
      { id: 'data', baseY: -0.86, expandedY: -1.12 },
    ];

    slabConfigs.forEach((cfg) => {
      const layerMeta = STACK_LAYERS.find((l) => l.id === cfg.id);
      const slabGroup = new Group();
      slabGroup.position.y = cfg.baseY;

      const boxGeo = track(new BoxGeometry(2.15, 0.12, 1.5));
      const boxMat = track(
        new MeshStandardMaterial({
          color: 0x1d1d1b,
          roughness: 0.28,
          metalness: 0.58,
          transparent: true,
          opacity: 0.94,
        })
      );
      const boxMesh = new Mesh(boxGeo, boxMat);
      boxMesh.userData = {
        type: 'layer',
        id: cfg.id,
        label: layerMeta ? `${layerMeta.index} · ${layerMeta.title}` : cfg.id,
      };
      slabGroup.add(boxMesh);
      hitTargetsStack.push(boxMesh);

      const edgeGeo = track(new EdgesGeometry(boxGeo));
      const edgeMat = track(
        new LineBasicMaterial({
          color: 0xf4f2ec,
          transparent: true,
          opacity: 0.55,
        })
      );
      slabGroup.add(new LineSegments(edgeGeo, edgeMat));

      const detailMat = track(
        new LineBasicMaterial({
          color: 0xf4f2ec,
          transparent: true,
          opacity: 0.4,
        })
      );

      if (cfg.id === 'frontend') {
        for (let col = -1; col <= 1; col += 1) {
          for (let row = -0.5; row <= 0.5; row += 1) {
            const tileGeo = track(new BoxGeometry(0.52, 0.05, 0.46));
            const tileEdge = track(new EdgesGeometry(tileGeo));
            const tile = new LineSegments(tileEdge, detailMat);
            tile.position.set(col * 0.62, 0.1, row * 0.56);
            slabGroup.add(tile);
          }
        }
      } else if (cfg.id === 'api') {
        const apiRingGeo = track(new TorusGeometry(0.36, 0.015, 10, 44));
        const apiRingMat = track(
          new MeshStandardMaterial({
            color: 0xf4f2ec,
            roughness: 0.3,
            metalness: 0.7,
            transparent: true,
            opacity: 0.6,
          })
        );
        const apiRing = new Mesh(apiRingGeo, apiRingMat);
        apiRing.rotation.x = Math.PI / 2;
        apiRing.position.y = 0.09;
        slabGroup.add(apiRing);

        [
          [-0.62, -0.34],
          [0.62, -0.34],
          [-0.62, 0.34],
          [0.62, 0.34],
        ].forEach(([nx, nz]) => {
          const nodeGeo = track(new BoxGeometry(0.16, 0.08, 0.16));
          const nodeEdge = track(new EdgesGeometry(nodeGeo));
          const node = new LineSegments(nodeEdge, detailMat);
          node.position.set(nx, 0.11, nz);
          slabGroup.add(node);

          const linkGeo = track(
            new BufferGeometry().setFromPoints([
              new Vector3(0, 0.1, 0),
              new Vector3(nx, 0.1, nz),
            ])
          );
          slabGroup.add(new Line(linkGeo, detailMat));
        });
      } else {
        [-0.56, 0, 0.56].forEach((dx) => {
          const cylGeo = track(new CylinderGeometry(0.17, 0.17, 0.16, 20));
          const cylEdge = track(new EdgesGeometry(cylGeo));
          const cyl = new LineSegments(cylEdge, detailMat);
          cyl.position.set(dx, 0.15, -0.2);
          slabGroup.add(cyl);
        });
        const barGeo = track(new BoxGeometry(1.45, 0.07, 0.3));
        const barEdge = track(new EdgesGeometry(barGeo));
        const bar = new LineSegments(barEdge, detailMat);
        bar.position.set(0, 0.1, 0.34);
        slabGroup.add(bar);
      }

      stackGroup.add(slabGroup);
      slabHandles.push({
        id: cfg.id,
        group: slabGroup,
        baseY: cfg.baseY,
        expandedY: cfg.expandedY,
        edgeMat,
        detailMat,
        boxMat,
      });
    });

    const conduitAnchors = [
      [-0.82, -0.52],
      [0.82, -0.52],
      [-0.82, 0.52],
      [0.82, 0.52],
    ];
    const conduitPackets = [];
    const conduitLineMat = track(
      new LineBasicMaterial({
        color: 0xf4f2ec,
        transparent: true,
        opacity: 0.18,
      })
    );

    conduitAnchors.forEach(([cx, cz], idx) => {
      const lineGeo = track(
        new BufferGeometry().setFromPoints([
          new Vector3(cx, -1.15, cz),
          new Vector3(cx, 1.15, cz),
        ])
      );
      stackGroup.add(new Line(lineGeo, conduitLineMat));

      const pulseGeo = track(new SphereGeometry(0.032, 10, 10));
      const pulseMat = track(
        new MeshStandardMaterial({
          color: 0xd95b3e,
          emissive: new Color(0xd95b3e),
          emissiveIntensity: 0.75,
        })
      );
      const pulseMesh = new Mesh(pulseGeo, pulseMat);
      pulseMesh.position.set(cx, 0, cz);
      stackGroup.add(pulseMesh);

      conduitPackets.push({
        mesh: pulseMesh,
        offset: idx * 0.25,
      });
    });

    // =========================================================
    // 3. SCULPTED HI-FI TURNTABLE GROUP (PROJECT VINYL LP)
    // =========================================================
    const turntableGroup = new Group();
    turntableGroup.visible = false;
    turntableGroup.scale.setScalar(0.001);
    rootGroup.add(turntableGroup);

    const hitTargetsTurntable = [];

    // Brushed plinth chassis
    const plinthGeo = track(createBeveledRoundedRectGeo(4.1, 3.25, 0.14, 0.18));
    const plinthMat = track(
      new MeshStandardMaterial({
        color: 0x161615,
        roughness: 0.42,
        metalness: 0.55,
      })
    );
    const plinthMesh = new Mesh(plinthGeo, plinthMat);
    plinthMesh.rotation.x = Math.PI / 2;
    plinthMesh.position.set(0.1, -0.14, 0);
    turntableGroup.add(plinthMesh);

    const plinthEdgeGeo = track(new EdgesGeometry(plinthGeo));
    const plinthEdgeMat = track(
      new LineBasicMaterial({
        color: 0xf4f2ec,
        transparent: true,
        opacity: 0.22,
      })
    );
    const plinthEdges = new LineSegments(plinthEdgeGeo, plinthEdgeMat);
    plinthEdges.rotation.x = Math.PI / 2;
    plinthEdges.position.copy(plinthMesh.position);
    turntableGroup.add(plinthEdges);

    // Metallic platter rim
    const platterRimGeo = track(new CylinderGeometry(1.42, 1.45, 0.09, 64));
    const platterRimMat = track(
      new MeshStandardMaterial({
        color: 0x2c2b29,
        roughness: 0.25,
        metalness: 0.85,
      })
    );
    const platterRim = new Mesh(platterRimGeo, platterRimMat);
    platterRim.position.set(-0.26, -0.02, 0.04);
    turntableGroup.add(platterRim);

    // Spinning LP assembly
    const vinylSpinGroup = new Group();
    vinylSpinGroup.position.set(-0.26, 0.036, 0.04);
    turntableGroup.add(vinylSpinGroup);

    const vinylUniforms = {
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uPulseOrigin: { value: new Vector2(0, 0) },
      uActiveRadius: { value: 0.82 },
      uOpacity: { value: 0.99 },
    };

    const lpDiscGeo = track(new CircleGeometry(1.36, 96));
    const lpDiscMat = track(
      new ShaderMaterial({
        uniforms: vinylUniforms,
        vertexShader: VINYL_VERTEX_SHADER,
        fragmentShader: VINYL_FRAGMENT_SHADER,
        transparent: false,
      })
    );
    const lpDisc = new Mesh(lpDiscGeo, lpDiscMat);
    lpDisc.rotation.x = -Math.PI / 2;
    vinylSpinGroup.add(lpDisc);

    // Editorial terracotta center record label
    const labelTex = track(createRecordLabelTexture());
    const labelGeo = track(new CircleGeometry(0.42, 48));
    const labelMat = track(
      new MeshStandardMaterial({
        map: labelTex,
        roughness: 0.48,
        metalness: 0.08,
      })
    );
    const labelMesh = new Mesh(labelGeo, labelMat);
    labelMesh.rotation.x = -Math.PI / 2;
    labelMesh.position.y = 0.004;
    vinylSpinGroup.add(labelMesh);

    // Center spindle
    const spindleGeo = track(new CylinderGeometry(0.03, 0.03, 0.14, 16));
    const spindleMat = track(
      new MeshStandardMaterial({
        color: 0xf4f2ec,
        roughness: 0.2,
        metalness: 0.9,
      })
    );
    const spindle = new Mesh(spindleGeo, spindleMat);
    spindle.position.y = 0.05;
    vinylSpinGroup.add(spindle);

    // Concentric interactive hit-rings for the 4 turntable tracks
    TURNTABLE_TRACKS.forEach((tr, idx) => {
      const normR = (1.32 - idx * 0.21) * 0.85;
      const ringHitGeo = track(
        new RingGeometry(Math.max(0.42, normR - 0.1), normR + 0.1, 48)
      );
      const ringHitMat = track(
        new MeshBasicMaterial({
          color: 0xd95b3e,
          transparent: true,
          opacity: 0.0,
          side: DoubleSide,
        })
      );
      const ringHit = new Mesh(ringHitGeo, ringHitMat);
      ringHit.rotation.x = -Math.PI / 2;
      ringHit.position.set(-0.26, 0.045, 0.04);
      ringHit.userData = {
        type: 'track',
        id: tr.id,
        index: idx,
        label: `${tr.shortLabel} · ${tr.bpm}`,
      };
      turntableGroup.add(ringHit);
      hitTargetsTurntable.push(ringHit);
    });

    // Articulated Metallic Hi-Fi Tonearm
    const tonearmPivot = new Group();
    tonearmPivot.position.set(1.52, 0.12, -0.96);
    turntableGroup.add(tonearmPivot);

    const metalArmMat = track(
      new MeshStandardMaterial({
        color: 0xd6d3cc,
        roughness: 0.22,
        metalness: 0.88,
      })
    );
    const darkMetalMat = track(
      new MeshStandardMaterial({
        color: 0x262624,
        roughness: 0.35,
        metalness: 0.72,
      })
    );

    const gimbalGeo = track(new CylinderGeometry(0.18, 0.22, 0.16, 24));
    tonearmPivot.add(new Mesh(gimbalGeo, darkMetalMat));

    const counterweightGeo = track(new CylinderGeometry(0.1, 0.1, 0.18, 20));
    const counterweight = new Mesh(counterweightGeo, metalArmMat);
    counterweight.rotation.x = Math.PI / 2;
    counterweight.position.set(0, 0.08, -0.24);
    tonearmPivot.add(counterweight);

    const armTubeGeo = track(new CylinderGeometry(0.022, 0.024, 1.85, 14));
    const armTube = new Mesh(armTubeGeo, metalArmMat);
    armTube.rotation.x = Math.PI / 2;
    armTube.position.set(0, 0.08, 0.78);
    tonearmPivot.add(armTube);

    const headshellGeo = track(new BoxGeometry(0.11, 0.055, 0.24));
    const headshell = new Mesh(headshellGeo, darkMetalMat);
    headshell.position.set(-0.07, 0.06, 1.72);
    headshell.rotation.y = 0.28;
    tonearmPivot.add(headshell);

    const stylusLedGeo = track(new SphereGeometry(0.028, 10, 10));
    const stylusLedMat = track(
      new MeshStandardMaterial({
        color: 0xd95b3e,
        emissive: new Color(0xd95b3e),
        emissiveIntensity: 1.35,
      })
    );
    const stylusLed = new Mesh(stylusLedGeo, stylusLedMat);
    stylusLed.position.set(-0.1, 0.02, 1.81);
    tonearmPivot.add(stylusLed);

    const triggerVinylPulse = (trackId) => {
      const idx = TURNTABLE_TRACKS.findIndex((tr) => tr.id === trackId);
      const safeIdx = idx >= 0 ? idx : 0;
      vinylUniforms.uPulse.value = 1.0;
      vinylUniforms.uPulseOrigin.value.set(0, 0);
      vinylUniforms.uActiveRadius.value = 0.86 - safeIdx * 0.14;
      particleMat.uniforms.uEnergy.value = 0.9;
      playTrackClick(safeIdx, stateRef.current.soundEnabled);
    };
    triggerVinylPulseRef.current = triggerVinylPulse;

    // =========================================================
    // 4. INTERACTION: ORBIT DRAG + RAYCASTER PICKING
    // =========================================================
    const raycaster = new Raycaster();
    const pointerNdc = new Vector2();
    const currentRot = {
      x: targetRotRef.current.x,
      y: targetRotRef.current.y,
    };

    let isDragging = false;
    let dragDistance = 0;
    let lastPointer = { x: 0, y: 0 };
    let userDraggingUntil = 0;

    const getHit = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);

      const curMode = stateRef.current.mode;
      const targets =
        curMode === 'tech'
          ? hitTargetsTech
          : curMode === 'stack'
          ? hitTargetsStack
          : hitTargetsTurntable;

      const hits = raycaster.intersectObjects(targets, false);
      return hits.length > 0 ? hits[0].object.userData : null;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragDistance = 0;
      lastPointer = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
      invalidate();
    };

    const onDragMove = (e) => {
      if (!isDragging) return;

      const dx = e.clientX - lastPointer.x;
      const dy = e.clientY - lastPointer.y;
      dragDistance += Math.hypot(dx, dy);
      lastPointer = { x: e.clientX, y: e.clientY };

      targetRotRef.current.y += dx * 0.008;
      targetRotRef.current.x = MathUtils.clamp(
        targetRotRef.current.x + dy * 0.006,
        -1.05,
        1.05
      );
      userDraggingUntil = performance.now() + 4500;
      invalidate();
    };

    const onHoverMove = (e) => {
      if (isDragging) return;

      const hit = getHit(e.clientX, e.clientY);
      const nextHoveredId = hit ? hit.id : null;
      if (stateRef.current.hoveredId !== nextHoveredId) {
        stateRef.current.hoveredId = nextHoveredId;
        setHoveredLabel(hit ? hit.label : null);
        invalidate();
      }
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab';
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      renderer.domElement.style.cursor = 'grab';

      if (dragDistance < 6) {
        const hit = getHit(e.clientX, e.clientY);
        if (hit) {
          if (hit.type === 'tech') {
            setActiveTechId(hit.id);
            triggerTechPulse(hit.id);
          } else if (hit.type === 'layer') {
            setActiveLayerId(hit.id);
          } else if (hit.type === 'track') {
            setActiveTrackId(hit.id);
            triggerVinylPulse(hit.id);
          }
        }
      }
      invalidate();
    };

    const onPointerLeave = () => {
      isDragging = false;
      stateRef.current.hoveredId = null;
      setHoveredLabel(null);
      renderer.domElement.style.cursor = 'grab';
      invalidate();
    };

    const canvas = renderer.domElement;
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onHoverMove);
    window.addEventListener('pointermove', onDragMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    // =========================================================
    // 5. RESIZE, CONTEXT LOSS, VISIBILITY & ANIMATION LOOP
    // =========================================================
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 400;
      const aspect = w / h;
      const nextMaxDpr = w < 640 ? 1.5 : 2;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, nextMaxDpr));
      camera.aspect = aspect;
      camera.position.z = aspect < 1.05 ? 6.6 : aspect < 1.25 ? 5.9 : 5.2;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      invalidateRef.current?.();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisibleInViewport = true;
    let isContextLost = false;
    let rafId = null;
    let isLoopRunning = false;
    let renderUntil = performance.now() + 1200;

    const startLoop = () => {
      if (isLoopRunning || isContextLost) return;
      isLoopRunning = true;
      rafId = requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      isLoopRunning = false;
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    };

    const invalidate = () => {
      renderUntil = performance.now() + 950;
      startLoop();
    };
    invalidateRef.current = invalidate;

    const onContextLost = (e) => {
      e.preventDefault();
      isContextLost = true;
      stopLoop();
    };

    const onContextRestored = () => {
      isContextLost = false;
      invalidate();
    };

    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (!entries[0]) return;
        isVisibleInViewport = entries[0].isIntersecting;
        if (isVisibleInViewport) invalidate();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else invalidate();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const activeColor = new Color(0xd95b3e);
    const boneColor = new Color(0xf4f2ec);
    const activeEmissive = new Color(0x28100a);
    const zeroEmissive = new Color(0x000000);
    const tempVec = new Vector3();
    const arcMid = new Vector3();
    const arcPoint = new Vector3();

    let simTime = 0;
    let lastFrameTime = performance.now();
    let lastDrawTime = 0;
    const minFrameMs = isCompactViewport ? 33 : 16;

    const animate = (now) => {
      if (!isVisibleInViewport || document.hidden || isContextLost) {
        stopLoop();
        return;
      }

      const freezeMotion = prefersReducedMotion || stateRef.current.motionPaused;

      if (freezeMotion && !isDragging && now > renderUntil) {
        stopLoop();
        return;
      }

      rafId = requestAnimationFrame(animate);

      if (!isDragging && now - lastDrawTime < minFrameMs) {
        return;
      }
      lastDrawTime = now;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;
      if (!freezeMotion) {
        simTime += dt;
      }
      const t = simTime;

      const {
        mode: curMode,
        formation: curFormation,
        activeTechId: curTech,
        activeLayerId: curLayer,
        activeTrackId: curTrack,
        hoveredId,
      } = stateRef.current;

      // Update global GLSL shader uniforms
      particleMat.uniforms.uTime.value = t;
      particleMat.uniforms.uEnergy.value = Math.max(
        0,
        particleMat.uniforms.uEnergy.value * 0.94
      );
      techBackdropUniforms.uTime.value = t;
      techBackdropUniforms.uPulse.value = Math.max(
        0,
        techBackdropUniforms.uPulse.value - dt * 1.4
      );
      vinylUniforms.uTime.value = t;
      vinylUniforms.uPulse.value = Math.max(
        0,
        vinylUniforms.uPulse.value - dt * 1.35
      );

      if (!freezeMotion && !isDragging && now > userDraggingUntil) {
        if (curMode === 'tech') {
          if (curFormation === 'orbit') {
            targetRotRef.current.y += 0.0022;
          } else {
            targetRotRef.current.y = MathUtils.lerp(
              targetRotRef.current.y,
              -0.18 + Math.sin(t * 0.55) * 0.12,
              0.02
            );
          }
        } else if (curMode === 'stack') {
          targetRotRef.current.y += Math.sin(t * 0.45) * 0.0005;
        } else {
          targetRotRef.current.y = MathUtils.lerp(
            targetRotRef.current.y,
            -0.26 + Math.sin(t * 0.42) * 0.07,
            0.025
          );
        }
      }

      currentRot.x = MathUtils.lerp(
        currentRot.x,
        targetRotRef.current.x,
        0.09
      );
      currentRot.y = MathUtils.lerp(
        currentRot.y,
        targetRotRef.current.y,
        0.09
      );
      rootGroup.rotation.x = currentRot.x;
      rootGroup.rotation.y = currentRot.y;

      const nextTechScale = MathUtils.lerp(
        techGroup.scale.x,
        curMode === 'tech' ? 1 : 0.001,
        0.15
      );
      techGroup.scale.setScalar(nextTechScale);
      techGroup.visible = nextTechScale > 0.015;

      const nextStackScale = MathUtils.lerp(
        stackGroup.scale.x,
        curMode === 'stack' ? 1 : 0.001,
        0.15
      );
      stackGroup.scale.setScalar(nextStackScale);
      stackGroup.visible = nextStackScale > 0.015;

      const nextTurntableScale = MathUtils.lerp(
        turntableGroup.scale.x,
        curMode === 'turntable' ? 1 : 0.001,
        0.15
      );
      turntableGroup.scale.setScalar(nextTurntableScale);
      turntableGroup.visible = nextTurntableScale > 0.015;

      // 1. Animate Tech Matrix
      if (techGroup.visible) {
        const isOrbit = curFormation === 'orbit';
        orbitCoreMat.opacity = MathUtils.lerp(
          orbitCoreMat.opacity,
          isOrbit ? 0.24 : 0.0,
          0.1
        );
        if (!freezeMotion) {
          orbitCore.rotation.y += 0.007;
          orbitCore.rotation.x += 0.004;
          techRing.rotation.z += 0.002;
        }

        const activeTile = tileHandles.find((tile) => tile.id === curTech);

        tileHandles.forEach((tile, idx) => {
          if (tile.delayedImpulses.length > 0) {
            const remaining = [];
            tile.delayedImpulses.forEach((evt) => {
              if (now >= evt.triggerAt) {
                tile.velZ += evt.impulse;
                spawnShockwave(tile.group.position);
              } else {
                remaining.push(evt);
              }
            });
            tile.delayedImpulses = remaining;
          }

          tile.velZ += -tile.springZ * 0.18;
          tile.velZ *= 0.78;
          tile.springZ += tile.velZ;

          const isSelected = tile.id === curTech;
          const isHovered = tile.id === hoveredId;
          const isPaired = activeTile ? activeTile.pairs.includes(tile.id) : false;

          const targetTex = isSelected ? tile.activeTex : tile.defaultTex;
          if (tile.faceMat.map !== targetTex) {
            tile.faceMat.map = targetTex;
            tile.faceMat.needsUpdate = true;
          }
          tile.faceMat.emissive.lerp(
            isSelected ? activeEmissive : zeroEmissive,
            0.16
          );

          const baseTarget = isOrbit ? tile.orbitPos : tile.gridPos;
          const hoverLift = isHovered ? 0.17 : isSelected ? 0.09 : 0;
          const ambientFloat = freezeMotion
            ? 0
            : Math.sin(t * 1.6 + idx * 0.8) * 0.03;

          tempVec.copy(baseTarget);
          tempVec.z += hoverLift + tile.springZ + ambientFloat;
          tile.group.position.lerp(tempVec, 0.14);

          if (isOrbit) {
            tile.group.lookAt(0, 0, 0);
            tile.group.rotateY(Math.PI);
          } else {
            tile.group.rotation.x = MathUtils.lerp(
              tile.group.rotation.x,
              tile.springZ * 0.35,
              0.15
            );
            tile.group.rotation.y = MathUtils.lerp(
              tile.group.rotation.y,
              0,
              0.15
            );
            tile.group.rotation.z = MathUtils.lerp(
              tile.group.rotation.z,
              0,
              0.15
            );
          }

          const emphasized = isSelected || isHovered;
          tile.edgeMat.color.lerp(emphasized ? activeColor : boneColor, 0.18);
          tile.edgeMat.opacity = emphasized ? 0.98 : isPaired ? 0.65 : 0.24;
        });

        // Curved 3D Bezier synergy arcs
        synergyLinks.forEach((link) => {
          const pA = link.a.group.position;
          const pB = link.b.group.position;
          arcMid.addVectors(pA, pB).multiplyScalar(0.5);
          arcMid.z += 0.34;

          const posAttr = link.lineGeo.attributes.position;
          for (let s = 0; s <= ARC_SEGMENTS; s += 1) {
            const u = s / ARC_SEGMENTS;
            const inv = 1 - u;
            arcPoint.set(
              inv * inv * pA.x + 2 * inv * u * arcMid.x + u * u * pB.x,
              inv * inv * pA.y + 2 * inv * u * arcMid.y + u * u * pB.y,
              inv * inv * pA.z + 2 * inv * u * arcMid.z + u * u * pB.z
            );
            posAttr.setXYZ(s, arcPoint.x, arcPoint.y, arcPoint.z);
          }
          posAttr.needsUpdate = true;

          const activeFocusId = hoveredId || curTech;
          const isConnected =
            link.a.id === activeFocusId || link.b.id === activeFocusId;
          link.lineMat.opacity = MathUtils.lerp(
            link.lineMat.opacity,
            isConnected ? 0.72 : 0.0,
            0.14
          );
        });

        shockwaves.forEach((sw) => {
          if (!sw.active) return;
          sw.age += 0.032;
          if (sw.age >= 1) {
            sw.active = false;
            sw.mesh.visible = false;
            return;
          }
          sw.mesh.scale.setScalar(0.55 + sw.age * 1.75);
          sw.mat.opacity = (1 - sw.age) * 0.75;
        });
      }

      // 2. Animate Stack Layers
      if (stackGroup.visible) {
        slabHandles.forEach((s) => {
          const isSelected = s.id === curLayer;
          const isHovered = s.id === hoveredId;
          const emphasized = isSelected || isHovered;

          s.group.position.y = MathUtils.lerp(
            s.group.position.y,
            s.expandedY,
            0.12
          );

          s.edgeMat.color.lerp(emphasized ? activeColor : boneColor, 0.16);
          s.edgeMat.opacity = emphasized ? 0.98 : 0.4;
          s.detailMat.color.lerp(emphasized ? activeColor : boneColor, 0.16);
          s.detailMat.opacity = emphasized ? 0.85 : 0.3;
          s.boxMat.opacity = emphasized ? 0.98 : 0.84;
        });

        conduitPackets.forEach((pkt) => {
          const phase = freezeMotion ? 0 : (t * 0.45 + pkt.offset) % 1;
          pkt.mesh.position.y = -1.1 + phase * 2.2;
        });
      }

      // 3. Animate Hi-Fi Vinyl Turntable
      if (turntableGroup.visible) {
        if (!freezeMotion) {
          vinylSpinGroup.rotation.y -= dt * 0.65;
        }
        const trackIdx = TURNTABLE_TRACKS.findIndex((tr) => tr.id === curTrack);
        const safeTrack =
          TURNTABLE_TRACKS[trackIdx >= 0 ? trackIdx : 0] || TURNTABLE_TRACKS[0];
        tonearmPivot.rotation.y = MathUtils.lerp(
          tonearmPivot.rotation.y,
          safeTrack.armAngle,
          0.08
        );
        vinylUniforms.uActiveRadius.value = MathUtils.lerp(
          vinylUniforms.uActiveRadius.value,
          0.86 - (trackIdx >= 0 ? trackIdx : 0) * 0.14,
          0.12
        );
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onHoverMove);
      window.removeEventListener('pointermove', onDragMove);
      window.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);

      disposables.forEach((item) => {
        if (typeof item.dispose === 'function') item.dispose();
      });
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const selectedTech =
    INTERACTIVE_TECH_NODES.find((n) => n.id === activeTechId) ||
    INTERACTIVE_TECH_NODES[0];
  const selectedLayer =
    STACK_LAYERS.find((l) => l.id === activeLayerId) || STACK_LAYERS[0];
  const selectedTrack =
    TURNTABLE_TRACKS.find((tr) => tr.id === activeTrackId) || TURNTABLE_TRACKS[0];
  const linkedProject = PROJECTS.find((p) => p.id === selectedTrack.projectId);

  const handleSelectTech = (id) => {
    setActiveTechId(id);
    if (triggerTechPulseRef.current) {
      triggerTechPulseRef.current(id);
    }
  };

  const handleTriggerWave = () => {
    if (triggerWaveRef.current) {
      triggerWaveRef.current();
    }
  };

  const handleSelectTrack = (trackId) => {
    setActiveTrackId(trackId);
    if (triggerVinylPulseRef.current) {
      triggerVinylPulseRef.current(trackId);
    }
  };

  return (
    <div
      className="w-full bg-ink text-paper border border-ink shadow-xl"
      style={{ contain: 'layout style' }}
    >
      <div className="h-11 flex items-center justify-between gap-1.5 px-2.5 sm:px-4 border-b border-white/10 overflow-hidden">
        <div
          className="inline-flex items-center bg-white/[0.05] p-0.5 border border-white/10 shrink-0"
          role="tablist"
          aria-label="3D architecture view mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'tech'}
            onClick={() => setMode('tech')}
            className={`px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
              mode === 'tech'
                ? 'bg-paper text-ink font-medium'
                : 'text-ink-soft hover:text-paper'
            }`}
          >
            <span className="hidden sm:inline">01 · </span>Matrix
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'stack'}
            onClick={() => setMode('stack')}
            className={`px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
              mode === 'stack'
                ? 'bg-paper text-ink font-medium'
                : 'text-ink-soft hover:text-paper'
            }`}
          >
            <span className="hidden sm:inline">02 · </span>Layers
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'turntable'}
            onClick={() => setMode('turntable')}
            className={`px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.08em] whitespace-nowrap transition-colors ${
              mode === 'turntable'
                ? 'bg-paper text-ink font-medium'
                : 'text-ink-soft hover:text-paper'
            }`}
          >
            <span className="hidden sm:inline">03 · </span>Vinyl
          </button>
        </div>

        {mode === 'tech' ? (
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={handleTriggerWave}
              className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider border border-white/15 text-paper hover:border-accent-strong hover:text-accent-soft whitespace-nowrap transition-colors"
              title="Trigger kinetic wave across tiles"
            >
              Wave
            </button>
            <button
              type="button"
              onClick={() =>
                setFormation((prev) => (prev === 'grid' ? 'orbit' : 'grid'))
              }
              className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider border border-white/15 text-ink-soft hover:text-paper hover:border-white/35 whitespace-nowrap transition-colors"
              title="Switch between Grid and 3D Orbit formation"
            >
              {formation === 'grid' ? 'Orbit' : 'Grid'}
            </button>
          </div>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-soft hidden sm:inline whitespace-nowrap shrink-0">
            {mode === 'turntable' ? 'LP-26 · Spin' : 'Drag · Click'}
          </span>
        )}
      </div>
      <div
        ref={containerRef}
        style={{ touchAction: 'pan-y' }}
        className="relative w-full h-[300px] sm:h-[360px] md:h-[400px] lg:h-[430px] overflow-hidden select-none"
      >
        {webglUnavailable && createFallbackVisual()}

        <div className="pointer-events-none absolute top-3 left-3 sm:left-4 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft/85">
          {mode === 'tech'
            ? 'Studio Synth Tech Matrix'
            : mode === 'stack'
            ? 'Exploded System Architecture'
            : 'Hi-Fi Project Turntable · Side A'}
        </div>

        {hoveredLabel && (
          <div className="pointer-events-none absolute top-3 right-3 sm:right-4 max-w-[52%] truncate bg-ink/85 border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-accent-soft">
            {hoveredLabel}
          </div>
        )}
      </div>
      <div className="px-3 sm:px-4 py-3.5 border-t border-white/10 bg-charcoal-raised space-y-3">
        {mode === 'tech' ? (
          <div className="h-[68px] sm:h-[56px] overflow-hidden flex flex-wrap items-start gap-1.5 content-start">
            {INTERACTIVE_TECH_NODES.map((node) => {
              const isActive = node.id === activeTechId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectTech(node.id)}
                  className={`px-2 py-1 font-mono text-[10px] uppercase tracking-wider border whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-accent-strong bg-accent-strong/15 text-paper'
                      : 'border-white/12 text-ink-soft hover:text-paper hover:border-white/30'
                  }`}
                >
                  {node.shortLabel}
                </button>
              );
            })}
          </div>
        ) : mode === 'stack' ? (
          <div className="h-[68px] sm:h-[56px] grid grid-cols-3 gap-1.5 items-start">
            {STACK_LAYERS.map((layer) => {
              const isActive = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider border whitespace-nowrap truncate text-center transition-colors ${
                    isActive
                      ? 'border-accent-strong bg-accent-strong/15 text-paper'
                      : 'border-white/12 text-ink-soft hover:text-paper hover:border-white/30'
                  }`}
                >
                  {layer.index} · {layer.shortLabel}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="h-[68px] sm:h-[56px] grid grid-cols-2 sm:grid-cols-4 gap-1.5 items-start">
            {TURNTABLE_TRACKS.map((track) => {
              const isActive = track.id === activeTrackId;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleSelectTrack(track.id)}
                  className={`px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider border whitespace-nowrap truncate text-left transition-colors ${
                    isActive
                      ? 'border-accent-strong bg-accent-strong/15 text-paper'
                      : 'border-white/12 text-ink-soft hover:text-paper hover:border-white/30'
                  }`}
                >
                  {track.shortLabel}
                </button>
              );
            })}
          </div>
        )}
        <div className="h-[68px] pt-2 border-t border-white/10 flex flex-col justify-center gap-0.5 overflow-hidden">
          {mode === 'tech' ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-xs font-semibold text-paper truncate">
                    {selectedTech.label}
                  </span>
                  <span className="font-mono text-[10px] text-ink-soft whitespace-nowrap shrink-0">
                    · {selectedTech.category}
                  </span>
                </div>
                {onFilterByTech && (
                  <button
                    type="button"
                    onClick={() => onFilterByTech(selectedTech)}
                    className="font-mono text-[10px] uppercase tracking-wider text-accent-soft hover:text-paper whitespace-nowrap shrink-0 transition-colors"
                  >
                    Filter Work ↓
                  </button>
                )}
              </div>
              <p className="font-mono text-[10px] text-ink-faint truncate">
                {selectedTech.projects}
              </p>
              <p className="text-[11px] text-ink-soft leading-snug truncate">
                {selectedTech.detail}
              </p>
            </>
          ) : mode === 'stack' ? (
            <>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-paper truncate">
                  {selectedLayer.title}
                </span>
                <span className="font-mono text-[10px] text-accent-soft whitespace-nowrap shrink-0">
                  Layer {selectedLayer.index}
                </span>
              </div>
              <p className="font-mono text-[10px] text-ink-faint truncate">
                {selectedLayer.stack}
              </p>
              <p className="text-[11px] text-ink-soft leading-snug truncate">
                {selectedLayer.detail}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-xs font-semibold text-paper truncate">
                    {selectedTrack.trackNo} · {selectedTrack.title}
                  </span>
                  <span className="hidden sm:inline font-mono text-[10px] text-ink-soft whitespace-nowrap shrink-0">
                    {selectedTrack.bpm}
                  </span>
                </div>
                {onSelectProject && linkedProject && (
                  <button
                    type="button"
                    onClick={() => onSelectProject(linkedProject)}
                    className="font-mono text-[10px] uppercase tracking-wider text-accent-soft hover:text-paper whitespace-nowrap shrink-0 transition-colors"
                  >
                    Open Case Study →
                  </button>
                )}
              </div>
              <p className="font-mono text-[10px] text-ink-faint truncate">
                {selectedTrack.subtitle}
              </p>
              <p className="text-[11px] text-ink-soft leading-snug truncate">
                {selectedTrack.accentNote}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
