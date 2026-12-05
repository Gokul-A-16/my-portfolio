import React, { useEffect, useRef, useState } from 'react';

type CursorMode = 'default' | 'button' | 'interactive' | 'image' | 'text';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
}

interface StreakPoint {
  x: number;
  y: number;
  alpha: number;
  speed: number;
}

interface ClickRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

const HUD_COLORS = ['#00E5FF', '#FFC857', '#F5A623', '#FFFFFF'] as const;

const classifyTarget = (target: EventTarget | null): CursorMode => {
  if (!(target instanceof Element)) return 'default';

  const buttonEl = target.closest(
    'button, [role="button"], input[type="submit"], input[type="button"], .btn',
  );
  if (buttonEl) return 'button';

  const interactiveEl = target.closest(
    'a, select, label[for], [tabindex]:not([tabindex="-1"]), [data-cursor="pointer"]',
  );
  if (interactiveEl) return 'interactive';

  const mediaEl = target.closest('img, video, picture, canvas[data-scannable], [data-cursor="scan"]');
  if (mediaEl) return 'image';

  const textEl = target.closest(
    'input:not([type="submit"]):not([type="button"]), textarea, [contenteditable="true"], p, h1, h2, h3, h4, h5, h6, li, blockquote, code, pre',
  );
  if (textEl) return 'text';

  return 'default';
};

