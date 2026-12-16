import React, { useEffect, useRef } from 'react';

/**
 * Full-viewport fixed 2D Canvas fusing Newspaper Broadsheet geometry
 * (column rules, crop marks, measure indices) with Analog Music kinetics
 * (flowing 5-line staves, harmonic crests, concentric vinyl groove arcs).
 */
export default function EditorialAcousticCanvas({ motionPaused = false }) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(motionPaused);

  useEffect(() => {
    pausedRef.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return undefined;

    const motionQuery =
      typeof window !== 'undefined' && window.matchMedia
        ? window.matchMedia('(prefers-reduced-motion: reduce)')
        : null;

    let prefersReduced = motionQuery ? motionQuery.matches : false;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      // Cap DPR to 1 on mobile (<768px) and 1.5 on desktop for 4x faster canvas fills
      const maxDpr = width < 768 ? 1 : 1.5;
      dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
      const nextW = Math.floor(width * dpr);
      const nextH = Math.floor(height * dpr);
      if (canvas.width !== nextW) canvas.width = nextW;
      if (canvas.height !== nextH) canvas.height = nextH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const state = {
      scrollY: 0,
      scrollVel: 0,
      smoothVel: 0,
      pointerX: width * 0.5,
      pointerY: height * 0.4,
      pointerActive: false,
      pointerStrength: 0,
      phase: 0,
    };

    const onScroll = () => {
      const nextY = window.scrollY || 0;
      const delta = nextY - state.scrollY;
      state.scrollY = nextY;
      state.scrollVel = Math.max(-60, Math.min(60, state.scrollVel + delta * 0.25));
    };

    const onPointerMove = (e) => {
      if (e.pointerType === 'touch') return;
      state.pointerX = e.clientX;
      state.pointerY = e.clientY;
      state.pointerActive = true;
    };

    const onPointerLeave = () => {
      state.pointerActive = false;
    };

    const onResize = () => {
      resize();
      if (pausedRef.current || prefersReduced) {
        renderFrame(state.phase);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerleave', onPointerLeave, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const drawRegistrationMark = (x, y, size = 7, alpha = 0.14) => {
      ctx.save();
      ctx.strokeStyle = `rgba(20, 20, 19, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x - size, y);
      ctx.lineTo(x + size, y);
      ctx.moveTo(x, y - size);
      ctx.lineTo(x, y + size);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(x, y, size * 0.55, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const drawVinylDisc = (cx, cy, maxR, rotation, scrollParallax) => {
      ctx.save();
      ctx.translate(cx, cy - scrollParallax);
      ctx.rotate(rotation);

      const ringCount = width < 768 ? 10 : 16;
      for (let i = 0; i < ringCount; i += 1) {
        const t = i / ringCount;
        const r = maxR * (0.28 + t * 0.72);
        const isAccent = i === 4 || i === 11;
        ctx.strokeStyle = isAccent
          ? 'rgba(184, 67, 42, 0.11)'
          : `rgba(20, 20, 19, ${0.042 + (i % 3) * 0.015})`;
        ctx.lineWidth = isAccent ? 1.15 : 0.75;

        const arcStart = (i * 0.42) % (Math.PI * 2);
        const arcSpan = Math.PI * (1.25 + (i % 4) * 0.16);
        ctx.beginPath();
        ctx.arc(0, 0, r, arcStart, arcStart + arcSpan);
        ctx.stroke();
      }

      // Subtle radial tempo tick marks
      const ticks = 12;
      for (let k = 0; k < ticks; k += 1) {
        const ang = (k / ticks) * Math.PI * 2;
        const rIn = maxR * 0.94;
        const rOut = maxR * (k % 3 === 0 ? 1.03 : 0.99);
        ctx.strokeStyle =
          k % 3 === 0
            ? 'rgba(184, 67, 42, 0.16)'
            : 'rgba(20, 20, 19, 0.08)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * rIn, Math.sin(ang) * rIn);
        ctx.lineTo(Math.cos(ang) * rOut, Math.sin(ang) * rOut);
        ctx.stroke();
      }

      ctx.restore();
    };

    const drawStaffGroup = (config, t, velEnergy, scrollOffset) => {
      const {
        yRatio,
        slope,
        ampBase,
        freq,
        speed,
        lineGap,
        accentLineIdx,
        measureLabel,
      } = config;

      const baseY = height * yRatio + ((scrollOffset * config.parallax) % 140);
      const step = width < 768 ? 38 : 18;
      const totalSteps = Math.ceil(width / step) + 2;
      const midLinePoints = [];

      for (let lineIdx = 0; lineIdx < 5; lineIdx += 1) {
        const offsetFromCenter = (lineIdx - 2) * lineGap;
        const isAccent = lineIdx === accentLineIdx;

        ctx.beginPath();
        for (let s = 0; s <= totalSteps; s += 1) {
          const x = s * step;
          const nx = x / Math.max(width, 1);

          // Harmonic multi-sine wave + scroll velocity surge
          const wave1 =
            Math.sin(nx * Math.PI * freq + t * speed + lineIdx * 0.14) *
            (ampBase + velEnergy * 0.55);
          const wave2 =
            Math.cos(nx * Math.PI * (freq * 1.9) - t * speed * 0.75 + lineIdx * 0.08) *
            (ampBase * 0.34 + velEnergy * 0.22);

          // Pointer magnetic harmonic lift
          let pointerLift = 0;
          if (state.pointerStrength > 0.01) {
            const approxY = baseY + offsetFromCenter + (nx - 0.5) * slope;
            const dx = x - state.pointerX;
            const dy = approxY - state.pointerY;
            const distSq = dx * dx + dy * dy;
            const radiusSq = 210 * 210;
            if (distSq < radiusSq) {
              const falloff = 1 - distSq / radiusSq;
              pointerLift =
                Math.sin(nx * 18 - t * 2.4 + lineIdx * 0.35) *
                14 *
                falloff *
                state.pointerStrength;
            }
          }

          const y =
            baseY +
            offsetFromCenter +
            (nx - 0.5) * slope +
            wave1 +
            wave2 +
            pointerLift;

          if (lineIdx === 2) {
            midLinePoints.push({ x, y });
          }

          if (s === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        if (isAccent) {
          ctx.strokeStyle = `rgba(184, 67, 42, ${0.14 + Math.min(0.1, velEnergy * 0.004)})`;
          ctx.lineWidth = 1.15;
        } else {
          ctx.strokeStyle = `rgba(20, 20, 19, ${0.055 + (lineIdx === 2 ? 0.025 : 0)})`;
          ctx.lineWidth = 0.8;
        }
        ctx.stroke();
      }

      // Vertical musical barlines & harmonic note-head dots along the staff
      const barInterval = width < 768 ? 5 : 9;
      for (let i = 3; i < midLinePoints.length - 2; i += barInterval) {
        const pt = midLinePoints[i];
        if (!pt) continue;
        const halfH = lineGap * 2.25;

        ctx.strokeStyle = 'rgba(20, 20, 19, 0.085)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y - halfH);
        ctx.lineTo(pt.x, pt.y + halfH);
        ctx.stroke();

        // Editorial / musical pulse node on alternating bars
        if ((i / barInterval) % 2 === 0) {
          const noteY = pt.y + ((i % 3) - 1) * lineGap;
          ctx.fillStyle = 'rgba(184, 67, 42, 0.22)';
          ctx.beginPath();
          ctx.ellipse(pt.x + 12, noteY, 3.6, 2.5, -0.35, 0, Math.PI * 2);
          ctx.fill();

          // Stem
          ctx.strokeStyle = 'rgba(184, 67, 42, 0.18)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(pt.x + 15, noteY);
          ctx.lineTo(pt.x + 15, noteY - lineGap * 2.2);
          ctx.stroke();
        }
      }

      // Measure label in left margin
      if (width >= 640 && midLinePoints[1]) {
        ctx.save();
        ctx.font = '500 9px "JetBrains Mono", monospace';
        ctx.fillStyle = 'rgba(20, 20, 19, 0.22)';
        ctx.fillText(measureLabel, 18, midLinePoints[1].y - lineGap * 2.9);
        ctx.restore();
      }
    };

    const staffConfigs = [
      {
        yRatio: 0.22,
        slope: -48,
        ampBase: 11,
        freq: 2.2,
        speed: 0.72,
        lineGap: 6.5,
        accentLineIdx: 3,
        parallax: -0.06,
        measureLabel: 'M.01 · 4/4 · SIDE A',
      },
      {
        yRatio: 0.56,
        slope: 38,
        ampBase: 13,
        freq: 1.75,
        speed: -0.58,
        lineGap: 7,
        accentLineIdx: 1,
        parallax: -0.09,
        measureLabel: 'M.02 · 120 BPM',
      },
      {
        yRatio: 0.86,
        slope: -34,
        ampBase: 10,
        freq: 2.5,
        speed: 0.64,
        lineGap: 6,
        accentLineIdx: 2,
        parallax: -0.05,
        measureLabel: 'M.03 · 33⅓ RPM',
      },
    ];

    const renderFrame = (t) => {
      ctx.clearRect(0, 0, width, height);

      // 1. Subtle broadsheet editorial column rules
      const colCount = width >= 1024 ? 6 : width >= 640 ? 4 : 2;
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.032)';
      ctx.lineWidth = 1;
      for (let c = 1; c < colCount; c += 1) {
        const x = Math.round((width / colCount) * c) + 0.5;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      // 2. Corner vinyl groove discs with gentle scroll parallax
      const discRadius = width < 768 ? 135 : 230;
      const scrollShift = (state.scrollY * 0.04) % 90;
      drawVinylDisc(
        width - discRadius * 0.38,
        height * 0.2,
        discRadius,
        t * 0.08 + state.scrollY * 0.00045,
        scrollShift * 0.4
      );
      drawVinylDisc(
        discRadius * 0.34,
        height * 0.82,
        discRadius * 0.85,
        -t * 0.06 - state.scrollY * 0.00035,
        -scrollShift * 0.35
      );

      // 3. Flowing 5-line musical staves
      const velEnergy = Math.abs(state.smoothVel);
      staffConfigs.forEach((cfg) => {
        drawStaffGroup(cfg, t, velEnergy, state.scrollY);
      });

      // 4. Print registration marks in outer viewport corners
      const inset = width < 640 ? 18 : 28;
      drawRegistrationMark(inset, 84, 6, 0.14);
      drawRegistrationMark(width - inset, height - 32, 6, 0.14);
    };

    let rafId = null;
    let lastTime = performance.now();
    let lastDrawTime = 0;
    let mobileActiveUntil = 0;

    const wakeMobileLoop = () => {
      if (width >= 768 || pausedRef.current || prefersReduced || document.hidden) return;
      mobileActiveUntil = performance.now() + 2600;
      if (rafId === null) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const tick = (now) => {
      const isPaused = pausedRef.current || prefersReduced || document.hidden;
      const isMobile = width < 768;

      if (isPaused || (isMobile && now > mobileActiveUntil)) {
        rafId = null;
        return;
      }

      rafId = requestAnimationFrame(tick);

      // Throttle to 24fps on mobile and 30fps on desktop — silky smooth for ambient staves at half the CPU
      const minInterval = isMobile ? 42 : 33;
      if (now - lastDrawTime < minInterval) {
        return;
      }
      lastDrawTime = now;

      const dt = Math.min(0.06, (now - lastTime) / 1000);
      lastTime = now;

      state.phase += dt;
      state.scrollVel *= 0.9;
      state.smoothVel += (state.scrollVel - state.smoothVel) * 0.15;
      state.pointerStrength +=
        ((state.pointerActive ? 1 : 0) - state.pointerStrength) * 0.08;
      renderFrame(state.phase);
    };

    const startOrRenderStatic = () => {
      if (pausedRef.current || prefersReduced) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
        renderFrame(state.phase);
      } else if (width < 768) {
        // On mobile, render a crisp static engraved frame right away (< 4ms CPU),
        // and animate smoothly whenever the user scrolls or touches the page.
        renderFrame(state.phase);
      } else if (rafId === null && !document.hidden) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const onScrollWithWake = () => {
      onScroll();
      wakeMobileLoop();
    };
    window.removeEventListener('scroll', onScroll);
    window.addEventListener('scroll', onScrollWithWake, { passive: true });
    window.addEventListener('touchstart', wakeMobileLoop, { passive: true });

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startOrRenderStatic();
      }
    };

    const onReducedMotionChange = (e) => {
      prefersReduced = e.matches;
      startOrRenderStatic();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    if (motionQuery && motionQuery.addEventListener) {
      motionQuery.addEventListener('change', onReducedMotionChange);
    }

    // Re-check when motionPaused prop changes via lightweight custom event hook
    const onPauseSync = () => startOrRenderStatic();
    window.addEventListener('editorial-motion-sync', onPauseSync);

    // Defer initial canvas measurement & first frame until after first paint
    // so it causes zero forced reflow during initial load.
    const initTimer = window.setTimeout(() => {
      requestAnimationFrame(() => {
        state.scrollY = window.scrollY || 0;
        resize();
        startOrRenderStatic();
      });
    }, 140);

    return () => {
      window.clearTimeout(initTimer);
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollWithWake);
      window.removeEventListener('touchstart', wakeMobileLoop);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('editorial-motion-sync', onPauseSync);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (motionQuery && motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', onReducedMotionChange);
      }
    };
  }, []);

  // Trigger instant sync when motionPaused prop toggles
  useEffect(() => {
    window.dispatchEvent(new Event('editorial-motion-sync'));
  }, [motionPaused]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
      style={{ contain: 'strict' }}
    />
  );
}
