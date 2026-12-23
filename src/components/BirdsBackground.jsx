import { useEffect, useRef } from 'react';

const BASE_BIRD_COUNT = 34;
const MAX_BIRDS = 54;

function createBird(width, height, overrides = {}) {
  const depth = 0.55 + Math.random() * 0.65;
  const angle = (Math.random() - 0.5) * 0.7;
  const dir = Math.random() > 0.25 ? 1 : -1;
  const speed = (1.1 + Math.random() * 1.4) * depth;

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed * dir,
    vy: Math.sin(angle) * speed * 0.5,
    depth,
    size: (9 + Math.random() * 7) * depth,
    wingPhase: Math.random() * Math.PI * 2,
    wingSpeed: 0.11 + Math.random() * 0.08,
    tint: Math.floor(Math.random() * 3),
    life: null, // null = permanent flock bird; number = temporary burst bird
    ...overrides,
  };
}

export default function BirdsBackground({ theme = 'dark', enabled = true }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const birds = Array.from({ length: BASE_BIRD_COUNT }, () =>
      createBird(width, height)
    );
    const ripples = [];

    const pointer = {
      x: width * 0.5,
      y: height * 0.4,
      vx: 0,
      vy: 0,
      active: false,
      lastMove: 0,
    };

    const handlePointerMove = (e) => {
      const now = performance.now();
      pointer.vx = Math.max(-18, Math.min(18, (e.clientX - pointer.x) * 0.45));
      pointer.vy = Math.max(-18, Math.min(18, (e.clientY - pointer.y) * 0.45));
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      pointer.lastMove = now;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleClick = (e) => {
      // Spawn a gentle wind ripple + 4 graceful soaring birds from cursor click
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        alpha: 0.42,
      });

      for (let i = 0; i < 4; i++) {
        if (birds.length >= MAX_BIRDS) break;
        const burstAngle = (Math.PI * 2 * i) / 4 + (Math.random() - 0.5) * 0.5;
        const burstSpeed = 2.6 + Math.random() * 1.4;
        birds.push(
          createBird(width, height, {
            x: e.clientX + (Math.random() - 0.5) * 14,
            y: e.clientY + (Math.random() - 0.5) * 14,
            vx: Math.cos(burstAngle) * burstSpeed,
            vy: Math.sin(burstAngle) * burstSpeed - 0.6,
            depth: 0.85 + Math.random() * 0.35,
            size: 11 + Math.random() * 5,
            wingSpeed: 0.2,
            life: 260 + Math.random() * 120,
          })
        );
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('click', handleClick, { passive: true });

    const darkPalette = [
      [125, 211, 252], // sky-300
      [165, 180, 252], // indigo-300
      [103, 232, 249], // cyan-300
    ];
    const lightPalette = [
      [2, 132, 199], // sky-600
      [79, 70, 229], // indigo-600
      [15, 23, 42], // slate-900
    ];

    const drawBird = (bird, isDark) => {
      const palette = isDark ? darkPalette : lightPalette;
      const [r, g, b] = palette[bird.tint % palette.length];
      const lifeFade = bird.life !== null ? Math.min(1, bird.life / 60) : 1;
      const alpha = (isDark ? 0.28 + bird.depth * 0.34 : 0.24 + bird.depth * 0.32) * lifeFade;

      const heading = Math.atan2(bird.vy, bird.vx);
      const wingSpan = bird.size;
      const flap = Math.sin(bird.wingPhase);
      const wingTipY = -flap * wingSpan * 0.68;
      const wingCtrlY = -flap * wingSpan * 0.42 - wingSpan * 0.22;

      ctx.save();
      ctx.translate(bird.x, bird.y);
      // Slight subtle bank matching vertical velocity
      ctx.rotate(heading * 0.16);
      if (bird.vx < 0) {
        ctx.scale(-1, 1);
      }

      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * 0.55).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.25, 1.55 * bird.depth);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Left & right sweeping swallow wings
      ctx.beginPath();
      ctx.moveTo(-wingSpan, wingTipY);
      ctx.quadraticCurveTo(-wingSpan * 0.45, wingCtrlY, 0, 0);
      ctx.quadraticCurveTo(wingSpan * 0.45, wingCtrlY, wingSpan, wingTipY);
      ctx.stroke();

      // Subtle sleek body silhouette
      ctx.beginPath();
      ctx.ellipse(0, 0.5, wingSpan * 0.22, wingSpan * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    let rafId = 0;

    const tick = (now) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';

      // Soft cursor air-current aura when pointer is actively moving
      const pointerRecentlyMoved = pointer.active && now - pointer.lastMove < 1800;
      if (pointerRecentlyMoved) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          170
        );
        if (isDark) {
          aura.addColorStop(0, 'rgba(56, 189, 248, 0.11)');
          aura.addColorStop(0.5, 'rgba(99, 102, 241, 0.045)');
          aura.addColorStop(1, 'rgba(56, 189, 248, 0)');
        } else {
          aura.addColorStop(0, 'rgba(14, 165, 233, 0.12)');
          aura.addColorStop(0.5, 'rgba(99, 102, 241, 0.05)');
          aura.addColorStop(1, 'rgba(14, 165, 233, 0)');
        }
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 170, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw & update subtle click ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.radius += 3.6;
        rip.alpha *= 0.94;
        if (rip.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = isDark
          ? `rgba(125, 211, 252, ${rip.alpha.toFixed(3)})`
          : `rgba(2, 132, 199, ${rip.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Update flocking boids + cursor steering
      for (let i = birds.length - 1; i >= 0; i--) {
        const b = birds[i];

        if (!reducedMotion) {
          let alignX = 0;
          let alignY = 0;
          let cohX = 0;
          let cohY = 0;
          let sepX = 0;
          let sepY = 0;
          let neighbors = 0;

          for (let j = 0; j < birds.length; j++) {
            if (i === j) continue;
            const other = birds[j];
            const dx = other.x - b.x;
            const dy = other.y - b.y;
            const distSq = dx * dx + dy * dy;

            if (distSq > 0 && distSq < 11500) {
              alignX += other.vx;
              alignY += other.vy;
              cohX += other.x;
              cohY += other.y;
              neighbors++;

              if (distSq < 1800) {
                const dist = Math.sqrt(distSq);
                sepX -= dx / dist;
                sepY -= dy / dist;
              }
            }
          }

          if (neighbors > 0) {
            alignX /= neighbors;
            alignY /= neighbors;
            cohX = cohX / neighbors - b.x;
            cohY = cohY / neighbors - b.y;

            b.vx += alignX * 0.012 + cohX * 0.00055 + sepX * 0.045;
            b.vy += alignY * 0.012 + cohY * 0.00055 + sepY * 0.045;
          }

          // Cursor interaction: gentle attraction in outer ring + graceful wind swoop up close
          if (pointer.active) {
            const dx = pointer.x - b.x;
            const dy = pointer.y - b.y;
            const dist = Math.hypot(dx, dy);

            if (dist > 1 && dist < 320) {
              if (dist < 115) {
                // Swoop briskly along cursor wind and slightly outward
                const push = (115 - dist) / 115;
                b.vx += (-dx / dist) * push * 0.22 + pointer.vx * 0.018;
                b.vy += (-dy / dist) * push * 0.22 + pointer.vy * 0.018;
                b.wingPhase += 0.14 * push;
              } else {
                // Gracefully curve toward cursor flight corridor
                const pull = (320 - dist) / 320;
                b.vx += (dx / dist) * pull * 0.055 + pointer.vx * 0.008;
                b.vy += (dy / dist) * pull * 0.055 + pointer.vy * 0.008;
              }
            }
          }

          // Gentle organic breeze drift
          b.vx += Math.sin(now * 0.00045 + i) * 0.008;
          b.vy += Math.cos(now * 0.00055 + i * 1.3) * 0.007;

          // Clamp velocity smoothly per depth layer
          const maxSpeed = (2.6 + (pointer.active ? 0.65 : 0)) * b.depth;
          const minSpeed = 0.85 * b.depth;
          const speed = Math.hypot(b.vx, b.vy) || 0.01;
          if (speed > maxSpeed) {
            b.vx = (b.vx / speed) * maxSpeed;
            b.vy = (b.vy / speed) * maxSpeed;
          } else if (speed < minSpeed) {
            b.vx = (b.vx / speed) * minSpeed;
            b.vy = (b.vy / speed) * minSpeed;
          }

          b.x += b.vx;
          b.y += b.vy;
          b.wingPhase += b.wingSpeed * (0.85 + speed * 0.24);

          // Wrap smoothly around viewport edges
          const pad = 42;
          if (b.x > width + pad) b.x = -pad;
          if (b.x < -pad) b.x = width + pad;
          if (b.y > height + pad) b.y = -pad;
          if (b.y < -pad) b.y = height + pad;

          if (b.life !== null) {
            b.life -= 1;
            if (b.life <= 0) {
              birds.splice(i, 1);
              continue;
            }
          }
        }

        drawBird(b, isDark);
      }

      // Decay pointer velocity smoothly
      pointer.vx *= 0.88;
      pointer.vy *= 0.88;

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('click', handleClick);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1] transition-opacity duration-500"
    />
  );
}
