import React, { useState } from 'react';

const SKILL_GROUPS = [
  {
    id: 'languages',
    num: '01',
    title: 'Languages',
    summary: 'Languages used across coursework, problem solving, and shipped builds',
    items: ['C', 'C++', 'Java 21', 'JavaScript', 'Python', 'HTML & CSS'],
  },
  {
    id: 'backend',
    num: '02',
    title: 'Web & Backend',
    summary: 'Server-rendered apps, REST APIs, and modern interactive frontends',
    items: ['Spring Boot', 'Spring MVC', 'React', 'Node.js & Express', 'Thymeleaf', 'Vite'],
  },
  {
    id: 'data',
    num: '03',
    title: 'Data & CS Core',
    summary: 'Fundamentals practiced across MIT Chromepet labs and projects',
    items: ['Data Structures', 'Algorithms', 'MySQL', 'Spring Data JPA', 'Firestore', 'OOP & RBAC'],
  },
  {
    id: 'tools',
    num: '04',
    title: 'Tools & Craft',
    summary: 'Version control, browser persistence, visual programming, and deployment',
    items: ['Git & GitHub', 'Maven', 'Scratch (CS50x)', 'BCrypt Auth', 'Cloud Run', 'GitHub Actions', 'GitHub Pages', 'localStorage'],
  },
];

export function SkillsOrbit() {
  const [activeId, setActiveId] = useState('languages');
  const active = SKILL_GROUPS.find((g) => g.id === activeId) || SKILL_GROUPS[0];

  return (
    <section className="section section-band" id="skills">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <div className="mono section-index">04 / Technical Orbit</div>
            <h2 className="section-title">
              Skills &amp; <span className="serif-italic">Toolkit.</span>
            </h2>
            <p className="section-sub">
              No arbitrary percentage bars — just the real languages, frameworks, and CS foundations
              I actively build and learn with.
            </p>
          </div>
        </div>

        <div className="skills-orbit-grid reveal">
          <div className="skills-tabs" role="tablist" aria-label="Skill categories">
            {SKILL_GROUPS.map((g) => (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={activeId === g.id}
                className={`skills-tab ${activeId === g.id ? 'active' : ''}`}
                onClick={() => setActiveId(g.id)}
              >
                <span className="mono skills-tab-num">{g.num}</span>
                <div className="skills-tab-meta">
                  <strong>{g.title}</strong>
                  <span className="mono">{g.items.length} skills</span>
                </div>
              </button>
            ))}
          </div>

          <div className="orbit-stage" aria-live="polite">
            <div className="orbit-ring orbit-ring-outer" aria-hidden="true" />
            <div className="orbit-ring orbit-ring-inner" aria-hidden="true" />

            <div className="orbit-core">
              <span className="mono" style={{ color: 'var(--accent)', fontSize: '0.6rem' }}>
                {active.num}
              </span>
              <strong>{active.title}</strong>
            </div>

            {active.items.map((label, idx) => {
              const angle = (idx / active.items.length) * Math.PI * 2 - Math.PI / 2;
              const rx = idx % 2 === 0 ? 41 : 31;
              const ry = idx % 2 === 0 ? 39 : 30;
              const left = `${50 + Math.cos(angle) * rx}%`;
              const top = `${50 + Math.sin(angle) * ry}%`;
              return (
                <span
                  key={`${active.id}-${label}`}
                  className={`orbit-pill ${idx % 2 === 0 ? 'outer' : 'inner'}`}
                  style={{ left, top }}
                >
                  {label}
                </span>
              );
            })}

            <div className="orbit-caption mono">{active.summary}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
