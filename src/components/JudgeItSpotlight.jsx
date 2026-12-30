import React from 'react';
import { ArrowUpRight, FileText, GitPullRequest, ShieldCheck, Users } from 'lucide-react';
import { CropMarks } from './SealStamp';

const ROLES = [
  {
    index: '01',
    title: 'Students',
    detail:
      'Register and log in securely, view assigned and completed tasks, submit code, and review results, submission history, and leaderboards.',
  },
  {
    index: '02',
    title: 'Teachers',
    detail:
      'Authenticate with administrator-issued credentials to create, edit, delete, and assign programming problems, and review submissions.',
  },
  {
    index: '03',
    title: 'Administrators',
    detail:
      'Register teacher accounts and manage credentials cleanly across the classroom assessment platform.',
  },
];

const STACK_ITEMS = [
  'Java 21',
  'Spring Boot',
  'Spring MVC',
  'Spring Data JPA',
  'Thymeleaf',
  'HTML',
  'MySQL',
  'Jakarta Validation',
  'BCrypt',
  'Maven',
];

export function JudgeItSpotlight({ project, onOpenDrawer }) {
  return (
    <article
      className="spotlight-card reveal"
      id="judgeit"
      aria-labelledby="judgeit-title"
    >
      <CropMarks />

      <div className="spotlight-header">
        <div>
          <div className="spotlight-kicker-row">
            <span className="mono" style={{ color: 'var(--accent)' }}>
              5-Member Team Project · Collaborative Build
            </span>
            <span className="tech-badge" aria-label="Technology: Java 21 & Spring Boot">
              <Users size={12} aria-hidden="true" />
              Java 21 · Spring Boot
            </span>
          </div>

          <h3 className="spotlight-title" id="judgeit-title">
            JudgeIt <span className="serif-italic">— Coding Assessment &amp; Grading Platform</span>
          </h3>

          <p className="spotlight-desc">
            A role-based classroom coding assessment and explainable grading system built
            collaboratively by a 5-member team. Teachers author and assign programming problems;
            students submit solutions and track progress, results, and submission history.
          </p>
        </div>

        <div className="spotlight-meta-box">
          <div className="spotlight-meta-row">
            <span className="mono">Collaboration</span>
            <span>5-Member Team</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">My Module</span>
            <span>User Management</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Verified PR</span>
            <span>PR #1 · rian-user-management</span>
          </div>
          <div className="spotlight-meta-row">
            <span className="mono">Repository</span>
            <span>sabareeshwaran1302/JudgeIt</span>
          </div>
        </div>
      </div>

      {/* Platform Role Breakdown */}
      <div className="spotlight-block">
        <div className="mono spotlight-label">Platform Roles &amp; Capabilities</div>
        <div className="feature-grid">
          {ROLES.map((role) => (
            <div className="feature-item" key={role.index}>
              <span className="mono feature-num">{role.index}</span>
              <div>
                <div className="feature-title">{role.title}</div>
                <div className="feature-detail">{role.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Verified Contribution & Architecture */}
      <div className="spotlight-notes-grid">
        <div>
          <div className="mono spotlight-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <GitPullRequest size={13} aria-hidden="true" /> Verified Contribution
          </div>
          <p className="spotlight-note-body">
            Authored and merged the <strong>User Management</strong> module via{' '}
            <strong>PR #1</strong> (branch <code>rian-user-management</code> — &ldquo;Complete user
            management&rdquo;, commits <code>edb0eff</code> and <code>ab8ba04</code> on Oct 20,
            2026). Hosted on teammate <code>sabareeshwaran1302</code>&apos;s repository with full
            team commit history preserved.
          </p>
        </div>
        <div>
          <div className="mono spotlight-label" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={13} aria-hidden="true" /> Security &amp; Architecture
          </div>
          <p className="spotlight-note-body">
            Layered Spring MVC + Spring Data JPA backend backed by MySQL, server-rendered Thymeleaf
            views, Jakarta Bean Validation for input hygiene, BCrypt password hashing, and
            role-based route authorization separating student, teacher, and admin workflows.
          </p>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="spotlight-block">
        <div className="mono spotlight-label">Technology Stack</div>
        <div className="focus-wrap" style={{ marginTop: 10 }}>
          {STACK_ITEMS.map((item) => (
            <span className="focus-chip" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="spotlight-footer">
        <div className="spotlight-actions">
          <a
            href="https://github.com/sabareeshwaran1302/JudgeIt"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-sm"
            id="judgeit-repo-btn"
          >
            View Team Repo <ArrowUpRight size={14} />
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
          Team repo · Full contributor attribution preserved
        </span>
      </div>
    </article>
  );
}
