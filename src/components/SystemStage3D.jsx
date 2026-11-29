import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { INTERACTIVE_TECH_NODES, STACK_LAYERS } from '../data/portfolioData';

function createKeycapTexture(label, badge, category, isActive) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 352;
  const ctx = canvas.getContext('2d');

  // Card background
  ctx.fillStyle = isActive ? '#261B18' : '#1D1D1B';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle top-left status dot
  ctx.beginPath();
  ctx.arc(36, 40, 6, 0, Math.PI * 2);
  ctx.fillStyle = isActive ? '#D95B3E' : 'rgba(244, 242, 236, 0.35)';
  ctx.fill();

  // Top-right badge
  ctx.font = '500 24px "JetBrains Mono", monospace';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = isActive ? '#E6A48E' : 'rgba(244, 242, 236, 0.52)';
  ctx.fillText(badge, canvas.width - 32, 42);

  // Subtle horizontal divider
  ctx.strokeStyle = isActive ? 'rgba(217, 91, 62, 0.35)' : 'rgba(244, 242, 236, 0.1)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(30, 74);
  ctx.lineTo(canvas.width - 30, 74);
  ctx.stroke();

  // Main tech label
  ctx.font = '700 62px "Inter Tight", "Inter", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#F4F2EC';
  ctx.fillText(label, canvas.width / 2, 198);

  // Bottom category metadata
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillStyle = isActive ? '#E6A48E' : 'rgba(163, 160, 152, 0.85)';
  ctx.fillText(category.toUpperCase(), canvas.width / 2, 298);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

function createFallbackVisual() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center px-6">
      <div className="grid grid-cols-3 gap-2 mb-4">
        {INTERACTIVE_TECH_NODES.map((node) => (
          <div
            key={node.id}
            className="px-3 py-2 border border-white/15 bg-white/[0.04] font-mono text-[10px] text-[#F4F2EC]"
          >
            {node.shortLabel}
          </div>
        ))}
      </div>
      <p className="font-mono text-[11px] uppercase tracking-wider text-[#A3A098]">
        Full-Stack Architecture · 9 Core Technologies
      </p>
    </div>
  );
}

