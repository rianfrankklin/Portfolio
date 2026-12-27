import React, { useEffect, useRef } from 'react';

function readThemeColors() {
  const isDark = document.documentElement.dataset.theme === 'dark';
  if (isDark) {
    return {
      mesh: 'rgba(236, 230, 218, ',
      accent: 'rgba(224, 90, 62, ',
      pine: 'rgba(107, 165, 142, ',
      baseAlpha: 0.16,
      nodeAlpha: 0.34,
    };
  }
  return {
    mesh: 'rgba(23, 22, 20, ',
    accent: 'rgba(200, 64, 39, ',
    pine: 'rgba(31, 69, 57, ',
    baseAlpha: 0.13,
    nodeAlpha: 0.28,
  };
}

export function KineticField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let time = 0;

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let scrollY = window.scrollY || 0;
    let smoothScroll = scrollY;

    // 3D floating geometric constellation nodes
    const NODE_COUNT = 34;
    const nodes = Array.from({ length: NODE_COUNT }, (_, i) => ({
      x: ((i * 73) % 100) / 100 - 0.5,
      y: ((i * 41) % 100) / 100 - 0.5,
      z: 0.15 + (((i * 29) % 100) / 100) * 0.85,
      vx: (((i * 17) % 10) - 5) * 0.00018,
      vy: (((i * 23) % 10) - 5) * 0.00016,
      accent: i % 5 === 0,
      size: i % 5 === 0 ? 2.8 : 1.7,
    }));

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(e) {
      pointer.tx = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      pointer.ty = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    }

    function onScroll() {
      scrollY = window.scrollY || 0;
    }

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);
      const colors = readThemeColors();

      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      smoothScroll += (scrollY - smoothScroll) * 0.06;

      // 1. 3D perspective topographic contour terrain mesh at lower/mid horizon
      const cols = width < 700 ? 18 : 28;
      const rows = width < 700 ? 12 : 16;
      const fov = Math.max(width, height) * 0.82;
      const camYaw = pointer.x * 0.14 + Math.sin(time * 0.22) * 0.05;
      const camPitch = 0.44 + pointer.y * 0.06 + Math.min(smoothScroll / 2600, 0.22);
      const cosY = Math.cos(camYaw);
      const sinY = Math.sin(camYaw);
      const cosP = Math.cos(camPitch);
      const sinP = Math.sin(camPitch);

      const projected = [];
      for (let r = 0; r < rows; r += 1) {
        const rowPts = [];
        const rz = (r / (rows - 1) - 0.15) * 2.55;
        for (let c = 0; c < cols; c += 1) {
          const rx = (c / (cols - 1) - 0.5) * 3.8;
          const wave =
            Math.sin(rx * 1.9 + time * 0.85) * 0.13 +
            Math.cos(rz * 2.1 - time * 0.65) * 0.12 +
            Math.sin((rx + rz) * 1.35 + time * 0.4) * 0.08;
          const ry = wave + 0.55;

          // Rotate around Y then X
          const x1 = rx * cosY - rz * sinY;
          const z1 = rx * sinY + rz * cosY + 2.35;
          const y1 = ry * cosP - z1 * sinP;
          const z2 = ry * sinP + z1 * cosP + 1.15;

          if (z2 > 0.25) {
            const scale = fov / z2;
            rowPts.push({
              sx: width * 0.5 + x1 * scale,
              sy: height * 0.72 + y1 * scale,
              depth: z2,
              elev: wave,
            });
          } else {
            rowPts.push(null);
          }
        }
        projected.push(rowPts);
      }

      // Draw latitude contour lines
      ctx.lineWidth = 0.85;
      for (let r = 0; r < rows; r += 1) {
        ctx.beginPath();
        let started = false;
        const depthFade = Math.max(0.02, 1 - r / (rows + 1));
        for (let c = 0; c < cols; c += 1) {
          const pt = projected[r][c];
          if (!pt) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(pt.sx, pt.sy);
            started = true;
          } else {
            ctx.lineTo(pt.sx, pt.sy);
          }
        }
        const isAccentRow = r === 4 || r === 9;
        ctx.strokeStyle = isAccentRow
          ? `${colors.accent}${(colors.baseAlpha * 1.45 * depthFade).toFixed(3)})`
          : `${colors.mesh}${(colors.baseAlpha * depthFade).toFixed(3)})`;
        ctx.stroke();
      }

      // Draw subtle longitude cross-ribs
      ctx.lineWidth = 0.65;
      for (let c = 0; c < cols; c += 2) {
        ctx.beginPath();
        let started = false;
        for (let r = 0; r < rows; r += 1) {
          const pt = projected[r][c];
          if (!pt) {
            started = false;
            continue;
          }
          if (!started) {
            ctx.moveTo(pt.sx, pt.sy);
            started = true;
          } else {
            ctx.lineTo(pt.sx, pt.sy);
          }
        }
        ctx.strokeStyle = `${colors.mesh}${(colors.baseAlpha * 0.55).toFixed(3)})`;
        ctx.stroke();
      }

      // 2. Floating 3D depth-layered constellation nodes & hairline edges
      const screenNodes = nodes.map((n) => {
        if (!prefersReduced) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x > 0.58 || n.x < -0.58) n.vx *= -1;
          if (n.y > 0.58 || n.y < -0.58) n.vy *= -1;
        }
        const px = width * 0.5 + (n.x - pointer.x * 0.04 * (1 - n.z)) * width * 1.15;
        const py =
          height * 0.5 +
          (n.y - pointer.y * 0.04 * (1 - n.z) - ((smoothScroll * 0.00018 * (1 - n.z)) % 0.6)) *
            height *
            1.15;
        const wrappedY = ((py % (height + 80)) + (height + 80)) % (height + 80) - 40;
        return { sx: px, sy: wrappedY, z: n.z, accent: n.accent, size: n.size };
      });

      const maxDist = width < 700 ? 115 : 155;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < screenNodes.length; i += 1) {
        const a = screenNodes[i];
        for (let j = i + 1; j < screenNodes.length; j += 1) {
          const b = screenNodes[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.14 * (1 - Math.abs(a.z - b.z));
            ctx.strokeStyle =
              a.accent || b.accent
                ? `${colors.accent}${(alpha * 1.35).toFixed(3)})`
                : `${colors.mesh}${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < screenNodes.length; i += 1) {
        const s = screenNodes[i];
        const alpha = colors.nodeAlpha * (1.15 - s.z * 0.65);
        ctx.fillStyle = s.accent
          ? `${colors.accent}${(alpha * 1.6).toFixed(3)})`
          : `${colors.mesh}${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.sx, s.sy, s.size * (1.1 - s.z * 0.4), 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        time += 0.011;
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="kinetic-backdrop" aria-hidden="true" />;
}
