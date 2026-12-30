import React, { useEffect } from 'react';
import { Printer, X } from 'lucide-react';

export function ResumeDrawer({ open, profile, projects, courses, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const publishedProjects = projects.filter((p) => p.isPublished !== false);
  const publishedCourses = courses.filter((c) => c.isPublished !== false);
  const githubHandle =
    (profile.githubUrl || '').replace(/\/+$/, '').split('/').pop() || 'rianfrankklin';

  return (
    <div
      className="drawer-backdrop resume-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-sheet-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel wide resume-panel">
        <div className="drawer-header no-print">
          <span className="mono" style={{ color: 'var(--ink-muted)' }}>
            CURRICULUM VITAE · PRINT-READY SHEET
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => window.print()}
              id="resume-print-btn"
            >
              <Printer size={14} /> Print / Save PDF
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={onClose}
              aria-label="Close resume view"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          <article className="resume-sheet" id="printable-resume">
            <header className="resume-head">
              <div>
                <h2 id="resume-sheet-title" className="resume-name">
                  {profile.fullName}
                </h2>
                <div className="resume-program">{profile.program}</div>
                <div className="resume-sub">{profile.institution} · {profile.location}</div>
              </div>
              <div className="resume-contact">
                <div>{profile.email}</div>
                {profile.showPhone && profile.displayPhone && <div>{profile.displayPhone}</div>}
                <div>github.com/{githubHandle}</div>
                <div>linkedin.com/in/rian-frankklin-56a437379</div>
              </div>
            </header>

            <section className="resume-sec">
              <h3 className="resume-sec-title">Profile</h3>
              <p className="resume-text">{profile.bio}</p>
            </section>

            <section className="resume-sec">
              <h3 className="resume-sec-title">Education</h3>
              <div className="resume-row">
                <div>
                  <strong>{profile.institution}</strong>
                  <div className="resume-muted">{profile.program}</div>
                </div>
                <div className="resume-muted">{profile.location}</div>
              </div>
            </section>

            <section className="resume-sec">
              <h3 className="resume-sec-title">Projects</h3>
              {publishedProjects.map((p) => (
                <div className="resume-entry" key={p.id}>
                  <div className="resume-row">
                    <strong>
                      {p.title}
                      {p.role ? ` — ${p.role}` : ''}
                    </strong>
                    <span className="resume-muted">{p.year}</span>
                  </div>
                  <p className="resume-text">{p.summary}</p>
                  {Array.isArray(p.stack) && p.stack.length > 0 && (
                    <div className="resume-stack">Stack: {p.stack.join(', ')}</div>
                  )}
                  {p.repoUrl && <div className="resume-link">{p.repoUrl}</div>}
                </div>
              ))}
            </section>

            <section className="resume-sec">
              <h3 className="resume-sec-title">Coding Practice Repositories</h3>
              <p className="resume-text">
                <strong>DSA (C / C++):</strong> 22 implementation files covering arrays, recursion,
                linked lists, stack, queue, binary/BST/AVL trees, sorting, graph traversals,
                connected components, and cycle detection — github.com/{githubHandle}/DSA
              </p>
              <p className="resume-text" style={{ marginTop: 6 }}>
                <strong>LeetCode (Python / C):</strong> #1 Two Sum (Python), #2 Add Two Numbers (C)
                — github.com/{githubHandle}/Leetcode
              </p>
            </section>

            {publishedCourses.length > 0 && (
              <section className="resume-sec">
                <h3 className="resume-sec-title">Courses &amp; Certifications</h3>
                {publishedCourses.map((c) => (
                  <div className="resume-row" key={c.id} style={{ marginBottom: 6 }}>
                    <div>
                      <strong>{c.title}</strong> — <span className="resume-muted">{c.issuer}</span>
                    </div>
                    <span className="resume-muted">{c.year}</span>
                  </div>
                ))}
              </section>
            )}

            <section className="resume-sec">
              <h3 className="resume-sec-title">Areas of Focus</h3>
              <p className="resume-text">{(profile.focusAreas || []).join(' · ')}</p>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
