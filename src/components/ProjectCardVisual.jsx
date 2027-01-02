import React from 'react';

export function ProjectCardVisual({ projectId, indexLabel }) {
  if (projectId === 'studyforge') {
    const bars = [32, 56, 44, 72, 60, 88, 76];
    return (
      <div className="pv-box pv-emerald" aria-hidden="true">
        <div className="pv-top mono">
          <span>{indexLabel} · HABIT ENGINE</span>
          <span className="pv-pill emerald">localStorage ✓</span>
        </div>
        <div className="pv-studyforge">
          <div className="pv-ring">
            <div className="pv-ring-inner mono">GOAL</div>
          </div>
          <div className="pv-bars">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`pv-bar ${i === 6 ? 'today' : ''}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'fish-collector') {
    return (
      <div className="pv-box pv-amber" aria-hidden="true">
        <div className="pv-top mono">
          <span>{indexLabel} · STATE MACHINE</span>
          <span className="pv-pill amber">Scratch · CS50x</span>
        </div>
        <div className="pv-flow">
          <span className="pv-node">START</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node active">PLAY</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node">10 FISH</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node end">WIN / R</span>
        </div>
        <div className="pv-sub mono">
          <span>BOUNDARY CHECK</span>
          <span>ENEMY CHASE AI</span>
        </div>
      </div>
    );
  }

  if (projectId === 'judgeit') {
    return (
      <div className="pv-box pv-accent" aria-hidden="true">
        <div className="pv-top mono">
          <span>{indexLabel} · AUTH PIPELINE</span>
          <span className="pv-pill accent">PR #1 ✓</span>
        </div>
        <div className="pv-flow">
          <span className="pv-node">USER</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node">MVC</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node active">BCRYPT</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node end">MYSQL</span>
        </div>
        <div className="pv-sub mono">
          <span>STUDENT · TEACHER · ADMIN</span>
          <span>SPRING BOOT</span>
        </div>
      </div>
    );
  }

  if (projectId === 'elsewhere') {
    return (
      <div className="pv-box pv-moss" aria-hidden="true">
        <div className="pv-top mono">
          <span>{indexLabel} · SLOW ROUTE</span>
          <span className="pv-pill moss">GitHub Pages ✓</span>
        </div>
        <div className="pv-flow">
          <span className="pv-node">08 GUIDES</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node">PLAN</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node active">BUDGET</span>
          <span className="pv-arrow">→</span>
          <span className="pv-node end">JSON</span>
        </div>
        <div className="pv-sub mono">
          <span>PACKING · JOURNAL · DARK MODE</span>
          <span>VANILLA JS</span>
        </div>
      </div>
    );
  }

  return (
    <div className="pv-box pv-accent" aria-hidden="true">
      <div className="pv-top mono">
        <span>{indexLabel} · CASE SHEET</span>
        <span className="pv-pill accent">LIVE</span>
      </div>
      <div className="pv-flow">
        <span className="pv-node">SPEC</span>
        <span className="pv-arrow">→</span>
        <span className="pv-node active">BUILD</span>
        <span className="pv-arrow">→</span>
        <span className="pv-node end">SHIP</span>
      </div>
    </div>
  );
}
