import React, { useEffect, useRef } from 'react';
import { CropMarks } from './SealStamp';

export function WavePlate3D() {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ fx: 0, fy: 0 });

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
    let t = 0;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(240, Math.floor(rect.width));
      height = Math.max(220, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function render() {
      const isDark = document.documentElement.dataset.theme === 'dark';
      const ink = isDark ? '236, 230, 218' : '23, 22, 20';
      const accent = isDark ? '224, 90, 62' : '200, 64, 39';
      const pine = isDark ? '107, 165, 142' : '31, 69, 57';

      ctx.clearRect(0, 0, width, height);

      const ribbons = 15;
      const samples = 64;
      const freqBoost = 1 + pointerRef.current.fx * 0.45;
      const tiltBoost = pointerRef.current.fy * 0.32;

      for (let r = 0; r < ribbons; r += 1) {
        const depth = r / (ribbons - 1);
        const z = (depth - 0.5) * 1.45;
        ctx.beginPath();
        for (let i = 0; i <= samples; i += 1) {
          const u = i / samples;
          const x = (u - 0.5) * 2.1;
          const amp = 0.28 + Math.sin(u * Math.PI) * 0.24;
          const y =
            Math.sin(x * 3.1 * freqBoost + t + z * 2.1) * amp +
            Math.cos(x * 1.7 - t * 0.7 + z * 3.2) * 0.14 +
            (depth - 0.5) * (0.28 + tiltBoost);

          const persp = 2.6 / (2.9 + z * 0.85);
          const sx = width * 0.5 + x * width * 0.43 * persp;
          const sy = height * 0.52 + y * height * 0.54 * persp;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }

        const isCenter = r === 7;
        const isOuterAccent = r === 3 || r === 11;
        const alpha = 0.16 + (1 - Math.abs(depth - 0.5) * 1.8) * 0.48;
        ctx.strokeStyle = isCenter
          ? `rgba(${accent}, 0.92)`
          : isOuterAccent
            ? `rgba(${pine}, 0.62)`
            : `rgba(${ink}, ${Math.max(0.12, alpha).toFixed(3)})`;
        ctx.lineWidth = isCenter ? 2 : 1.05;
        ctx.stroke();
      }

      if (!prefersReduced) {
        t += 0.018;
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

  function onMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current.fx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerRef.current.fy = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  }

  function onLeave() {
    pointerRef.current.fx = 0;
    pointerRef.current.fy = 0;
  }

  return (
    <div className="plate-frame wave-frame">
      <CropMarks />
      <div
        className="wave-stage"
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        role="img"
        aria-label="Interactive 3D harmonic wave ribbon sculpture"
      >
        <div className="sculpture-hud mono">
          <span>Harmonic Surface</span>
          <span>Move Cursor</span>
        </div>
        <canvas ref={canvasRef} />
      </div>
      <div className="plate-caption mono">
        <span>Study II — Procedural Wave Field</span>
        <span>MIT · Chromepet</span>
      </div>
    </div>
  );
}
