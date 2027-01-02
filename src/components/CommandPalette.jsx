import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileText,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
} from 'lucide-react';

export function CommandPalette({
  open,
  onClose,
  projects,
  theme,
  onToggleTheme,
  onOpenProject,
  onOpenResume,
  onOpenStudio,
  onCopyEmail,
}) {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => {
    const items = [
      { id: 'sec-work', group: 'Navigate', label: 'Selected Work & Projects', hint: '#work', run: () => { window.location.hash = '#work'; } },
      { id: 'sec-elsewhere', group: 'Navigate', label: 'Spotlight: Elsewhere Travel Planner', hint: '#elsewhere', run: () => { window.location.hash = '#elsewhere'; } },
      { id: 'sec-lab', group: 'Navigate', label: 'Engineering Lab (Live Demos)', hint: '#lab', run: () => { window.location.hash = '#lab'; } },
      { id: 'sec-skills', group: 'Navigate', label: 'Skills Orbital Constellation', hint: '#skills', run: () => { window.location.hash = '#skills'; } },
      { id: 'sec-courses', group: 'Navigate', label: 'Courses & Certifications', hint: '#courses', run: () => { window.location.hash = '#courses'; } },
      { id: 'sec-about', group: 'Navigate', label: 'About & Core Pillars', hint: '#about', run: () => { window.location.hash = '#about'; } },
      { id: 'sec-contact', group: 'Navigate', label: 'Contact & Dispatch Form', hint: '#contact', run: () => { window.location.hash = '#contact'; } },
    ];

    projects
      .filter((p) => p.isPublished !== false)
      .forEach((p) => {
        items.push({
          id: `proj-${p.id}`,
          group: 'Projects',
          label: `Open Case Sheet: ${p.title}`,
          hint: p.category,
          run: () => onOpenProject(p),
        });
      });

    items.push(
      {
        id: 'act-resume',
        group: 'Actions',
        label: 'Open Printable CV / Resume',
        hint: 'PDF',
        icon: FileText,
        run: () => onOpenResume(),
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: 'Copy Email (rianfrankklin@gmail.com)',
        hint: 'Copy',
        icon: Copy,
        run: () => onCopyEmail(),
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'dark' ? 'Archival Paper (Light)' : 'Drafting Room (Dark)'} Mode`,
        hint: 'Theme',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => onToggleTheme(),
      },
      {
        id: 'act-studio',
        group: 'Actions',
        label: 'Open Owner Studio Workspace',
        hint: 'CMS',
        icon: Sparkles,
        run: () => onOpenStudio(),
      }
    );

    return items;
  }, [projects, theme, onToggleTheme, onOpenProject, onOpenResume, onOpenStudio, onCopyEmail]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.hint || '').toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        const chosen = filtered[activeIdx];
        onClose();
        chosen.run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIdx, onClose]);

  if (!open) return null;

  let lastGroup = '';

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="cmd-modal">
        <div className="cmd-input-row">
          <Search size={16} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            className="cmd-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, open a project, or run an action..."
            aria-label="Search commands"
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox">
          {filtered.length === 0 ? (
            <div className="cmd-empty mono">No matching commands found.</div>
          ) : (
            filtered.map((item, idx) => {
              const showHeader = item.group !== lastGroup;
              lastGroup = item.group;
              const Icon = item.icon || ArrowRight;
              return (
                <React.Fragment key={item.id}>
                  {showHeader && <div className="cmd-group mono">{item.group}</div>}
                  <button
                    type="button"
                    role="option"
                    aria-selected={idx === activeIdx}
                    className={`cmd-item ${idx === activeIdx ? 'active' : ''}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      onClose();
                      item.run();
                    }}
                  >
                    <span className="cmd-item-left">
                      <Icon size={14} aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    <span className="mono cmd-item-hint">{item.hint}</span>
                  </button>
                </React.Fragment>
              );
            })
          )}
        </div>

        <div className="cmd-foot mono">
          <span><Terminal size={11} style={{ verticalAlign: 'middle', marginRight: 5 }} />Use ↑↓ and Enter</span>
          <span>Ctrl K / ⌘K</span>
        </div>
      </div>
    </div>
  );
}
