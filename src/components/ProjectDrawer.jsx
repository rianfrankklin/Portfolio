import React, { useEffect } from 'react';
import { ArrowUpRight, Compass, Gamepad2, Github, Pencil, X } from 'lucide-react';
import { ELSEWHERE_DETAILS, FISH_COLLECTOR_DETAILS } from '../data/defaults';

export function ProjectDrawer({ project, isOwner, onClose, onEdit, onToast }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

  const isFishCollector = project.id === 'fish-collector';
  const isElsewhere = project.id === 'elsewhere';
  const details = isFishCollector ? FISH_COLLECTOR_DETAILS : null;
  const elsewhereDetails = isElsewhere ? ELSEWHERE_DETAILS : null;
  const hasScratchUrl = Boolean(details?.scratchProjectUrl && details.scratchProjectUrl.trim());

  function handleViewProjectClick(e) {
    if (!hasScratchUrl) {
      e.preventDefault();
      onToast?.(
        'Placeholder link — replace scratchProjectUrl in src/data/defaults.js with your Scratch URL.'
      );
    }
  }

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <span className="mono" style={{ color: 'var(--ink-muted)' }}>
            CASE SHEET · {project.category} · {project.year}
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close project sheet"
          >
            <X size={16} />
          </button>
        </div>

        <div className="drawer-body">
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            {!project.isPublished && <span className="row-draft">Draft</span>}
            {project.featured && (
              <span className="mono" style={{ color: 'var(--accent)' }}>
                Featured
              </span>
            )}
            {details && (
              <span className="tech-badge">
                <Gamepad2 size={12} aria-hidden="true" />
                {details.technology}
              </span>
            )}
            {elsewhereDetails && (
              <span className="tech-badge">
                <Compass size={12} aria-hidden="true" />
                {elsewhereDetails.technology}
              </span>
            )}
          </div>

          <h2
            id="drawer-project-title"
            style={{
              margin: '0 0 14px',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(1.8rem, 3.2vw, 2.4rem)',
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              fontWeight: 500,
            }}
          >
            {project.title}
            {details ? (
              <span className="serif-italic" style={{ color: 'var(--ink-soft)', fontSize: '0.88em' }}>
                {' '}— {details.subtitle}
              </span>
            ) : null}
            {elsewhereDetails ? (
              <span className="serif-italic" style={{ color: 'var(--ink-soft)', fontSize: '0.88em' }}>
                {' '}— {elsewhereDetails.subtitle}
              </span>
            ) : null}
          </h2>

          <p
            style={{
              margin: '0 0 28px',
              color: 'var(--ink-soft)',
              fontSize: '1.05rem',
              lineHeight: 1.65,
            }}
          >
            {project.summary}
          </p>

          <div className="dossier-list">
            <div className="dossier-row">
              <span className="mono dossier-key">Category</span>
              <span className="dossier-val">{details ? details.categoryLabel : project.category}</span>
            </div>
            <div className="dossier-row">
              <span className="mono dossier-key">Year</span>
              <span className="dossier-val">{project.year}</span>
            </div>
            {details && (
              <div className="dossier-row">
                <span className="mono dossier-key">Course</span>
                <span className="dossier-val">{details.course}</span>
              </div>
            )}
            {project.role && (
              <div className="dossier-row">
                <span className="mono dossier-key">Role</span>
                <span className="dossier-val">{project.role}</span>
              </div>
            )}
            {Array.isArray(project.stack) && project.stack.length > 0 && (
              <div className="dossier-row">
                <span className="mono dossier-key">Stack</span>
                <div className="tag-row">
                  {project.stack.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {details && (
            <>
              <div style={{ marginBottom: 24 }}>
                <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Key Features
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    color: 'var(--ink-soft)',
                    lineHeight: 1.65,
                    display: 'grid',
                    gap: 6,
                    fontSize: '0.94rem',
                  }}
                >
                  {details.keyFeatures.map((feat) => (
                    <li key={feat.title}>
                      <strong style={{ color: 'var(--ink)' }}>{feat.title}:</strong> {feat.detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginBottom: 24 }}>
                <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Game Screens (Live Captures)
                </div>
                <div className="drawer-screen-grid">
                  {details.gameScreens.map((s) => (
                    <figure className="drawer-screen-card" key={s.index}>
                      {s.image && (
                        <img
                          src={s.image}
                          alt={s.alt || s.name}
                          className="drawer-screen-img"
                          loading="lazy"
                        />
                      )}
                      <figcaption>
                        <strong>{s.index} · {s.name}</strong>
                        <span>{s.caption}</span>
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Skills Demonstrated
                </div>
                <div className="tag-row">
                  {details.skillsDemonstrated.map((skill) => (
                    <span className="tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {elsewhereDetails && (
            <>
              <div style={{ marginBottom: 24 }}>
                <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Interactive Planning Modules
                </div>
                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    color: 'var(--ink-soft)',
                    lineHeight: 1.65,
                    display: 'grid',
                    gap: 6,
                    fontSize: '0.94rem',
                  }}
                >
                  {elsewhereDetails.modules.map((mod) => (
                    <li key={mod.title}>
                      <strong style={{ color: 'var(--ink)' }}>{mod.title}:</strong> {mod.detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div style={{ marginBottom: 24 }}>
                <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Curated Destinations (8 Guides)
                </div>
                <div className="tag-row">
                  {elsewhereDetails.destinations.map((place) => (
                    <span className="tag" key={place}>
                      {place}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: 24 }}>
                <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
                  Client Persistence (localStorage Keys)
                </div>
                <div className="tag-row">
                  {elsewhereDetails.storageKeys.map((keyName) => (
                    <span className="tag mono" key={keyName}>
                      {keyName}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {project.description && (
            <div style={{ marginBottom: 28 }}>
              <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 10 }}>
                Engineering Notes
              </div>
              <p
                style={{
                  margin: 0,
                  whiteSpace: 'pre-wrap',
                  color: 'var(--ink-soft)',
                  lineHeight: 1.75,
                }}
              >
                {project.description}
              </p>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {details && (
              <a
                href={hasScratchUrl ? details.scratchProjectUrl : '#fish-collector-project-link'}
                target={hasScratchUrl ? '_blank' : undefined}
                rel={hasScratchUrl ? 'noopener noreferrer' : undefined}
                className="btn btn-primary"
                onClick={handleViewProjectClick}
              >
                View Project <ArrowUpRight size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Live Demo <ArrowUpRight size={16} />
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Github size={16} /> Source Code
              </a>
            )}
          </div>
        </div>

        <div className="drawer-footer">
          <span className="mono" style={{ color: 'var(--ink-muted)' }}>
            Rian Frankklin F · Index Archive
          </span>
          {isOwner && (
            <button type="button" className="btn btn-outline btn-sm" onClick={() => onEdit(project)}>
              <Pencil size={14} /> Edit in Studio
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
