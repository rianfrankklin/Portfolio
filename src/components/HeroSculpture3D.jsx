import React, { useEffect, useRef, useState } from 'react';
import { Rotate3d } from 'lucide-react';
import { CropMarks } from './SealStamp';

// Generate icosahedron vertices & edges
function buildIcosahedron(radius = 1) {
  const t = (1 + Math.sqrt(5)) / 2;
  const raw = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ];
  const verts = raw.map(([x, y, z]) => {
    const len = Math.hypot(x, y, z);
    return [(x / len) * radius, (y / len) * radius, (z / len) * radius];
  });
  const edges = [];
  for (let i = 0; i < verts.length; i += 1) {
    for (let j = i + 1; j < verts.length; j += 1) {
      const d = Math.hypot(
        verts[i][0] - verts[j][0],
        verts[i][1] - verts[j][1],
        verts[i][2] - verts[j][2]
      );
      if (d < 1.15 * radius) edges.push([i, j]);
    }
  }
  return { verts, edges };
}

function buildOctahedron(radius = 0.56) {
  const verts = [
    [radius, 0, 0], [-radius, 0, 0],
    [0, radius, 0], [0, -radius, 0],
    [0, 0, radius], [0, 0, -radius],
  ];
  const edges = [
    [0, 2], [0, 3], [0, 4], [0, 5],
    [1, 2], [1, 3], [1, 4], [1, 5],
    [2, 4], [4, 3], [3, 5], [5, 2],
  ];
  return { verts, edges };
}

function buildTorusKnotPoints(steps = 160, p = 3, q = 2) {
  const pts = [];
  for (let i = 0; i < steps; i += 1) {
    const u = (i / steps) * Math.PI * 2;
    const r = Math.cos(q * u) + 2.15;
    pts.push([
      (r * Math.cos(p * u)) * 0.34,
      (r * Math.sin(p * u)) * 0.34,
      -Math.sin(q * u) * 0.52,
    ]);
  }
  return pts;
}

function buildHypercube() {
  const verts4 = [];
  for (let i = 0; i < 16; i += 1) {
    verts4.push([
      i & 1 ? 1 : -1,
      i & 2 ? 1 : -1,
      i & 4 ? 1 : -1,
      i & 8 ? 1 : -1,
    ]);
  }
  const edges = [];
  for (let i = 0; i < 16; i += 1) {
    for (let j = i + 1; j < 16; j += 1) {
      const diff = i ^ j;
      if (diff && (diff & (diff - 1)) === 0) edges.push([i, j]);
    }
  }
  return { verts4, edges };
}

const ICOSA = buildIcosahedron(1.06);
const OCTA = buildOctahedron(0.58);
const KNOT = buildTorusKnotPoints(170, 3, 2);
const HYPER = buildHypercube();

const MODES = [
  { id: 'icosahedron', label: 'Geodesic', meta: '12V · 30E + INNER OCTA' },
  { id: 'knot', label: 'Torus Knot', meta: 'TREFOIL (3, 2) · 170 PTS' },
  { id: 'hypercube', label: 'Tesseract', meta: '4D → 3D · 16V · 32E' },
];

function rotate3(x, y, z, rx, ry) {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;
  const y1 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;
  return [x1, y1, z2];
}

