import React, { useEffect } from 'react';
import { ArrowUpRight, Github, Pencil, X } from 'lucide-react';

export function ProjectDrawer({ project, isOwner, onClose, onEdit }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!project) return null;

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
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            {!project.isPublished && <span className="row-draft">Draft</span>}
            {project.featured && (
              <span className="mono" style={{ color: 'var(--accent)' }}>
                Featured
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
              <span className="dossier-val">{project.category}</span>
            </div>
            <div className="dossier-row">
              <span className="mono dossier-key">Year</span>
              <span className="dossier-val">{project.year}</span>
            </div>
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