export default function SystemStage3D({ onFilterByTech }) {
  const containerRef = useRef(null);
  const [mode, setMode] = useState('tech');
  const [formation, setFormation] = useState('grid');
  const [activeTechId, setActiveTechId] = useState('nextjs');
  const [activeLayerId, setActiveLayerId] = useState('frontend');
  const [hoveredLabel, setHoveredLabel] = useState(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const stateRef = useRef({
    mode: 'tech',
    formation: 'grid',
    activeTechId: 'nextjs',
    activeLayerId: 'frontend',
    hoveredId: null,
  });

  const targetRotRef = useRef({ x: 0.14, y: -0.18 });
  const triggerTechPulseRef = useRef(null);
  const triggerWaveRef = useRef(null);

  useEffect(() => {
    stateRef.current.mode = mode;
    if (mode === 'tech') {
      targetRotRef.current =
        stateRef.current.formation === 'grid'
          ? { x: 0.14, y: -0.18 }
          : { x: 0.24, y: -0.35 };
    } else {
      targetRotRef.current = { x: 0.42, y: -0.62 };
    }
  }, [mode]);

  useEffect(() => {
    stateRef.current.formation = formation;
    if (stateRef.current.mode === 'tech') {
      targetRotRef.current =
        formation === 'grid' ? { x: 0.14, y: -0.18 } : { x: 0.24, y: -0.35 };
    }
  }, [formation]);

  useEffect(() => {
    stateRef.current.activeTechId = activeTechId;
  }, [activeTechId]);

  useEffect(() => {
    stateRef.current.activeLayerId = activeLayerId;
  }, [activeLayerId]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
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
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(initialW, initialH);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, initialW / initialH, 0.1, 50);
    camera.position.set(0, 0, initialW / initialH < 1.15 ? 6.15 : 5.15);

    const disposables = [];
    const track = (item) => {
      disposables.push(item);
      return item;
    };

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // =========================================================
    // 1. PLAYABLE TECH STACK KEYCAP CLUSTER
    // =========================================================
    const techGroup = new THREE.Group();
    rootGroup.add(techGroup);

    // Subtle central core visible in Orbit formation
    const orbitCoreGeo = track(new THREE.IcosahedronGeometry(0.42, 0));
    const orbitCoreWire = track(new THREE.WireframeGeometry(orbitCoreGeo));
    const orbitCoreMat = track(
      new THREE.LineBasicMaterial({
        color: 0xf4f2ec,
        transparent: true,
        opacity: 0.0,
      })
    );
    const orbitCore = new THREE.LineSegments(orbitCoreWire, orbitCoreMat);
    techGroup.add(orbitCore);

    // Subtle background orbital ring for depth
    const techRingGeo = track(new THREE.TorusGeometry(1.72, 0.004, 8, 96));
    const techRingMat = track(
      new THREE.MeshBasicMaterial({
        color: 0xf4f2ec,
        transparent: true,
        opacity: 0.1,
      })
    );
    const techRing = new THREE.Mesh(techRingGeo, techRingMat);
    techRing.rotation.x = Math.PI / 2.4;
    techGroup.add(techRing);

    const tileHandles = [];
    const hitTargetsTech = [];
    const sideMat = track(new THREE.MeshBasicMaterial({ color: 0x121211 }));
    const tileBoxGeo = track(new THREE.BoxGeometry(0.86, 0.58, 0.14));
    const tileEdgeGeo = track(new THREE.EdgesGeometry(tileBoxGeo));

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const totalNodes = INTERACTIVE_TECH_NODES.length;

    INTERACTIVE_TECH_NODES.forEach((node, idx) => {
      const [col, row] = node.gridPos;
      const gridPos = new THREE.Vector3(
        col * 1.04,
        row * 0.74,
        ((col + row) % 2 === 0 ? 0.06 : -0.04)
      );

      // Balanced spherical distribution for Orbit formation
      const yNorm = 1 - (idx / (totalNodes - 1)) * 2;
      const rSlice = Math.sqrt(1 - yNorm * yNorm);
      const theta = goldenAngle * idx * 1.65;
      const orbitRadius = 1.38;
      const orbitPos = new THREE.Vector3(
        Math.cos(theta) * rSlice * orbitRadius,
        yNorm * orbitRadius * 0.88,
        Math.sin(theta) * rSlice * orbitRadius
      );

      const defaultTex = track(
        createKeycapTexture(node.label, node.badge, node.category, false)
      );
      const activeTex = track(
        createKeycapTexture(node.label, node.badge, node.category, true)
      );
      const faceMat = track(
        new THREE.MeshBasicMaterial({ map: defaultTex })
      );

      const tileMesh = new THREE.Mesh(tileBoxGeo, [
        sideMat,
        sideMat,
        sideMat,
        sideMat,
        faceMat,
        faceMat,
      ]);
      tileMesh.userData = {
        type: 'tech',
        id: node.id,
        label: `${node.label} — ${node.category}`,
      };
      hitTargetsTech.push(tileMesh);

      const edgeMat = track(
        new THREE.LineBasicMaterial({
          color: 0xf4f2ec,
          transparent: true,
          opacity: 0.35,
        })
      );
      const edgeLines = new THREE.LineSegments(tileEdgeGeo, edgeMat);

      const tileGroup = new THREE.Group();
      tileGroup.position.copy(gridPos);
      tileGroup.add(tileMesh);
      tileGroup.add(edgeLines);

      techGroup.add(tileGroup);
      tileHandles.push({
        id: node.id,
        pairs: node.pairs,
        col,
        row,
        group: tileGroup,
        gridPos,
        orbitPos,
        faceMat,
        defaultTex,
        activeTex,
        edgeMat,
        springZ: 0,
        velZ: 0,
        delayedImpulses: [],
      });
    });

    // Synergy connection lines between tiles
    const synergyLinks = [];
    const seenPairs = new Set();
    tileHandles.forEach((a) => {
      a.pairs.forEach((bId) => {
        const pairKey = [a.id, bId].sort().join(':');
        if (seenPairs.has(pairKey)) return;
        const b = tileHandles.find((t) => t.id === bId);
        if (!b) return;
        seenPairs.add(pairKey);

        const lineGeo = track(
          new THREE.BufferGeometry().setFromPoints([
            a.group.position.clone(),
            b.group.position.clone(),
          ])
        );
        const lineMat = track(
          new THREE.LineBasicMaterial({
            color: 0xd95b3e,
            transparent: true,
            opacity: 0.0,
          })
        );
        const line = new THREE.Line(lineGeo, lineMat);
        techGroup.add(line);
        synergyLinks.push({ a, b, lineGeo, lineMat });
      });
    });

    // Pool of expanding shockwave rings for click feedback
    const shockwaves = [];
    const shockRingGeo = track(new THREE.RingGeometry(0.36, 0.4, 32));
    for (let i = 0; i < 4; i += 1) {
      const mat = track(
        new THREE.MeshBasicMaterial({
          color: 0xd95b3e,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0,
        })
      );
      const mesh = new THREE.Mesh(shockRingGeo, mat);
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
      slot.mesh.position.z += 0.08;
      slot.mesh.scale.setScalar(0.55);
      slot.mat.opacity = 0.85;
    };

    const triggerTechPulse = (techId) => {
      const source = tileHandles.find((t) => t.id === techId);
      if (!source) return;
      source.velZ -= 0.13;
      spawnShockwave(source.group.position);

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
    // 2. STACK LAYERS SCULPTURE GROUP
    // =========================================================
    const stackGroup = new THREE.Group();
    stackGroup.visible = false;
    stackGroup.scale.setScalar(0.001);
    rootGroup.add(stackGroup);

    const slabHandles = [];
    const hitTargetsStack = [];
    const slabConfigs = [
      { id: 'frontend', baseY: 0.86, expandedY: 1.15 },
      { id: 'api', baseY: 0.0, expandedY: 0.0 },
      { id: 'data', baseY: -0.86, expandedY: -1.15 },
    ];

    slabConfigs.forEach((cfg) => {
      const layerMeta = STACK_LAYERS.find((l) => l.id === cfg.id);
      const slabGroup = new THREE.Group();
      slabGroup.position.y = cfg.baseY;

      const boxGeo = track(new THREE.BoxGeometry(2.15, 0.12, 1.5));
      const boxMat = track(
        new THREE.MeshBasicMaterial({
          color: 0x1e1e1c,
          transparent: true,
          opacity: 0.94,
        })
      );
      const boxMesh = new THREE.Mesh(boxGeo, boxMat);
      boxMesh.userData = {
        type: 'layer',
        id: cfg.id,
        label: layerMeta ? `${layerMeta.index} · ${layerMeta.title}` : cfg.id,
      };
      slabGroup.add(boxMesh);
      hitTargetsStack.push(boxMesh);

      const edgeGeo = track(new THREE.EdgesGeometry(boxGeo));
      const edgeMat = track(
        new THREE.LineBasicMaterial({
          color: 0xf4f2ec,
          transparent: true,
          opacity: 0.55,
        })
      );
      slabGroup.add(new THREE.LineSegments(edgeGeo, edgeMat));

      const detailMat = track(
        new THREE.LineBasicMaterial({
          color: 0xf4f2ec,
          transparent: true,
          opacity: 0.4,
        })
      );

      if (cfg.id === 'frontend') {
        for (let col = -1; col <= 1; col += 1) {
          for (let row = -0.5; row <= 0.5; row += 1) {
            const tileGeo = track(new THREE.BoxGeometry(0.52, 0.05, 0.46));
            const tileEdge = track(new THREE.EdgesGeometry(tileGeo));
            const tile = new THREE.LineSegments(tileEdge, detailMat);
            tile.position.set(col * 0.62, 0.1, row * 0.56);
            slabGroup.add(tile);
          }
        }
      } else if (cfg.id === 'api') {
        const apiRingGeo = track(new THREE.TorusGeometry(0.36, 0.014, 8, 40));
        const apiRingMat = track(
          new THREE.MeshBasicMaterial({
            color: 0xf4f2ec,
            transparent: true,
            opacity: 0.45,
          })
        );
        const apiRing = new THREE.Mesh(apiRingGeo, apiRingMat);
        apiRing.rotation.x = Math.PI / 2;
        apiRing.position.y = 0.09;
        slabGroup.add(apiRing);

        [
          [-0.62, -0.34],
          [0.62, -0.34],
          [-0.62, 0.34],
          [0.62, 0.34],
        ].forEach(([nx, nz]) => {
          const nodeGeo = track(new THREE.BoxGeometry(0.16, 0.08, 0.16));
          const nodeEdge = track(new THREE.EdgesGeometry(nodeGeo));
          const node = new THREE.LineSegments(nodeEdge, detailMat);
          node.position.set(nx, 0.11, nz);
          slabGroup.add(node);

          const linkGeo = track(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(0, 0.1, 0),
              new THREE.Vector3(nx, 0.1, nz),
            ])
          );
          slabGroup.add(new THREE.Line(linkGeo, detailMat));
        });
      } else {
        [-0.56, 0, 0.56].forEach((dx) => {
          const cylGeo = track(new THREE.CylinderGeometry(0.17, 0.17, 0.16, 18));
          const cylEdge = track(new THREE.EdgesGeometry(cylGeo));
          const cyl = new THREE.LineSegments(cylEdge, detailMat);
          cyl.position.set(dx, 0.15, -0.2);
          slabGroup.add(cyl);
        });
        const barGeo = track(new THREE.BoxGeometry(1.45, 0.07, 0.3));
        const barEdge = track(new THREE.EdgesGeometry(barGeo));
        const bar = new THREE.LineSegments(barEdge, detailMat);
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
      new THREE.LineBasicMaterial({
        color: 0xf4f2ec,
        transparent: true,
        opacity: 0.16,
      })
    );

    conduitAnchors.forEach(([cx, cz], idx) => {
      const lineGeo = track(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(cx, -1.15, cz),
          new THREE.Vector3(cx, 1.15, cz),
        ])
      );
      stackGroup.add(new THREE.Line(lineGeo, conduitLineMat));

      const pulseGeo = track(new THREE.SphereGeometry(0.026, 8, 8));
      const pulseMat = track(new THREE.MeshBasicMaterial({ color: 0xd95b3e }));
      const pulseMesh = new THREE.Mesh(pulseGeo, pulseMat);
      pulseMesh.position.set(cx, 0, cz);
      stackGroup.add(pulseMesh);

      conduitPackets.push({
        mesh: pulseMesh,
        offset: idx * 0.25,
      });
    });

    // =========================================================
    // 3. INTERACTION: ORBIT DRAG + RAYCASTER PICKING
    // =========================================================
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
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
      const targets =
        stateRef.current.mode === 'tech' ? hitTargetsTech : hitTargetsStack;
      const hits = raycaster.intersectObjects(targets, false);
      return hits.length > 0 ? hits[0].object.userData : null;
    };

    const onPointerDown = (e) => {
      isDragging = true;
      dragDistance = 0;
      lastPointer = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };

    const onPointerMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - lastPointer.x;
        const dy = e.clientY - lastPointer.y;
        dragDistance += Math.hypot(dx, dy);
        lastPointer = { x: e.clientX, y: e.clientY };

        targetRotRef.current.y += dx * 0.008;
        targetRotRef.current.x = THREE.MathUtils.clamp(
          targetRotRef.current.x + dy * 0.006,
          -1.05,
          1.05
        );
        userDraggingUntil = performance.now() + 4500;
        return;
      }

      const hit = getHit(e.clientX, e.clientY);
      const nextHoveredId = hit ? hit.id : null;
      if (stateRef.current.hoveredId !== nextHoveredId) {
        stateRef.current.hoveredId = nextHoveredId;
        setHoveredLabel(hit ? hit.label : null);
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
          }
        }
      }
    };

    const onPointerLeave = () => {
      isDragging = false;
      stateRef.current.hoveredId = null;
      setHoveredLabel(null);
      renderer.domElement.style.cursor = 'grab';
    };

    const canvas = renderer.domElement;
    canvas.style.cursor = 'grab';
    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    // =========================================================
    // 4. RESIZE, VISIBILITY & ANIMATION LOOP
    // =========================================================
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 400;
      const aspect = w / h;
      camera.aspect = aspect;
      camera.position.z = aspect < 1.15 ? 6.15 : 5.15;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let isVisibleInViewport = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          isVisibleInViewport = entries[0].isIntersecting;
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = null;
    const activeColor = new THREE.Color(0xd95b3e);
    const boneColor = new THREE.Color(0xf4f2ec);
    const tempVec = new THREE.Vector3();

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);

      if (!isVisibleInViewport || document.hidden) return;

      const t = now * 0.001;
      const {
        mode: curMode,
        formation: curFormation,
        activeTechId: curTech,
        activeLayerId: curLayer,
        hoveredId,
      } = stateRef.current;

      if (!prefersReducedMotion && !isDragging && now > userDraggingUntil) {
        if (curMode === 'tech') {
          if (curFormation === 'orbit') {
            targetRotRef.current.y += 0.0022;
          } else {
            targetRotRef.current.y = THREE.MathUtils.lerp(
              targetRotRef.current.y,
              -0.18 + Math.sin(t * 0.55) * 0.12,
              0.02
            );
          }
        } else {
          targetRotRef.current.y += Math.sin(t * 0.45) * 0.0005;
        }
      }

      currentRot.x = THREE.MathUtils.lerp(currentRot.x, targetRotRef.current.x, 0.09);
      currentRot.y = THREE.MathUtils.lerp(currentRot.y, targetRotRef.current.y, 0.09);
      rootGroup.rotation.x = currentRot.x;
      rootGroup.rotation.y = currentRot.y;

      const techTargetScale = curMode === 'tech' ? 1 : 0.001;
      const stackTargetScale = curMode === 'stack' ? 1 : 0.001;

      const nextTechScale = THREE.MathUtils.lerp(
        techGroup.scale.x,
        techTargetScale,
        0.12
      );
      techGroup.scale.setScalar(nextTechScale);
      techGroup.visible = nextTechScale > 0.02;

      const nextStackScale = THREE.MathUtils.lerp(
        stackGroup.scale.x,
        stackTargetScale,
        0.12
      );
      stackGroup.scale.setScalar(nextStackScale);
      stackGroup.visible = nextStackScale > 0.02;

      // Animate Playable 3D Tech Stack
      if (techGroup.visible) {
        const isOrbit = curFormation === 'orbit';
        orbitCore.rotation.y = t * 0.35;
        orbitCore.rotation.x = t * 0.2;
        orbitCoreMat.opacity = THREE.MathUtils.lerp(
          orbitCoreMat.opacity,
          isOrbit ? 0.28 : 0,
          0.1
        );
        techRingMat.opacity = THREE.MathUtils.lerp(
          techRingMat.opacity,
          isOrbit ? 0.16 : 0.06,
          0.1
        );

        const activeTile = tileHandles.find((tile) => tile.id === curTech);

        tileHandles.forEach((tile, idx) => {
          // Process scheduled ripple impulses
          if (tile.delayedImpulses.length > 0) {
            const remaining = [];
            tile.delayedImpulses.forEach((evt) => {
              if (now >= evt.triggerAt) {
                tile.velZ += evt.impulse;
              } else {
                remaining.push(evt);
              }
            });
            tile.delayedImpulses = remaining;
          }

          // Damped spring Z recoil
          tile.velZ += -tile.springZ * 0.18;
          tile.velZ *= 0.78;
          tile.springZ += tile.velZ;

          const isSelected = tile.id === curTech;
          const isHovered = tile.id === hoveredId;
          const isPaired = activeTile ? activeTile.pairs.includes(tile.id) : false;

          // Update active keycap texture if needed
          const targetTex = isSelected ? tile.activeTex : tile.defaultTex;
          if (tile.faceMat.map !== targetTex) {
            tile.faceMat.map = targetTex;
            tile.faceMat.needsUpdate = true;
          }

          const baseTarget = isOrbit ? tile.orbitPos : tile.gridPos;
          const hoverLift = isHovered ? 0.16 : isSelected ? 0.08 : 0;
          const ambientFloat = prefersReducedMotion
            ? 0
            : Math.sin(t * 1.6 + idx * 0.8) * 0.03;

          tempVec.copy(baseTarget);
          tempVec.z += hoverLift + tile.springZ + ambientFloat;

          tile.group.position.lerp(tempVec, 0.14);

          if (isOrbit) {
            tile.group.lookAt(0, 0, 0);
            tile.group.rotateY(Math.PI);
          } else {
            tile.group.rotation.x = THREE.MathUtils.lerp(
              tile.group.rotation.x,
              tile.springZ * 0.35,
              0.15
            );
            tile.group.rotation.y = THREE.MathUtils.lerp(
              tile.group.rotation.y,
              0,
              0.15
            );
            tile.group.rotation.z = THREE.MathUtils.lerp(
              tile.group.rotation.z,
              0,
              0.15
            );
          }

          const emphasized = isSelected || isHovered;
          tile.edgeMat.color.lerp(emphasized ? activeColor : boneColor, 0.18);
          tile.edgeMat.opacity = emphasized ? 0.98 : isPaired ? 0.65 : 0.24;
        });

        // Update synergy connection beams
        synergyLinks.forEach((link) => {
          const posAttr = link.lineGeo.attributes.position;
          posAttr.setXYZ(
            0,
            link.a.group.position.x,
            link.a.group.position.y,
            link.a.group.position.z
          );
          posAttr.setXYZ(
            1,
            link.b.group.position.x,
            link.b.group.position.y,
            link.b.group.position.z
          );
          posAttr.needsUpdate = true;

          const activeFocusId = hoveredId || curTech;
          const isConnected =
            link.a.id === activeFocusId || link.b.id === activeFocusId;
          link.lineMat.opacity = THREE.MathUtils.lerp(
            link.lineMat.opacity,
            isConnected ? 0.68 : 0.0,
            0.14
          );
        });

        // Animate expanding shockwave rings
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

      // Animate Stack Layers
      if (stackGroup.visible) {
        slabHandles.forEach((s) => {
          const isSelected = s.id === curLayer;
          const isHovered = s.id === hoveredId;
          const emphasized = isSelected || isHovered;

          s.group.position.y = THREE.MathUtils.lerp(
            s.group.position.y,
            s.expandedY,
            0.12
          );

          s.edgeMat.color.lerp(emphasized ? activeColor : boneColor, 0.16);
          s.edgeMat.opacity = emphasized ? 0.98 : 0.4;
          s.detailMat.color.lerp(emphasized ? activeColor : boneColor, 0.16);
          s.detailMat.opacity = emphasized ? 0.85 : 0.3;
          s.boxMat.opacity = emphasized ? 0.98 : 0.82;
        });

        conduitPackets.forEach((pkt) => {
          const phase = prefersReducedMotion ? 0 : (t * 0.45 + pkt.offset) % 1;
          pkt.mesh.position.y = -1.1 + phase * 2.2;
        });
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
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

  return (
    <div className="w-full bg-[#141413] text-[#F4F2EC] border border-[#141413]">
      {/* Instrument Top Chrome — Strictly Single-Line Height */}
      <div className="h-11 flex items-center justify-between gap-2 px-3 sm:px-4 border-b border-white/10">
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
            className={`px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors ${
              mode === 'tech'
                ? 'bg-[#F4F2EC] text-[#141413] font-medium'
                : 'text-[#A3A098] hover:text-[#F4F2EC]'
            }`}
          >
            01 · Tech Stack
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'stack'}
            onClick={() => setMode('stack')}
            className={`px-2 sm:px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] whitespace-nowrap transition-colors ${
              mode === 'stack'
                ? 'bg-[#F4F2EC] text-[#141413] font-medium'
                : 'text-[#A3A098] hover:text-[#F4F2EC]'
            }`}
          >
            02 · Stack Layers
          </button>
        </div>

        {mode === 'tech' ? (
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={handleTriggerWave}
              className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider border border-white/15 text-[#F4F2EC] hover:border-[#D95B3E] hover:text-[#E6A48E] whitespace-nowrap transition-colors"
              title="Trigger kinetic wave across tiles"
            >
              Wave
            </button>
            <button
              type="button"
              onClick={() =>
                setFormation((prev) => (prev === 'grid' ? 'orbit' : 'grid'))
              }
              className="px-2 py-1 font-mono text-[10px] uppercase tracking-wider border border-white/15 text-[#A3A098] hover:text-[#F4F2EC] hover:border-white/35 whitespace-nowrap transition-colors"
              title="Switch between Grid and 3D Orbit formation"
            >
              {formation === 'grid' ? 'Orbit' : 'Grid'}
            </button>
          </div>
        ) : (
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#A3A098] hidden sm:inline whitespace-nowrap shrink-0">
            Drag · Click
          </span>
        )}
      </div>

      {/* WebGL Canvas Stage */}
      <div
        ref={containerRef}
        style={{ touchAction: 'pan-y' }}
        className="relative w-full h-[330px] sm:h-[380px] lg:h-[410px] overflow-hidden select-none"
      >
        {webglUnavailable && createFallbackVisual()}

        <div className="pointer-events-none absolute top-3 left-3 sm:left-4 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A3A098]/85">
          {mode === 'tech'
            ? 'Interactive Tech Matrix'
            : 'Exploded System Architecture'}
        </div>

        {hoveredLabel && (
          <div className="pointer-events-none absolute top-3 right-3 sm:right-4 max-w-[52%] truncate bg-[#141413]/85 border border-white/15 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#E6A48E]">
            {hoveredLabel}
          </div>
        )}
      </div>

      {/* Bottom Interactive Selector & Fixed-Height Telemetry Readout */}
      <div className="px-3 sm:px-4 py-3.5 border-t border-white/10 bg-[#181817] space-y-3">
        {mode === 'tech' ? (
          <div className="flex flex-wrap items-center gap-1.5 min-h-[54px] content-start">
            {INTERACTIVE_TECH_NODES.map((node) => {
              const isActive = node.id === activeTechId;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectTech(node.id)}
                  className={`px-2 py-1 font-mono text-[10px] uppercase tracking-wider border whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-[#D95B3E] bg-[#D95B3E]/15 text-[#F4F2EC]'
                      : 'border-white/12 text-[#A3A098] hover:text-[#F4F2EC] hover:border-white/30'
                  }`}
                >
                  {node.shortLabel}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1.5 min-h-[54px] items-start">
            {STACK_LAYERS.map((layer) => {
              const isActive = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => setActiveLayerId(layer.id)}
                  className={`px-2 py-1.5 font-mono text-[10px] uppercase tracking-wider border whitespace-nowrap truncate text-center transition-colors ${
                    isActive
                      ? 'border-[#D95B3E] bg-[#D95B3E]/15 text-[#F4F2EC]'
                      : 'border-white/12 text-[#A3A098] hover:text-[#F4F2EC] hover:border-white/30'
                  }`}
                >
                  {layer.index} · {layer.shortLabel}
                </button>
              );
            })}
          </div>
        )}

        {/* Fixed-height Telemetry Box — Zero layout shift */}
        <div className="h-[68px] pt-2 border-t border-white/10 flex flex-col justify-center gap-0.5 overflow-hidden">
          {mode === 'tech' ? (
            <>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="text-xs font-semibold text-[#F4F2EC] truncate">
                    {selectedTech.label}
                  </span>
                  <span className="font-mono text-[10px] text-[#A3A098] whitespace-nowrap shrink-0">
                    · {selectedTech.category}
                  </span>
                </div>
                {onFilterByTech && (
                  <button
                    type="button"
                    onClick={() => onFilterByTech(selectedTech)}
                    className="font-mono text-[10px] uppercase tracking-wider text-[#E6A48E] hover:text-[#F4F2EC] whitespace-nowrap shrink-0 transition-colors"
                  >
                    Filter Work ↓
                  </button>
                )}
              </div>
              <p className="font-mono text-[10px] text-[#D6D3CC] truncate">
                {selectedTech.projects}
              </p>
              <p className="text-[11px] text-[#A3A098] leading-snug truncate">
                {selectedTech.detail}
              </p>
            </>
          ) : (
            <>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs font-semibold text-[#F4F2EC] truncate">
                  {selectedLayer.title}
                </span>
                <span className="font-mono text-[10px] text-[#E6A48E] whitespace-nowrap shrink-0">
                  Layer {selectedLayer.index}
                </span>
              </div>
              <p className="font-mono text-[10px] text-[#D6D3CC] truncate">
                {selectedLayer.stack}
              </p>
              <p className="text-[11px] text-[#A3A098] leading-snug truncate">
                {selectedLayer.detail}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