export const HolographicCursor: React.FC = () => {
  const [enabled, setEnabled] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const coreDotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const syncPointerSupport = () => {
      setEnabled(finePointerQuery.matches);
    };

    syncPointerSupport();
    finePointerQuery.addEventListener('change', syncPointerSupport);
    return () => finePointerQuery.removeEventListener('change', syncPointerSupport);
  }, []);

  useEffect(() => {
    if (!enabled) {
      document.documentElement.classList.remove('has-holographic-cursor');
      return;
    }

    document.documentElement.classList.add('has-holographic-cursor');

    const canvas = canvasRef.current;
    const reticle = reticleRef.current;
    const coreDot = coreDotRef.current;
    if (!canvas || !reticle || !coreDot) {
      return () => {
        document.documentElement.classList.remove('has-holographic-cursor');
      };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        document.documentElement.classList.remove('has-holographic-cursor');
      };
    }

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resizeCanvas = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const particles: TrailParticle[] = [];
    const streaks: StreakPoint[] = [];
    const ripples: ClickRipple[] = [];

    let mouseX = window.innerWidth * 0.5;
    let mouseY = window.innerHeight * 0.5;
    let ringX = mouseX;
    let ringY = mouseY;
    let prevMouseX = mouseX;
    let prevMouseY = mouseY;
    let isVisible = false;
    let currentMode: CursorMode = 'default';
    let clickTimer = 0;
    let frameId = 0;
    let colorCycle = 0;

    const setMode = (nextMode: CursorMode) => {
      if (currentMode === nextMode) return;
      reticle.classList.remove(
        'hud-cursor--button',
        'hud-cursor--interactive',
        'hud-cursor--image',
        'hud-cursor--text',
      );
      if (nextMode !== 'default') {
        reticle.classList.add(`hud-cursor--${nextMode}`);
      }
      currentMode = nextMode;
    };

    const setVisibility = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      reticle.style.opacity = visible ? '1' : '0';
      coreDot.style.opacity = visible ? '1' : '0';
    };

    const spawnParticles = (x: number, y: number, vx: number, vy: number, speed: number) => {
      const count = speed > 18 ? 3 : speed > 4 ? 2 : 1;
      for (let i = 0; i < count; i += 1) {
        if (particles.length >= 64) particles.shift();
        const color = HUD_COLORS[colorCycle % HUD_COLORS.length];
        colorCycle += 1;
        particles.push({
          x: x + (Math.random() - 0.5) * 4,
          y: y + (Math.random() - 0.5) * 4,
          vx: -vx * 0.06 + (Math.random() - 0.5) * 0.9,
          vy: -vy * 0.06 + (Math.random() - 0.5) * 0.9,
          radius: speed > 16 ? 2.2 + Math.random() * 1.4 : 1.4 + Math.random() * 1.1,
          alpha: 0.78,
          decay: 0.032 + Math.random() * 0.02,
          color,
        });
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      mouseX = event.clientX;
      mouseY = event.clientY;
      setVisibility(true);
      setMode(classifyTarget(event.target));

      const dx = mouseX - prevMouseX;
      const dy = mouseY - prevMouseY;
      const speed = Math.hypot(dx, dy);

      if (speed > 1.5) {
        spawnParticles(mouseX, mouseY, dx, dy, speed);
      }

      if (speed > 10) {
        if (streaks.length >= 16) streaks.shift();
        streaks.push({
          x: mouseX,
          y: mouseY,
          alpha: Math.min(0.65, speed / 42),
          speed,
        });
      }

      prevMouseX = mouseX;
      prevMouseY = mouseY;
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      mouseX = event.clientX;
      mouseY = event.clientY;
      setVisibility(true);

      reticle.classList.add('hud-cursor--clicking');
      coreDot.classList.add('hud-cursor-dot--clicking');
      window.clearTimeout(clickTimer);
      clickTimer = window.setTimeout(() => {
        reticle.classList.remove('hud-cursor--clicking');
        coreDot.classList.remove('hud-cursor-dot--clicking');
      }, 280);

      ripples.push(
        {
          x: mouseX,
          y: mouseY,
          radius: 6,
          maxRadius: 42,
          alpha: 0.9,
          color: '#00E5FF',
        },
        {
          x: mouseX,
          y: mouseY,
          radius: 3,
          maxRadius: 28,
          alpha: 0.85,
          color: '#FFC857',
        },
      );
    };

    const onPointerLeave = () => {
      setVisibility(false);
    };

    const onWindowBlur = () => {
      setVisibility(false);
    };

    const renderFrame = () => {
      const coreScale = reticle.classList.contains('hud-cursor--clicking') ? 0.72 : 1;
      coreDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) scale(${coreScale})`;

      ringX += (mouseX - ringX) * 0.34;
      ringY += (mouseY - ringY) * 0.34;
      reticle.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      if (streaks.length > 1) {
        for (let i = 1; i < streaks.length; i += 1) {
          const prev = streaks[i - 1];
          const curr = streaks[i];
          const segmentAlpha = Math.min(prev.alpha, curr.alpha);
          if (segmentAlpha > 0.02) {
            const grad = ctx.createLinearGradient(prev.x, prev.y, curr.x, curr.y);
            grad.addColorStop(0, `rgba(245, 166, 35, ${segmentAlpha * 0.35})`);
            grad.addColorStop(1, `rgba(0, 229, 255, ${segmentAlpha * 0.75})`);
            ctx.strokeStyle = grad;
            ctx.lineWidth = Math.min(2.4, 0.8 + curr.speed * 0.035);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
        }
      }

      for (let i = streaks.length - 1; i >= 0; i -= 1) {
        streaks[i].alpha -= 0.065;
        if (streaks[i].alpha <= 0.01) {
          streaks.splice(i, 1);
        }
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;
        p.radius *= 0.965;

        if (p.alpha <= 0.02 || p.radius <= 0.2) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const r = ripples[i];
        r.radius += (r.maxRadius - r.radius) * 0.22 + 0.8;
        r.alpha -= 0.045;

        if (r.alpha <= 0.02 || r.radius >= r.maxRadius) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = r.alpha;
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 1.4;
        ctx.shadowBlur = 10;
        ctx.shadowColor = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      frameId = window.requestAnimationFrame(renderFrame);
    };

    window.addEventListener('resize', resizeCanvas, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('blur', onWindowBlur);
    frameId = window.requestAnimationFrame(renderFrame);

    return () => {
      document.documentElement.classList.remove('has-holographic-cursor');
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(clickTimer);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <canvas ref={canvasRef} className="hud-cursor-canvas" aria-hidden="true" />

      <div ref={coreDotRef} className="hud-cursor-dot" aria-hidden="true">
        <span className="hud-cursor-dot__core" />
      </div>

      <div ref={reticleRef} className="hud-cursor" aria-hidden="true">
        <svg
          className="hud-cursor__svg"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g className="hud-ring hud-ring--outer">
            <circle
              cx="50"
              cy="50"
              r="43"
              stroke="#00E5FF"
              strokeOpacity="0.72"
              strokeWidth="1.25"
              strokeDasharray="18 7 6 7 24 8"
              strokeLinecap="round"
            />
            <path
              d="M50 3V8 M50 92V97 M3 50H8 M92 50H97"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M17.5 17.5L21 21 M82.5 17.5L79 21 M17.5 82.5L21 79 M82.5 82.5L79 79"
              stroke="#00E5FF"
              strokeOpacity="0.75"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
          </g>

          <g className="hud-ring hud-ring--middle">
            <circle
              cx="50"
              cy="50"
              r="33"
              stroke="#F5A623"
              strokeOpacity="0.88"
              strokeWidth="1.45"
              strokeDasharray="14 6 4 6 19 7"
              strokeLinecap="round"
            />
            <circle
              cx="50"
              cy="50"
              r="28"
              stroke="#FFC857"
              strokeOpacity="0.35"
              strokeWidth="0.9"
              strokeDasharray="2 5"
            />
          </g>

          <g className="hud-ring hud-ring--inner">
            <circle
              cx="50"
              cy="50"
              r="18"
              stroke="#00E5FF"
              strokeOpacity="0.6"
              strokeWidth="1"
              strokeDasharray="9 5"
            />
            <path
              d="M36 42C38.5 36.8 43.8 33.2 50 33.2 M64 58C61.5 63.2 56.2 66.8 50 66.8"
              stroke="#FFFFFF"
              strokeOpacity="0.85"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </g>

          <g className="hud-reticle-ticks">
            <line x1="50" y1="22" x2="50" y2="26" stroke="#FFC857" strokeWidth="1.2" />
            <line x1="50" y1="74" x2="50" y2="78" stroke="#FFC857" strokeWidth="1.2" />
            <line x1="22" y1="50" x2="26" y2="50" stroke="#00E5FF" strokeWidth="1.2" />
            <line x1="74" y1="50" x2="78" y2="50" stroke="#00E5FF" strokeWidth="1.2" />
          </g>
        </svg>

        <span className="hud-cursor__scanline" />
      </div>
    </>
  );
};