export function HeroSculpture3D() {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState('icosahedron');
  const [dragging, setDragging] = useState(false);
  const stateRef = useRef({
    rx: 0.42,
    ry: -0.58,
    vx: 0,
    vy: 0.0055,
    isDown: false,
    lastX: 0,
    lastY: 0,
    t: 0,
  });
  const modeRef = useRef(mode);
  const readoutRef = useRef(null);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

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

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(240, Math.floor(rect.width));
      height = Math.max(240, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function project(x, y, z) {
      const scale = Math.min(width, height) * 0.92;
      const dist = 3.15;
      const k = scale / (dist + z);
      return {
        sx: width * 0.5 + x * k,
        sy: height * 0.5 + y * k,
        z,
      };
    }

    function palette() {
      const isDark = document.documentElement.dataset.theme === 'dark';
      return isDark
        ? {
            ink: '236, 230, 218',
            accent: '224, 90, 62',
            pine: '107, 165, 142',
            ring: 'rgba(236, 230, 218, 0.14)',
            bg: '#181613',
          }
        : {
            ink: '23, 22, 20',
            accent: '200, 64, 39',
            pine: '31, 69, 57',
            ring: 'rgba(23, 22, 20, 0.12)',
            bg: '#F0EAE0',
          };
    }

    function drawRing(radius, tiltX, tiltY, rotZ, stroke) {
      ctx.beginPath();
      const segs = 90;
      for (let i = 0; i <= segs; i += 1) {
        const a = (i / segs) * Math.PI * 2 + rotZ;
        const p3 = rotate3(Math.cos(a) * radius, Math.sin(a) * radius, 0, tiltX, tiltY);
        const pp = project(p3[0], p3[1], p3[2]);
        if (i === 0) ctx.moveTo(pp.sx, pp.sy);
        else ctx.lineTo(pp.sx, pp.sy);
      }
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    function render() {
      const st = stateRef.current;
      const p = palette();
      const activeMode = modeRef.current;

      if (!st.isDown && !prefersReduced) {
        st.ry += st.vy;
        st.rx += st.vx;
        // Ease momentum back toward calm ambient spin
        st.vx *= 0.94;
        st.vy += (0.0052 - st.vy) * 0.025;
        st.t += 0.014;
      }

      ctx.clearRect(0, 0, width, height);

      // Soft architectural radial depth plate
      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        12,
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.52
      );
      grad.addColorStop(0, `rgba(${p.accent}, 0.09)`);
      grad.addColorStop(0.6, `rgba(${p.ink}, 0.02)`);
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle crosshair drafting reticle
      ctx.strokeStyle = `rgba(${p.ink}, 0.06)`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width * 0.5, 16);
      ctx.lineTo(width * 0.5, height - 16);
      ctx.moveTo(16, height * 0.5);
      ctx.lineTo(width - 16, height * 0.5);
      ctx.stroke();

      // Tilted equatorial meridian rings
      drawRing(1.22, st.rx * 0.45 + 1.18, st.ry * 0.35, st.t * 0.2, p.ring);
      drawRing(1.34, st.rx * 0.3 - 0.8, st.ry * 0.5 + 0.5, -st.t * 0.14, `rgba(${p.accent}, 0.22)`);

      if (activeMode === 'icosahedron') {
        const outerProj = ICOSA.verts.map(([x, y, z]) => {
          const r = rotate3(x, y, z, st.rx, st.ry);
          return project(r[0], r[1], r[2]);
        });

        // Outer edges depth-shaded
        ctx.lineWidth = 1.25;
        for (const [i, j] of ICOSA.edges) {
          const a = outerProj[i];
          const b = outerProj[j];
          const avgZ = (a.z + b.z) * 0.5;
          const alpha = Math.max(0.14, Math.min(0.88, 0.58 - avgZ * 0.38));
          ctx.strokeStyle = `rgba(${p.ink}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        // Counter-rotating inner octahedron in Madras terracotta
        const innerProj = OCTA.verts.map(([x, y, z]) => {
          const r = rotate3(x, y, z, -st.rx * 1.15 + st.t * 0.35, -st.ry * 1.3);
          return project(r[0], r[1], r[2]);
        });
        ctx.lineWidth = 1.4;
        for (const [i, j] of OCTA.edges) {
          const a = innerProj[i];
          const b = innerProj[j];
          const avgZ = (a.z + b.z) * 0.5;
          const alpha = Math.max(0.28, Math.min(0.95, 0.72 - avgZ * 0.32));
          ctx.strokeStyle = `rgba(${p.accent}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }

        // Outer vertices + subtle coordinate labels on front-most nodes
        ctx.font = '500 9px "JetBrains Mono", monospace';
        outerProj.forEach((pt, idx) => {
          const alpha = Math.max(0.25, Math.min(1, 0.68 - pt.z * 0.42));
          const rad = Math.max(2, 3.6 - pt.z * 1.1);
          ctx.fillStyle = idx % 3 === 0 ? `rgba(${p.accent}, ${alpha})` : `rgba(${p.ink}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, rad, 0, Math.PI * 2);
          ctx.fill();
          if (idx % 4 === 0 && pt.z < -0.15) {
            ctx.fillStyle = `rgba(${p.ink}, ${(alpha * 0.75).toFixed(3)})`;
            ctx.fillText(`V${String(idx + 1).padStart(2, '0')}`, pt.sx + 7, pt.sy - 5);
          }
        });
      } else if (activeMode === 'knot') {
        const projPts = KNOT.map(([x, y, z]) => {
          const r = rotate3(x, y, z, st.rx, st.ry);
          return project(r[0], r[1], r[2]);
        });
        for (let i = 0; i < projPts.length; i += 1) {
          const a = projPts[i];
          const b = projPts[(i + 1) % projPts.length];
          const avgZ = (a.z + b.z) * 0.5;
          const alpha = Math.max(0.18, Math.min(0.95, 0.66 - avgZ * 0.4));
          const isPulse = Math.abs((i - Math.floor((st.t * 28) % projPts.length))) < 10;
          ctx.strokeStyle = isPulse
            ? `rgba(${p.accent}, 0.95)`
            : `rgba(${p.ink}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = isPulse ? 2.8 : 1.55;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
        // Moving phase bead
        const beadIdx = Math.floor((st.t * 28) % projPts.length);
        const bead = projPts[beadIdx];
        ctx.fillStyle = `rgba(${p.accent}, 1)`;
        ctx.beginPath();
        ctx.arc(bead.sx, bead.sy, 5.2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // 4D Tesseract rotated in XW & YZ planes
        const a4 = st.t * 0.55;
        const b4 = st.t * 0.35;
        const cosA = Math.cos(a4);
        const sinA = Math.sin(a4);
        const cosB = Math.cos(b4);
        const sinB = Math.sin(b4);

        const proj4 = HYPER.verts4.map(([x, y, z, w]) => {
          const x1 = x * cosA - w * sinA;
          const w1 = x * sinA + w * cosA;
          const y1 = y * cosB - z * sinB;
          const z1 = y * sinB + z * cosB;
          const dist4 = 2.9;
          const k4 = 1.65 / (dist4 - w1);
          const r = rotate3(x1 * k4, y1 * k4, z1 * k4, st.rx, st.ry);
          return { ...project(r[0], r[1], r[2]), w: w1 };
        });

        for (const [i, j] of HYPER.edges) {
          const a = proj4[i];
          const b = proj4[j];
          const avgW = (a.w + b.w) * 0.5;
          const isInner = avgW < 0;
          ctx.strokeStyle = isInner
            ? `rgba(${p.accent}, ${Math.max(0.26, 0.72 + avgW * 0.25).toFixed(3)})`
            : `rgba(${p.ink}, ${Math.max(0.2, 0.72 - avgW * 0.22).toFixed(3)})`;
          ctx.lineWidth = isInner ? 1.5 : 1.15;
          ctx.beginPath();
          ctx.moveTo(a.sx, a.sy);
          ctx.lineTo(b.sx, b.sy);
          ctx.stroke();
        }
        proj4.forEach((pt) => {
          ctx.fillStyle = pt.w < 0 ? `rgba(${p.accent}, 0.92)` : `rgba(${p.ink}, 0.75)`;
          ctx.beginPath();
          ctx.arc(pt.sx, pt.sy, pt.w < 0 ? 3.2 : 2.3, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      if (st.pulse > 0.01) {
        const pr = (1 - st.pulse) * Math.min(width, height) * 0.48 + 18;
        ctx.beginPath();
        ctx.arc(width * 0.5, height * 0.5, pr, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${p.accent}, ${(st.pulse * 0.72).toFixed(3)})`;
        ctx.lineWidth = 2.2 * st.pulse;
        ctx.stroke();
        st.pulse *= 0.92;
      }

      if (readoutRef.current) {
        const degX = Math.round(((st.rx * 180) / Math.PI) % 360);
        const degY = Math.round(((st.ry * 180) / Math.PI) % 360);
        readoutRef.current.textContent = `RX ${degX}° · RY ${degY}°`;
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    resize();
    render();
    window.addEventListener('resize', resize);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  function onPointerDown(e) {
    const st = stateRef.current;
    st.isDown = true;
    st.moved = false;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    setDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  }

  function onPointerMove(e) {
    const st = stateRef.current;
    if (!st.isDown) return;
    const dx = e.clientX - st.lastX;
    const dy = e.clientY - st.lastY;
    if (Math.hypot(dx, dy) > 2) st.moved = true;
    st.lastX = e.clientX;
    st.lastY = e.clientY;
    st.vy = dx * 0.008;
    st.vx = dy * 0.008;
    st.ry += st.vy;
    st.rx += st.vx;
  }

  function onPointerUp(e) {
    const st = stateRef.current;
    if (!st.moved) {
      st.pulse = 1;
      st.vy += 0.045;
    }
    st.isDown = false;
    setDragging(false);
    e.currentTarget.releasePointerCapture?.(e.pointerId);
  }

  const activeMeta = MODES.find((m) => m.id === mode) || MODES[0];

  return (
    <div className="plate-frame sculpture-frame">
      <CropMarks />
      <div
        className={`sculpture-stage ${dragging ? 'dragging' : ''}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        role="img"
        aria-label={`Interactive 3D ${activeMeta.label} geometry — drag to rotate or click to pulse`}
      >
        <div className="sculpture-hud mono">
          <span className="sculpture-hint">
            <Rotate3d size={12} /> Drag · Click to Pulse
          </span>
          <span ref={readoutRef}>RX 24° · RY -33°</span>
        </div>
        <canvas ref={canvasRef} />
      </div>

      <div className="sculpture-controls">
        <div className="shape-tabs" role="tablist" aria-label="3D geometry mode">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={mode === m.id}
              className={`shape-tab ${mode === m.id ? 'active' : ''}`}
              onClick={() => setMode(m.id)}
            >
              {m.label}
            </button>
          ))}
        </div>
        <span className="mono sculpture-meta">{activeMeta.meta}</span>
      </div>
    </div>
  );
}
