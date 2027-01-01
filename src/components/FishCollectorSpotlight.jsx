import React from 'react';
import { ArrowUpRight, FileText, Gamepad2, Monitor } from 'lucide-react';
import { CropMarks } from './SealStamp';
import { FISH_COLLECTOR_DETAILS } from '../data/defaults';

export function FishCollectorSpotlight({ project, onOpenDrawer, onToast }) {
  const details = FISH_COLLECTOR_DETAILS;
  const hasRealUrl = Boolean(details.scratchProjectUrl && details.scratchProjectUrl.trim());

  function handlePlaceholderClick(e) {
    if (!hasRealUrl) {
      e.preventDefault();
      onToast(
        'Placeholder link — replace scratchProjectUrl in src/data/defaults.js with your Scratch URL.'
      );
    }
  }

  return (
    <article
      className="spotlight-card reveal"
      id="fish-collector"
      aria-labelledby="fish-collector-title"
    >
      <CropMarks />

      <div className="spotlight-header">
        <div>
          <div className="spotlight-kicker-row">
            <span className="mono" style={{ color: 'var(--accent)' }}>
              {details.course} · {details.status}
            </span>
            <span className="tech-badge" aria-label="Technology: Scratch">
              <Gamepad2 size={12} aria-hidden="true" />
              {details.technology}
            </span>
          </div>

          <h3 className="spotlight-title" id="fish-collector-title">
            Fish Collector <span className="serif-italic">— {details.subtitle}</span>
          </h3>

          <p className="spotlight-desc">
            A 2D underwater-themed arcade game developed using Scratch as the Week 0 Problem Set for
            Harvard&apos;s CS50x 2026 course. Control a cat character swimming underwater, collect 10
            fish to win, and evade an enemy crab that continuously chases the player across the
            stage.
          </p>
        </div>

        <div className="spotlight-meta-box">
          <div className="spotlight-meta-row">
            <span className="mono">Project Type</span>
            <span>{details.projectType}</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Technology</span>
            <span>{details.technology} (Visual)</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Course</span>
            <span>{details.course}</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Category</span>
            <span>{details.categoryLabel}</span>
          </div>
        </div>
      </div>

      {/* Screenshot / Scratch Preview Placeholders (zero invented images) */}
      <div className="spotlight-block">
        <div className="spotlight-block-head">
          <span className="mono" style={{ color: 'var(--ink-muted)' }}>
            Game Screens &amp; Preview Placeholders
          </span>
          <span className="mono" style={{ color: 'var(--ink-muted)', fontSize: '0.64rem' }}>
            Replace with real Scratch captures when ready
          </span>
        </div>

        <div className="screen-placeholder-grid">
          {details.gameScreens.map((screen) => (
            <div className="screen-placeholder" key={screen.index}>
              <div className="screen-placeholder-top mono">
                <span>SCREEN {screen.index}</span>
                <Monitor size={12} aria-hidden="true" />
              </div>
              <div className="screen-placeholder-frame" aria-hidden="true">
                <div className="screen-wire-bar" />
                <div className="screen-wire-label mono">
                  Screenshot Pending
                </div>
                <div className="screen-wire-bar short" />
              </div>
              <div className="screen-placeholder-name">{screen.name}</div>
              <p className="screen-placeholder-caption">{screen.caption}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Key Features */}
      <div className="spotlight-block">
        <div className="mono spotlight-label">Key Features</div>
        <div className="feature-grid">
          {details.keyFeatures.map((feat, idx) => (
            <div className="feature-item" key={feat.title}>
              <span className="mono feature-num">{String(idx + 1).padStart(2, '0')}</span>
              <div>
                <div className="feature-title">{feat.title}</div>
                <div className="feature-detail">{feat.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Development Highlights & Outcome */}
      <div className="spotlight-notes-grid">
        <div>
          <div className="mono spotlight-label">Development Highlights</div>
          <p className="spotlight-note-body">{details.developmentHighlights}</p>
        </div>
        <div>
          <div className="mono spotlight-label">Project Outcome</div>
          <p className="spotlight-note-body">{details.outcome}</p>
        </div>
      </div>

      {/* Skills Demonstrated */}
      <div className="spotlight-block">
        <div className="mono spotlight-label">Skills Demonstrated</div>
        <div className="focus-wrap" style={{ marginTop: 10 }}>
          {details.skillsDemonstrated.map((skill) => (
            <span className="focus-chip" key={skill}>
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="spotlight-footer">
        <div className="spotlight-actions">
          <a
            href={hasRealUrl ? details.scratchProjectUrl : '#fish-collector-project-link'}
            target={hasRealUrl ? '_blank' : undefined}
            rel={hasRealUrl ? 'noopener noreferrer' : undefined}
            className="btn btn-primary btn-sm"
            id="fish-collector-view-btn"
            data-placeholder-link={!hasRealUrl ? 'true' : undefined}
            onClick={handlePlaceholderClick}
          >
            View Project <ArrowUpRight size={14} />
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

        {!hasRealUrl && (
          <span className="mono spotlight-url-note">
            Placeholder link · Add Scratch URL in defaults.js
          </span>
        )}
      </div>
    </article>
  );
}
