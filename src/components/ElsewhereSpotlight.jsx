import React from 'react';
import { ArrowUpRight, Compass, FileText, Github, Globe, Layers } from 'lucide-react';
import { ELSEWHERE_DETAILS } from '../data/defaults';
import { CropMarks } from './SealStamp';

export function ElsewhereSpotlight({ project, onOpenDrawer }) {
  return (
    <article
      className="spotlight-card reveal"
      id="elsewhere"
      aria-labelledby="elsewhere-title"
    >
      <CropMarks />

      <div className="spotlight-header">
        <div>
          <div className="spotlight-kicker-row">
            <span className="mono" style={{ color: 'var(--pine)' }}>
              Solo Build · Live Editorial Web App
            </span>
            <span className="tech-badge" aria-label="Technology: Vanilla HTML, CSS & JavaScript">
              <Compass size={12} aria-hidden="true" />
              {ELSEWHERE_DETAILS.technology}
            </span>
          </div>

          <h3 className="spotlight-title" id="elsewhere-title">
            Elsewhere <span className="serif-italic">— {ELSEWHERE_DETAILS.subtitle}</span>
          </h3>

          <p className="spotlight-desc">
            A calm, zero-dependency travel planner crafted for people who like breathing room
            between stops. Explore eight curated destination guides, sketch a day-by-day itinerary,
            pack light with a progress checklist, estimate multi-currency budgets, keep personal
            field notes, switch between Paper and Evening reading modes, and export the full trip
            as JSON.
          </p>
        </div>

        <div className="spotlight-meta-box">
          <div className="spotlight-meta-row">
            <span className="mono">Destinations</span>
            <span>8 Curated Guides</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Modules</span>
            <span>6 Interactive Tools</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Persistence</span>
            <span>localStorage (7 Keys)</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Hosting</span>
            <span>GitHub Pages · Actions</span>
          </div>
        </div>
      </div>

      {/* Planning Modules */}
      <div className="spotlight-block">
        <div className="mono spotlight-label">Core Modules &amp; Craft</div>
        <div className="feature-grid">
          {ELSEWHERE_DETAILS.modules.map((mod, idx) => (
            <div className="feature-item" key={mod.title}>
              <span className="mono feature-num">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <div className="feature-title">{mod.title}</div>
                <div className="feature-detail">{mod.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Notes */}
      <div className="spotlight-notes-grid">
        <div>
          <div className="mono spotlight-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Layers size={13} aria-hidden="true" /> Zero-Dependency Architecture
          </div>
          <p className="spotlight-note-body">
            Built with semantic HTML, CSS custom properties, and modular vanilla JavaScript
            (<code>app.js</code> for discovery &amp; guide modal, <code>features.js</code> for the
            workbench, journal, dark mode, and JSON export). Includes keyboard search (<code>/</code>),
            print-ready trip summary styles, high-contrast support, and reduced-motion preferences.
          </p>
        </div>
        <div>
          <div className="mono spotlight-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <Globe size={13} aria-hidden="true" /> Automated Deployment
          </div>
          <p className="spotlight-note-body">
            Shipped in 9 individual feature commits and published automatically to GitHub Pages via
            GitHub Actions (<code>.github/workflows/pages.yml</code>), serving both light{' '}
            <strong>Paper</strong> and dark <strong>Evening</strong> themes with zero backend or
            build step required.
          </p>
        </div>
      </div>

      {/* Curated Destination Chips */}
      <div className="spotlight-block">
        <div className="mono spotlight-label">Curated Destinations (01–08)</div>
        <div className="focus-wrap" style={{ marginTop: 10 }}>
          {ELSEWHERE_DETAILS.destinations.map((place) => (
            <span className="focus-chip" key={place}>
              {place}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="spotlight-footer">
        <div className="spotlight-actions">
          <a
            href={ELSEWHERE_DETAILS.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
            id="elsewhere-live-btn"
          >
            Open Live Site <ArrowUpRight size={14} />
          </a>

          <a
            href={ELSEWHERE_DETAILS.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline btn-sm"
            id="elsewhere-repo-btn"
          >
            <Github size={14} /> Source Code
          </a>

          {project && (
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => onOpenDrawer(project)}
            >
              <FileText size={14} /> Open Case Sheet
            </button>
          )}
        </div>

        <span className="mono spotlight-url-note">
          rianfrankklin.github.io/elsewhere-travel-planner
        </span>
      </div>
    </article>
  );
}
