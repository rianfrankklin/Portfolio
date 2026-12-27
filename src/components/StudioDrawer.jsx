import React, { useEffect, useState } from 'react';
import {
  Archive,
  Check,
  ExternalLink,
  Inbox,
  LogOut,
  Mail,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  db,
  getStandaloneUrl,
  handleFirestoreError,
  isEmbeddedPreview,
  isOwnerUser,
  OperationType,
  OWNER_EMAIL,
  signInWithGoogle,
  signOutOwner,
} from '../firebase';
import { COURSE_KINDS, PROJECT_CATEGORIES } from '../data/defaults';

const EMPTY_PROJECT = {
  title: '',
  summary: '',
  description: '',
  category: 'Web',
  year: String(new Date().getFullYear()),
  role: 'Creator & Developer',
  stackText: '',
  repoUrl: '',
  liveUrl: '',
  featured: false,
  isPublished: true,
  order: 0,
};

const EMPTY_COURSE = {
  title: '',
  issuer: '',
  year: String(new Date().getFullYear()),
  kind: 'Course',
  credentialUrl: '',
  notes: '',
  isPublished: true,
};

export function StudioDrawer({
  open,
  initialTab = 'projects',
  user,
  profile,
  projects,
  courses,
  inquiries,
  onClose,
  onToast,
  editingProjectInit,
}) {
  const [tab, setTab] = useState(initialTab);
  const [authError, setAuthError] = useState('');
  const [showBrowserFallback, setShowBrowserFallback] = useState(false);
  const [busy, setBusy] = useState(false);
  const [saveError, setSaveError] = useState('');

  const [projectForm, setProjectForm] = useState(EMPTY_PROJECT);
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [showProjectForm, setShowProjectForm] = useState(false);

  const [courseForm, setCourseForm] = useState(EMPTY_COURSE);
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [showCourseForm, setShowCourseForm] = useState(false);

  const [profileForm, setProfileForm] = useState({
    fullName: profile.fullName,
    headline: profile.headline,
    bio: profile.bio,
    availability: profile.availability,
    location: profile.location,
    institution: profile.institution,
    program: profile.program,
    email: profile.email,
    githubUrl: profile.githubUrl,
    linkedinUrl: profile.linkedinUrl,
    showPhone: Boolean(profile.showPhone),
    displayPhone: profile.displayPhone || '',
    focusText: (profile.focusAreas || []).join(', '),
  });

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setSaveError('');
      setAuthError('');
      setProfileForm({
        fullName: profile.fullName,
        headline: profile.headline,
        bio: profile.bio,
        availability: profile.availability,
        location: profile.location,
        institution: profile.institution,
        program: profile.program,
        email: profile.email,
        githubUrl: profile.githubUrl,
        linkedinUrl: profile.linkedinUrl,
        showPhone: Boolean(profile.showPhone),
        displayPhone: profile.displayPhone || '',
        focusText: (profile.focusAreas || []).join(', '),
      });
    }
  }, [open, initialTab, profile]);

  useEffect(() => {
    if (editingProjectInit) {
      setTab('projects');
      startEditProject(editingProjectInit);
    }
  }, [editingProjectInit]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const isOwner = isOwnerUser(user);
  const unreadCount = inquiries.filter((i) => i.status === 'unread').length;

  async function handleSignIn() {
    setAuthError('');
    setShowBrowserFallback(false);
    if (isEmbeddedPreview()) {
      setShowBrowserFallback(true);
    }
    try {
      setBusy(true);
      await signInWithGoogle();
    } catch (err) {
      const code = err?.code || '';
      if (
        code === 'auth/popup-blocked' ||
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        code === 'auth/unauthorized-domain'
      ) {
        setShowBrowserFallback(true);
      }
      setAuthError(err?.message || 'Sign-in could not be completed.');
    } finally {
      setBusy(false);
    }
  }

  function startNewProject() {
    setEditingProjectId(null);
    setProjectForm({ ...EMPTY_PROJECT, order: projects.length + 1 });
    setShowProjectForm(true);
    setSaveError('');
  }

  function startEditProject(p) {
    setEditingProjectId(p.id);
    setProjectForm({
      title: p.title || '',
      summary: p.summary || '',
      description: p.description || '',
      category: p.category || 'Web',
      year: p.year || String(new Date().getFullYear()),
      role: p.role || '',
      stackText: Array.isArray(p.stack) ? p.stack.join(', ') : '',
      repoUrl: p.repoUrl || '',
      liveUrl: p.liveUrl || '',
      featured: Boolean(p.featured),
      isPublished: p.isPublished !== false,
      order: Number(p.order || 0),
    });
    setShowProjectForm(true);
    setSaveError('');
  }

  async function saveProject(e) {
    e.preventDefault();
    if (!isOwner) return;
    const title = projectForm.title.trim();
    const summary = projectForm.summary.trim();
    if (!title || !summary) {
      setSaveError('Title and one-line summary are required.');
      return;
    }
    const payload = {
      title,
      summary,
      description: projectForm.description.trim(),
      category: projectForm.category,
      year: projectForm.year.trim() || String(new Date().getFullYear()),
      role: projectForm.role.trim(),
      stack: projectForm.stackText
        .split(',')
        .map((s) => s.trim().slice(0, 40))
        .filter(Boolean)
        .slice(0, 12),
      repoUrl: projectForm.repoUrl.trim(),
      liveUrl: projectForm.liveUrl.trim(),
      featured: Boolean(projectForm.featured),
      isPublished: Boolean(projectForm.isPublished),
      order: Math.max(-10000, Math.min(10000, Number(projectForm.order || 0))),
      ownerId: user.uid,
      updatedAt: new Date().toISOString(),
    };

    try {
      setBusy(true);
      setSaveError('');
      if (editingProjectId) {
        await setDoc(doc(db, 'projects', editingProjectId), payload);
        onToast('Project updated');
      } else {
        await addDoc(collection(db, 'projects'), payload);
        onToast('Project added');
      }
      setShowProjectForm(false);
      setEditingProjectId(null);
    } catch (err) {
      setSaveError('Could not save project. Check field values and try again.');
      handleFirestoreError(err, OperationType.WRITE, 'projects');
    } finally {
      setBusy(false);
    }
  }

  async function removeProject(id) {
    if (!isOwner) return;
    if (!window.confirm('Remove this project permanently?')) return;
    try {
      await deleteDoc(doc(db, 'projects', id));
      onToast('Project removed');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
    }
  }

  function startNewCourse() {
    setEditingCourseId(null);
    setCourseForm({ ...EMPTY_COURSE });
    setShowCourseForm(true);
    setSaveError('');
  }

  function startEditCourse(c) {
    setEditingCourseId(c.id);
    setCourseForm({
      title: c.title || '',
      issuer: c.issuer || '',
      year: c.year || '',
      kind: c.kind || 'Course',
      credentialUrl: c.credentialUrl || '',
      notes: c.notes || '',
      isPublished: c.isPublished !== false,
    });
    setShowCourseForm(true);
    setSaveError('');
  }

  async function saveCourse(e) {
    e.preventDefault();
    if (!isOwner) return;
    const title = courseForm.title.trim();
    const issuer = courseForm.issuer.trim();
    if (!title || !issuer) {
      setSaveError('Course title and issuer are required.');
      return;
    }
    const payload = {
      title,
      issuer,
      year: courseForm.year.trim() || String(new Date().getFullYear()),
      kind: courseForm.kind,
      credentialUrl: courseForm.credentialUrl.trim(),
      notes: courseForm.notes.trim(),
      isPublished: Boolean(courseForm.isPublished),
      ownerId: user.uid,
      updatedAt: new Date().toISOString(),
    };
    try {
      setBusy(true);
      setSaveError('');
      if (editingCourseId) {
        await updateDoc(doc(db, 'courses', editingCourseId), payload);
        onToast('Entry updated');
      } else {
        await addDoc(collection(db, 'courses'), payload);
        onToast('Entry added');
      }
      setShowCourseForm(false);
      setEditingCourseId(null);
    } catch (err) {
      setSaveError('Could not save entry.');
      handleFirestoreError(err, OperationType.WRITE, 'courses');
    } finally {
      setBusy(false);
    }
  }

  async function removeCourse(id) {
    if (!isOwner) return;
    if (!window.confirm('Remove this course entry?')) return;
    try {
      await deleteDoc(doc(db, 'courses', id));
      onToast('Entry removed');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `courses/${id}`);
    }
  }

  async function saveProfile(e) {
    e.preventDefault();
    if (!isOwner) return;
    const showPhone = Boolean(profileForm.showPhone);
    const payload = {
      fullName: profileForm.fullName.trim(),
      headline: profileForm.headline.trim(),
      bio: profileForm.bio.trim(),
      availability: profileForm.availability.trim(),
      location: profileForm.location.trim(),
      institution: profileForm.institution.trim(),
      program: profileForm.program.trim(),
      email: profileForm.email.trim(),
      githubUrl: profileForm.githubUrl.trim(),
      linkedinUrl: profileForm.linkedinUrl.trim(),
      showPhone,
      displayPhone: showPhone ? profileForm.displayPhone.trim() : '',
      focusAreas: profileForm.focusText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 16),
      updatedAt: new Date().toISOString(),
    };
    try {
      setBusy(true);
      setSaveError('');
      await setDoc(doc(db, 'profile', 'main'), payload);
      onToast('Profile saved');
    } catch (err) {
      setSaveError('Could not save profile changes.');
      handleFirestoreError(err, OperationType.WRITE, 'profile/main');
    } finally {
      setBusy(false);
    }
  }

  async function updateInquiryStatus(id, status) {
    if (!isOwner) return;
    try {
      await updateDoc(doc(db, 'inquiries', id), { status });
      onToast(`Marked as ${status}`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `inquiries/${id}`);
    }
  }

  async function deleteInquiry(id) {
    if (!isOwner) return;
    if (!window.confirm('Delete this message permanently?')) return;
    try {
      await deleteDoc(doc(db, 'inquiries', id));
      onToast('Message deleted');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `inquiries/${id}`);
    }
  }

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Portfolio Studio"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel wide">
        <div className="drawer-header">
          <div>
            <div className="mono" style={{ color: 'var(--accent)' }}>
              Portfolio Studio
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '1.1rem' }}>
              {isOwner ? `Signed in · ${user.email}` : 'Owner Workspace'}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {user && (
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => signOutOwner()}
              >
                <LogOut size={14} /> Sign out
              </button>
            )}
            <button type="button" className="icon-btn" onClick={onClose} aria-label="Close Studio">
              <X size={16} />
            </button>
          </div>
        </div>

        {!user ? (
          <div className="drawer-body">
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.8rem',
                margin: '8px 0 12px',
                fontWeight: 500,
                letterSpacing: '-0.025em',
              }}
            >
              Manage your folio from anywhere.
            </h2>
            <p style={{ color: 'var(--ink-soft)', maxWidth: 480, marginBottom: 28 }}>
              Sign in with Google using <strong>{OWNER_EMAIL}</strong> to add or update projects,
              record LinkedIn courses &amp; certifications, control public phone visibility, and
              read visitor messages.
            </p>
            {authError && <div className="form-error">{authError}</div>}
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSignIn}
              disabled={busy}
            >
              {busy ? 'Opening sign-in...' : 'Sign in with Google'}
            </button>
            {showBrowserFallback && (
              <div style={{ marginTop: 18 }}>
                <a
                  href={getStandaloneUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-sm"
                >
                  Open in Browser to Sign In <ExternalLink size={14} />
                </a>
              </div>
            )}
          </div>
        ) : !isOwner ? (
          <div className="drawer-body">
            <div className="notice-box">
              Signed in as <strong>{user.email}</strong>. Editing access is reserved strictly for
              the portfolio owner (<strong>{OWNER_EMAIL}</strong>).
            </div>
            <button type="button" className="btn btn-outline" onClick={() => signOutOwner()}>
              Switch Google Account
            </button>
          </div>
        ) : (
          <>
            <div className="studio-tabs" role="tablist">
              {[
                { id: 'projects', label: `Projects (${projects.length})` },
                { id: 'courses', label: `Courses (${courses.length})` },
                { id: 'profile', label: 'Profile & Privacy' },
                { id: 'inbox', label: 'Inbox', badge: unreadCount },
              ].map((t) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={tab === t.id}
                  type="button"
                  className={`studio-tab ${tab === t.id ? 'active' : ''}`}
                  onClick={() => {
                    setTab(t.id);
                    setSaveError('');
                  }}
                >
                  {t.label}
                  {t.badge > 0 && <span className="badge-count">{t.badge}</span>}
                </button>
              ))}
            </div>

            <div className="drawer-body">
              {saveError && <div className="form-error">{saveError}</div>}

              {tab === 'projects' && (
                <div>
                  {!showProjectForm ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 18,
                          gap: 12,
                        }}
                      >
                        <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                          {projects.length} {projects.length === 1 ? 'record' : 'records'}
                        </span>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={startNewProject}
                        >
                          <Plus size={14} /> Add Project
                        </button>
                      </div>

                      {projects.length === 0 ? (
                        <div className="notice-box">
                          No projects added yet. Add your first GitHub build or case study above.
                        </div>
                      ) : (
                        projects.map((p) => (
                          <div className="studio-list-item" key={p.id}>
                            <div>
                              <h4 className="studio-item-title">
                                {p.title}{' '}
                                {!p.isPublished && <span className="row-draft">Draft</span>}
                              </h4>
                              <div className="studio-item-meta">
                                {p.category} · {p.year} — {p.summary}
                              </div>
                            </div>
                            <div className="studio-item-actions">
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => startEditProject(p)}
                                aria-label={`Edit ${p.title}`}
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => removeProject(p.id)}
                                aria-label={`Delete ${p.title}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </>
                  ) : (
                    <form onSubmit={saveProject}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 18,
                        }}
                      >
                        <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 500 }}>
                          {editingProjectId ? 'Edit Project' : 'New Project'}
                        </h3>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => setShowProjectForm(false)}
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="p-title">Title *</label>
                        <input
                          id="p-title"
                          required
                          maxLength={100}
                          value={projectForm.title}
                          onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                          placeholder="e.g. Campus Transit Tracker"
                        />
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="p-summary">One-Line Summary *</label>
                        <input
                          id="p-summary"
                          required
                          maxLength={260}
                          value={projectForm.summary}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, summary: e.target.value })
                          }
                          placeholder="What problem does it solve?"
                        />
                      </div>

                      <div className="form-grid" style={{ marginBottom: 18 }}>
                        <div className="field">
                          <label className="mono" htmlFor="p-cat">Category</label>
                          <select
                            id="p-cat"
                            value={projectForm.category}
                            onChange={(e) =>
                              setProjectForm({ ...projectForm, category: e.target.value })
                            }
                          >
                            {PROJECT_CATEGORIES.filter((c) => c !== 'All').map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="field">
                          <label className="mono" htmlFor="p-year">Year</label>
                          <input
                            id="p-year"
                            maxLength={12}
                            value={projectForm.year}
                            onChange={(e) =>
                              setProjectForm({ ...projectForm, year: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div className="form-grid" style={{ marginBottom: 18 }}>
                        <div className="field">
                          <label className="mono" htmlFor="p-role">Role</label>
                          <input
                            id="p-role"
                            maxLength={80}
                            value={projectForm.role}
                            onChange={(e) =>
                              setProjectForm({ ...projectForm, role: e.target.value })
                            }
                          />
                        </div>
                        <div className="field">
                          <label className="mono" htmlFor="p-order">Sort Order</label>
                          <input
                            id="p-order"
                            type="number"
                            value={projectForm.order}
                            onChange={(e) =>
                              setProjectForm({ ...projectForm, order: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="p-stack">Stack (comma-separated)</label>
                        <input
                          id="p-stack"
                          value={projectForm.stackText}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, stackText: e.target.value })
                          }
                          placeholder="Python, React, PostgreSQL, C++"
                        />
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="p-desc">Case Study Notes</label>
                        <textarea
                          id="p-desc"
                          maxLength={4000}
                          value={projectForm.description}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, description: e.target.value })
                          }
                          placeholder="Architecture decisions, challenges, outcomes..."
                        />
                      </div>

                      <div className="form-grid" style={{ marginBottom: 18 }}>
                        <div className="field">
                          <label className="mono" htmlFor="p-repo">GitHub Repo URL</label>
                          <input
                            id="p-repo"
                            type="url"
                            maxLength={300}
                            value={projectForm.repoUrl}
                            onChange={(e) =>
                              setProjectForm({ ...projectForm, repoUrl: e.target.value })
                            }
                            placeholder="https://github.com/rianfrankklin/..."
                          />
                        </div>
                        <div className="field">
                          <label className="mono" htmlFor="p-live">Live Demo URL</label>
                          <input
                            id="p-live"
                            type="url"
                            maxLength={300}
                            value={projectForm.liveUrl}
                            onChange={(e) =>
                              setProjectForm({ ...projectForm, liveUrl: e.target.value })
                            }
                            placeholder="https://..."
                          />
                        </div>
                      </div>

                      <label className="checkbox-row">
                        <input
                          type="checkbox"
                          checked={projectForm.isPublished}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, isPublished: e.target.checked })
                          }
                        />
                        <span>Published (visible to all visitors)</span>
                      </label>

                      <label className="checkbox-row">
                        <input
                          type="checkbox"
                          checked={projectForm.featured}
                          onChange={(e) =>
                            setProjectForm({ ...projectForm, featured: e.target.checked })
                          }
                        />
                        <span>Highlight as featured work</span>
                      </label>

                      <div style={{ display: 'flex', gap: 10 }}>
                        <button type="submit" className="btn btn-primary" disabled={busy}>
                          {busy ? 'Saving...' : 'Save Project'}
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              )}

              {tab === 'courses' && (
                <div>
                  {!showCourseForm ? (
                    <>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 18,
                          gap: 12,
                        }}
                      >
                        <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                          {courses.length} {courses.length === 1 ? 'entry' : 'entries'}
                        </span>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          onClick={startNewCourse}
                        >
                          <Plus size={14} /> Add Course / Certificate
                        </button>
                      </div>

                      {courses.length === 0 ? (
                        <div className="notice-box">
                          No courses or certifications added yet. Paste your completed LinkedIn
                          credentials here anytime.
                        </div>
                      ) : (
                        courses.map((c) => (
                          <div className="studio-list-item" key={c.id}>
                            <div>
                              <h4 className="studio-item-title">
                                {c.title}{' '}
                                {!c.isPublished && <span className="row-draft">Draft</span>}
                              </h4>
                              <div className="studio-item-meta">
                                {c.issuer} · {c.kind} · {c.year}
                              </div>
                            </div>
                            <div className="studio-item-actions">
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => startEditCourse(c)}
                                aria-label={`Edit ${c.title}`}
                              >
                                <Pencil size={14} />
                              </button>
                              <button
                                type="button"
                                className="icon-btn"
                                onClick={() => removeCourse(c.id)}
                                aria-label={`Delete ${c.title}`}
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </div>
                        ))
                      )}
                    </>
                  ) : (
                    <form onSubmit={saveCourse}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: 18,
                        }}
                      >
                        <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontWeight: 500 }}>
                          {editingCourseId ? 'Edit Credential' : 'New Course / Certification'}
                        </h3>
                        <button
                          type="button"
                          className="btn-ghost"
                          onClick={() => setShowCourseForm(false)}
                        >
                          Cancel
                        </button>
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="c-title">Title *</label>
                        <input
                          id="c-title"
                          required
                          maxLength={140}
                          value={courseForm.title}
                          onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                          placeholder="e.g. CS50's Introduction to Computer Science"
                        />
                      </div>

                      <div className="form-grid" style={{ marginBottom: 18 }}>
                        <div className="field">
                          <label className="mono" htmlFor="c-issuer">Issuer / Platform *</label>
                          <input
                            id="c-issuer"
                            required
                            maxLength={100}
                            value={courseForm.issuer}
                            onChange={(e) =>
                              setCourseForm({ ...courseForm, issuer: e.target.value })
                            }
                            placeholder="NPTEL, Coursera, Udemy..."
                          />
                        </div>
                        <div className="field">
                          <label className="mono" htmlFor="c-year">Year / Term</label>
                          <input
                            id="c-year"
                            maxLength={24}
                            value={courseForm.year}
                            onChange={(e) => setCourseForm({ ...courseForm, year: e.target.value })}
                            placeholder="2026"
                          />
                        </div>
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="c-kind">Type</label>
                        <select
                          id="c-kind"
                          value={courseForm.kind}
                          onChange={(e) => setCourseForm({ ...courseForm, kind: e.target.value })}
                        >
                          {COURSE_KINDS.map((k) => (
                            <option key={k} value={k}>
                              {k}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="c-url">Verification URL (optional)</label>
                        <input
                          id="c-url"
                          type="url"
                          maxLength={300}
                          value={courseForm.credentialUrl}
                          onChange={(e) =>
                            setCourseForm({ ...courseForm, credentialUrl: e.target.value })
                          }
                          placeholder="https://..."
                        />
                      </div>

                      <div className="field">
                        <label className="mono" htmlFor="c-notes">Key Topics (optional)</label>
                        <input
                          id="c-notes"
                          maxLength={400}
                          value={courseForm.notes}
                          onChange={(e) => setCourseForm({ ...courseForm, notes: e.target.value })}
                        />
                      </div>

                      <label className="checkbox-row">
                        <input
                          type="checkbox"
                          checked={courseForm.isPublished}
                          onChange={(e) =>
                            setCourseForm({ ...courseForm, isPublished: e.target.checked })
                          }
                        />
                        <span>Published (visible in transcript archive)</span>
                      </label>

                      <button type="submit" className="btn btn-primary" disabled={busy}>
                        {busy ? 'Saving...' : 'Save Entry'}
                      </button>
                    </form>
                  )}
                </div>
              )}

              {tab === 'profile' && (
                <form onSubmit={saveProfile}>
                  <div className="form-grid" style={{ marginBottom: 18 }}>
                    <div className="field">
                      <label className="mono" htmlFor="pr-name">Full Name</label>
                      <input
                        id="pr-name"
                        required
                        maxLength={80}
                        value={profileForm.fullName}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, fullName: e.target.value })
                        }
                      />
                    </div>
                    <div className="field">
                      <label className="mono" htmlFor="pr-email">Contact Email</label>
                      <input
                        id="pr-email"
                        type="email"
                        required
                        maxLength={120}
                        value={profileForm.email}
                        onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label className="mono" htmlFor="pr-headline">Hero Headline</label>
                    <input
                      id="pr-headline"
                      required
                      maxLength={140}
                      value={profileForm.headline}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, headline: e.target.value })
                      }
                    />
                  </div>

                  <div className="field">
                    <label className="mono" htmlFor="pr-bio">Biography</label>
                    <textarea
                      id="pr-bio"
                      required
                      maxLength={2000}
                      value={profileForm.bio}
                      onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                    />
                  </div>

                  <div className="form-grid" style={{ marginBottom: 18 }}>
                    <div className="field">
                      <label className="mono" htmlFor="pr-inst">Institution</label>
                      <input
                        id="pr-inst"
                        maxLength={140}
                        value={profileForm.institution}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, institution: e.target.value })
                        }
                      />
                    </div>
                    <div className="field">
                      <label className="mono" htmlFor="pr-prog">Program &amp; Year</label>
                      <input
                        id="pr-prog"
                        maxLength={120}
                        value={profileForm.program}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, program: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label className="mono" htmlFor="pr-avail">Availability Status</label>
                    <input
                      id="pr-avail"
                      maxLength={120}
                      value={profileForm.availability}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, availability: e.target.value })
                      }
                    />
                  </div>

                  <div className="field">
                    <label className="mono" htmlFor="pr-focus">Focus Areas (comma-separated)</label>
                    <input
                      id="pr-focus"
                      value={profileForm.focusText}
                      onChange={(e) =>
                        setProfileForm({ ...profileForm, focusText: e.target.value })
                      }
                    />
                  </div>

                  <div className="notice-box" style={{ marginTop: 18 }}>
                    <label className="checkbox-row" style={{ marginBottom: profileForm.showPhone ? 12 : 0 }}>
                      <input
                        type="checkbox"
                        checked={profileForm.showPhone}
                        onChange={(e) =>
                          setProfileForm({ ...profileForm, showPhone: e.target.checked })
                        }
                      />
                      <span>Show phone number publicly on the live website</span>
                    </label>
                    {profileForm.showPhone && (
                      <div className="field" style={{ marginBottom: 0 }}>
                        <label className="mono" htmlFor="pr-phone">Public Phone Number</label>
                        <input
                          id="pr-phone"
                          maxLength={32}
                          value={profileForm.displayPhone}
                          onChange={(e) =>
                            setProfileForm({ ...profileForm, displayPhone: e.target.value })
                          }
                        />
                      </div>
                    )}
                  </div>

                  <button type="submit" className="btn btn-primary" disabled={busy}>
                    {busy ? 'Saving...' : 'Save Profile'}
                  </button>
                </form>
              )}

              {tab === 'inbox' && (
                <div>
                  {inquiries.length === 0 ? (
                    <div className="notice-box" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Inbox size={16} /> No visitor messages yet. Notes sent via the Contact form
                      appear here in real time.
                    </div>
                  ) : (
                    inquiries.map((msg) => (
                      <div
                        key={msg.id}
                        className={`inquiry-card ${msg.status === 'unread' ? 'unread' : ''}`}
                      >
                        <div className="inquiry-head">
                          <div>
                            <div style={{ fontWeight: 600 }}>{msg.name}</div>
                            <div className="mono" style={{ color: 'var(--ink-muted)' }}>
                              {msg.topic} · REF #{msg.refCode}
                            </div>
                          </div>
                          <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                            {new Date(msg.createdAt).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </span>
                        </div>
                        <a
                          href={`mailto:${msg.email}`}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            fontSize: '0.84rem',
                            color: 'var(--accent)',
                          }}
                        >
                          <Mail size={13} /> {msg.email}
                        </a>
                        <p className="inquiry-body">{msg.message}</p>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                          {msg.status !== 'read' && (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => updateInquiryStatus(msg.id, 'read')}
                            >
                              <Check size={13} /> Mark Read
                            </button>
                          )}
                          {msg.status !== 'archived' && (
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => updateInquiryStatus(msg.id, 'archived')}
                            >
                              <Archive size={13} /> Archive
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => deleteInquiry(msg.id)}
                          >
                            <Trash2 size={13} /> Delete
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
