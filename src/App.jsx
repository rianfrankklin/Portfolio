import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Github,
  Grid,
  Linkedin,
  List,
  Mail,
  Menu,
  Moon,
  Phone,
  Plus,
  Send,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  where,
} from 'firebase/firestore';
import {
  auth,
  db,
  handleFirestoreError,
  isOwnerUser,
  OperationType,
} from './firebase';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  INQUIRY_TOPICS,
  PROJECT_CATEGORIES,
} from './data/defaults';
import { CropMarks, SealStamp } from './components/SealStamp';
import { KineticField } from './components/KineticField';
import { HeroSculpture3D } from './components/HeroSculpture3D';
import { WavePlate3D } from './components/WavePlate3D';
import { FishCollectorSpotlight } from './components/FishCollectorSpotlight';
import { JudgeItSpotlight } from './components/JudgeItSpotlight';
import { ElsewhereSpotlight } from './components/ElsewhereSpotlight';
import { ProjectCardVisual } from './components/ProjectCardVisual';
import { EngineeringLab } from './components/EngineeringLab';
import { SkillsOrbit } from './components/SkillsOrbit';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ResumeDrawer } from './components/ResumeDrawer';
import { CommandPalette } from './components/CommandPalette';
import { StudioDrawer } from './components/StudioDrawer';

function formatIstClock() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return '';
  }
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('rf_theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState(formatIstClock);
  const [sealRotation, setSealRotation] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('work');

  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [projects, setProjects] = useState(DEFAULT_PROJECTS);
  const [courses, setCourses] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loadingContent, setLoadingContent] = useState(true);

  const [category, setCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedProject, setSelectedProject] = useState(null);
  const [studioOpen, setStudioOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [studioTab, setStudioTab] = useState('projects');
  const [editingProjectInit, setEditingProjectInit] = useState(null);

  const [copiedEmail, setCopiedEmail] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  // Correspondence form state
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    topic: INQUIRY_TOPICS[0],
    message: '',
    website: '', // honeypot
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState(null);

  const toastTimerRef = useRef(null);
  const isOwner = isOwnerUser(user);

  function showToast(msg) {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMsg(''), 2800);
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('rf_theme', theme);
    } catch {
      // ignore storage restrictions
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0A0908' : '#F4F0E8');
    }
  }, [theme]);

  useEffect(() => {
    const id = setInterval(() => setIstTime(formatIstClock()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const sectionIds = ['work', 'lab', 'skills', 'courses', 'about', 'contact'];
    const onScroll = () => {
      const y = window.scrollY || 0;
      setSealRotation(y * 0.08);
      setScrolled(y > 56);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(100, Math.max(0, (y / maxScroll) * 100)));

      // Determine active section based on scroll position
      let current = 'work';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top;
          if (top <= 180) current = id;
        }
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-reveal observer
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('visible'));
      return undefined;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [loadingContent, projects.length, courses.length]);

  // Global Ctrl+K / Cmd+K command palette shortcut
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Open studio if ?studio=1 is present
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('studio') === '1') {
      setStudioOpen(true);
    }
  }, []);

  // Load public portfolio content (profile + published projects + published courses)
  useEffect(() => {
    let cancelled = false;
    async function loadPublic() {
      try {
        const [profileSnap, projSnap, courseSnap] = await Promise.all([
          getDoc(doc(db, 'profile', 'main')).catch(() => null),
          getDocs(query(collection(db, 'projects'), where('isPublished', '==', true))).catch(
            () => null
          ),
          getDocs(query(collection(db, 'courses'), where('isPublished', '==', true))).catch(
            () => null
          ),
        ]);
        if (cancelled) return;
        if (profileSnap && profileSnap.exists()) {
          setProfile({ ...DEFAULT_PROFILE, ...profileSnap.data() });
        }
        if (projSnap && projSnap.docs.length > 0) {
          const list = projSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => Number(a.order || 0) - Number(b.order || 0));
          setProjects(list);
        }
        if (courseSnap) {
          const list = courseSnap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => String(b.year || '').localeCompare(String(a.year || '')));
          setCourses(list);
        }
      } finally {
        if (!cancelled) setLoadingContent(false);
      }
    }
    loadPublic();
    return () => {
      cancelled = true;
    };
  }, []);

  // Auth listener & owner realtime listeners (gated inside onAuthStateChanged)
  useEffect(() => {
    let unsubProjects = null;
    let unsubCourses = null;
    let unsubProfile = null;
    let unsubInquiries = null;

    const cleanup = () => {
      unsubProjects?.();
      unsubCourses?.();
      unsubProfile?.();
      unsubInquiries?.();
      unsubProjects = null;
      unsubCourses = null;
      unsubProfile = null;
      unsubInquiries = null;
    };

    const unsubAuth = onAuthStateChanged(auth, (currentUser) => {
      cleanup();
      setUser(currentUser);
      if (!currentUser || !isOwnerUser(currentUser)) {
        setInquiries([]);
        return;
      }

      unsubProfile = onSnapshot(
        doc(db, 'profile', 'main'),
        (snap) => {
          if (snap.exists()) setProfile({ ...DEFAULT_PROFILE, ...snap.data() });
        },
        (err) => handleFirestoreError(err, OperationType.GET, 'profile/main')
      );

      unsubProjects = onSnapshot(
        collection(db, 'projects'),
        (snap) => {
          if (snap.docs.length === 0) {
            setProjects(DEFAULT_PROJECTS);
            return;
          }
          const list = snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => Number(a.order || 0) - Number(b.order || 0));
          setProjects(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'projects')
      );

      unsubCourses = onSnapshot(
        collection(db, 'courses'),
        (snap) => {
          const list = snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => String(b.year || '').localeCompare(String(a.year || '')));
          setCourses(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'courses')
      );

      unsubInquiries = onSnapshot(
        collection(db, 'inquiries'),
        (snap) => {
          const list = snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));
          setInquiries(list);
        },
        (err) => handleFirestoreError(err, OperationType.LIST, 'inquiries')
      );
    });

    return () => {
      cleanup();
      unsubAuth();
    };
  }, []);

  const visibleProjects = useMemo(() => {
    const base = isOwner ? projects : projects.filter((p) => p.isPublished !== false);
    if (category === 'All') return base;
    return base.filter((p) => p.category === category);
  }, [projects, category, isOwner]);

  const visibleCourses = useMemo(() => {
    return isOwner ? courses : courses.filter((c) => c.isPublished !== false);
  }, [courses, isOwner]);

  const unreadCount = inquiries.filter((i) => i.status === 'unread').length;

  function openStudio(tabName = 'projects', editProj = null) {
    setStudioTab(tabName);
    setEditingProjectInit(editProj);
    setSelectedProject(null);
    setStudioOpen(true);
    setMobileMenuOpen(false);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      showToast('Email copied to clipboard');
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      showToast(profile.email);
    }
  }

  async function handleContactSubmit(e) {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setFormError(data.error || 'Could not send your note right now.');
        return;
      }
      setReceipt({
        refCode: data.refCode,
        name: contactForm.name,
        createdAt: data.createdAt,
      });
      setContactForm({
        name: '',
        email: '',
        topic: INQUIRY_TOPICS[0],
        message: '',
        website: '',
      });
      showToast(`Dispatched · REF #${data.refCode}`);
    } catch {
      setFormError('Network error while sending. Please email rianfrankklin@gmail.com directly.');
    } finally {
      setSubmitting(false);
    }
  }

  const githubHandle = (profile.githubUrl || '').replace(/\/+$/, '').split('/').pop() || 'rianfrankklin';

  return (
    <>
      <KineticField />
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <header className={`masthead ${scrolled ? 'scrolled' : ''}`}>
        <div className="container masthead-inner">
          <a href="#top" className="brand" aria-label="Rian Frankklin F home">
            <span className="seal-wrap">
              <SealStamp size={34} rotation={sealRotation} />
            </span>
            <span>{profile.fullName}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#work" className={activeSection === 'work' ? 'active' : ''}>Work</a>
            <a href="#lab" className={activeSection === 'lab' ? 'active' : ''}>Lab</a>
            <a href="#skills" className={activeSection === 'skills' ? 'active' : ''}>Skills</a>
            <a href="#courses" className={activeSection === 'courses' ? 'active' : ''}>Courses</a>
            <a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a>
            <a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a>
          </nav>

          <div className="masthead-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setCmdOpen(true)}
              id="cmd-open-btn"
              aria-label="Open command palette"
              title="Open Command Palette (Ctrl+K)"
            >
              <Terminal size={13} aria-hidden="true" />
              <span className="cmd-trigger-label">⌘K</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => setTheme((prev) => (prev === 'paper' ? 'dark' : 'paper'))}
              aria-label={`Switch to ${theme === 'paper' ? 'dark' : 'paper'} reading mode`}
              title={`Switch to ${theme === 'paper' ? 'Drafting Room' : 'Archival Paper'} mode`}
            >
              {theme === 'paper' ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            <button
              type="button"
              className="studio-trigger"
              onClick={() => setResumeOpen(true)}
              id="resume-open-btn"
              style={{ borderColor: 'var(--rule)' }}
            >
              <span>CV / Resume</span>
            </button>

            <button
              type="button"
              className={`studio-trigger ${isOwner ? 'authed' : ''}`}
              onClick={() => openStudio(unreadCount > 0 ? 'inbox' : 'projects')}
              id="studio-open-btn"
            >
              <span className="dot" aria-hidden="true" />
              <span>Studio{unreadCount > 0 ? ` (${unreadCount})` : ''}</span>
            </button>

            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <nav className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`} aria-label="Mobile navigation">
          <a href="#work" onClick={() => setMobileMenuOpen(false)}>Work</a>
          <a href="#lab" onClick={() => setMobileMenuOpen(false)}>Lab</a>
          <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Skills</a>
          <a href="#courses" onClick={() => setMobileMenuOpen(false)}>Courses</a>
          <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container">
            <div className="hero-meta-strip mono">
              <div className="meta-group">
                <span>Folio 02 · Madras Institute of Technology</span>
                <span className="meta-sep" aria-hidden="true">/</span>
                <span>12.9489° N, 80.1398° E</span>
              </div>
              <div className="live-clock" aria-label="Current time in Chennai">
                <span className="live-dot" aria-hidden="true" />
                <span>Chennai · {istTime} IST</span>
              </div>
            </div>

            <div className="hero-grid">
              <div>
                <div className="hero-kicker mono">
                  <span className="hero-kicker-line" aria-hidden="true" />
                  <span>{profile.program}</span>
                </div>

                <h1 className="hero-title">
                  {profile.fullName}
                  <span className="serif-line">{profile.headline}</span>
                </h1>

                <p className="hero-lead">{profile.bio}</p>

                <div className="hero-actions">
                  <a href="#work" className="btn btn-primary" id="hero-explore-btn">
                    Explore Index <ArrowDown size={16} />
                  </a>
                  <a href="#contact" className="btn btn-outline" id="hero-contact-btn">
                    Send a Note <ArrowUpRight size={16} />
                  </a>
                </div>

                <div className="hero-links">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <Github size={15} /> @{githubHandle}
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-link"
                  >
                    <Linkedin size={15} /> LinkedIn
                  </a>
                  <a href={`mailto:${profile.email}`} className="social-link">
                    <Mail size={15} /> {profile.email}
                  </a>
                </div>
              </div>

              <HeroSculpture3D />
            </div>
          </div>
        </section>

        {/* Ledger Band */}
        <div className="ledger-band">
          <div className="container ledger-grid">
            <div className="ledger-cell">
              <div className="mono ledger-label">Institution</div>
              <div className="ledger-value">MIT, Chromepet · Anna Univ.</div>
            </div>
            <div className="ledger-cell">
              <div className="mono ledger-label">Discipline</div>
              <div className="ledger-value">B.E. Computer Science (II Yr)</div>
            </div>
            <div className="ledger-cell">
              <div className="mono ledger-label">Code Archive</div>
              <div className="ledger-value">
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                  github.com/{githubHandle}
                </a>
              </div>
            </div>
            <div className="ledger-cell">
              <div className="mono ledger-label">Status</div>
              <div className="ledger-value" style={{ color: 'var(--pine)' }}>
                {profile.availability}
              </div>
            </div>
          </div>
        </div>

        {/* Selected Work */}
        <section className="section" id="work">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <div className="mono section-index">01 / Selected Work</div>
                <h2 className="section-title">
                  Project <span className="serif-italic">Index</span>
                </h2>
                <p className="section-sub">
                  Software builds, coursework experiments, and tools documented as structured case
                  sheets. Select any entry to read notes, stack, and source links.
                </p>
              </div>
              {isOwner && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => openStudio('projects')}
                >
                  <Plus size={14} /> Manage Projects
                </button>
              )}
            </div>

            <div className="toolbar">
              <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
                {PROJECT_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    role="tab"
                    aria-selected={category === cat}
                    type="button"
                    className={`filter-tab ${category === cat ? 'active' : ''}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="view-toggle" role="group" aria-label="Project layout">
                <button
                  type="button"
                  className={`view-btn ${viewMode === 'index' ? 'active' : ''}`}
                  onClick={() => setViewMode('index')}
                >
                  <List size={13} /> Index
                </button>
                <button
                  type="button"
                  className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                  onClick={() => setViewMode('grid')}
                >
                  <Grid size={13} /> Plates
                </button>
              </div>
            </div>

            {visibleProjects.length === 0 ? (
              <div className="drafting-empty reveal">
                <div>
                  <span className="mono" style={{ color: 'var(--accent)' }}>
                    {category === 'All' ? 'Archive Pending Sync' : `No ${category} Entries`}
                  </span>
                  <h3>
                    {category === 'All'
                      ? 'Projects are ready to be imported from GitHub.'
                      : `No projects filed under ${category} yet.`}
                  </h3>
                  <p>
                    To keep this portfolio strictly honest, no placeholder projects are displayed.
                    Browse Rian&apos;s repositories directly on GitHub, or sign into{' '}
                    <strong>Studio</strong> as the owner to publish real case studies anytime from
                    any device.
                  </p>
                  <div className="drafting-actions">
                    <a
                      href={`${profile.githubUrl}?tab=repositories`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <Github size={14} /> View GitHub Repositories
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => openStudio('projects')}
                    >
                      <Plus size={14} /> Add Project in Studio
                    </button>
                  </div>
                </div>

                <div className="wire-preview" aria-hidden="true">
                  <div className="wire-line accent" />
                  <div className="wire-line title" />
                  <div className="wire-line" />
                  <div className="wire-line short" />
                  <div className="wire-meta mono">
                    <span>Case Sheet</span>
                    <span>Repo · Demo</span>
                  </div>
                </div>
              </div>
            ) : viewMode === 'index' ? (
              <div className="index-list">
                {visibleProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    className="index-row"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span className="mono row-num">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="row-title">
                      {project.title}
                      {!project.isPublished && <span className="row-draft">Draft</span>}
                    </span>
                    <span className="row-summary">{project.summary}</span>
                    <span className="mono row-cat">{project.category}</span>
                    <span className="mono row-year">{project.year}</span>
                    <span className="row-arrow">
                      <ArrowUpRight size={18} />
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <div className="plate-grid three-col">
                {visibleProjects.map((project, idx) => (
                  <button
                    key={project.id}
                    type="button"
                    className="project-card"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div style={{ width: '100%' }}>
                      <ProjectCardVisual
                        projectId={project.id}
                        indexLabel={String(idx + 1).padStart(2, '0')}
                      />
                      <div className="card-top mono" style={{ marginTop: 16 }}>
                        <span>{project.category}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="card-title">
                        {project.title}{' '}
                        {!project.isPublished && <span className="row-draft">Draft</span>}
                      </h3>
                      <p className="card-summary">{project.summary}</p>
                    </div>
                    <div className="card-bottom">
                      <div className="tag-row">
                        {(project.stack || []).slice(0, 4).map((t) => (
                          <span className="tag" key={t}>
                            {t}
                          </span>
                        ))}
                      </div>
                      <ArrowUpRight size={16} />
                    </div>
                  </button>
                ))}
              </div>
            )}

            {(category === 'All' || category === 'Game Dev') && (
              <FishCollectorSpotlight
                project={visibleProjects.find((p) => p.id === 'fish-collector')}
                onOpenDrawer={(proj) => setSelectedProject(proj)}
                onToast={showToast}
              />
            )}

            {(category === 'All' || category === 'Web') && (
              <JudgeItSpotlight
                project={visibleProjects.find((p) => p.id === 'judgeit')}
                onOpenDrawer={(proj) => setSelectedProject(proj)}
              />
            )}

            {(category === 'All' || category === 'Web') && (
              <ElsewhereSpotlight
                project={visibleProjects.find((p) => p.id === 'elsewhere')}
                onOpenDrawer={(proj) => setSelectedProject(proj)}
              />
            )}
          </div>
        </section>

        <EngineeringLab />

        {/* Courses & Certifications */}
        <section className="section" id="courses">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <div className="mono section-index">03 / Learning Ledger</div>
                <h2 className="section-title">
                  Courses &amp; <span className="serif-italic">Certifications</span>
                </h2>
                <p className="section-sub">
                  Verified course completions, specializations, and technical workshops maintained
                  alongside my B.E. CSE curriculum at MIT Chromepet.
                </p>
              </div>
              {isOwner && (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => openStudio('courses')}
                >
                  <Plus size={14} /> Add Credential
                </button>
              )}
            </div>

            {visibleCourses.length === 0 ? (
              <div className="drafting-empty reveal" style={{ background: 'var(--bg-elevated)' }}>
                <div>
                  <span className="mono" style={{ color: 'var(--accent)' }}>
                    Transcript Ledger Open
                  </span>
                  <h3>Ready for LinkedIn course completions &amp; certificates.</h3>
                  <p>
                    No unverified entries are listed here. Check the live credentials section on
                    LinkedIn, or open <strong>Studio → Courses</strong> to add verified courses,
                    issuers, years, and credential URLs directly.
                  </p>
                  <div className="drafting-actions">
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <Linkedin size={14} /> View LinkedIn Profile
                    </a>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => openStudio('courses')}
                    >
                      <Plus size={14} /> Add Course in Studio
                    </button>
                  </div>
                </div>

                <div className="wire-preview" aria-hidden="true">
                  <div className="wire-line accent" />
                  <div className="wire-line title" />
                  <div className="wire-line short" />
                  <div className="wire-meta mono">
                    <span>Issuer · Year</span>
                    <span>Verify ↗</span>
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table className="transcript-table">
                  <thead>
                    <tr className="mono">
                      <th style={{ width: '96px' }}>Year</th>
                      <th>Course / Credential</th>
                      <th style={{ width: '210px' }}>Issuer</th>
                      <th style={{ width: '140px' }}>Type</th>
                      <th style={{ width: '120px' }}>Link</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleCourses.map((c) => (
                      <tr key={c.id}>
                        <td className="mono" style={{ color: 'var(--ink-muted)' }}>
                          {c.year}
                        </td>
                        <td>
                          <div className="transcript-title">
                            {c.title}{' '}
                            {!c.isPublished && <span className="row-draft">Draft</span>}
                          </div>
                          {c.notes && <div className="transcript-notes">{c.notes}</div>}
                        </td>
                        <td style={{ color: 'var(--ink-soft)' }}>{c.issuer}</td>
                        <td className="mono" style={{ color: 'var(--ink-muted)' }}>
                          {c.kind}
                        </td>
                        <td>
                          {c.credentialUrl ? (
                            <a
                              href={c.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="transcript-link"
                            >
                              Verify <ExternalLink size={12} />
                            </a>
                          ) : (
                            <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                              Recorded
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        <SkillsOrbit />

        {/* About */}
        <section className="section" id="about">
          <div className="container">
            <div className="section-header reveal">
              <div>
                <div className="mono section-index">05 / Profile &amp; Notes</div>
                <h2 className="section-title">
                  About <span className="serif-italic">the Builder</span>
                </h2>
              </div>
            </div>

            <div className="about-grid">
              <div className="reveal">
                <WavePlate3D />
              </div>

              <div className="reveal">
                <p className="about-body">{profile.bio}</p>

                <div className="dossier-list">
                  <div className="dossier-row">
                    <span className="mono dossier-key">Name</span>
                    <span className="dossier-val">{profile.fullName}</span>
                  </div>
                  <div className="dossier-row">
                    <span className="mono dossier-key">Institution</span>
                    <span className="dossier-val">{profile.institution}</span>
                  </div>
                  <div className="dossier-row">
                    <span className="mono dossier-key">Program</span>
                    <span className="dossier-val">{profile.program}</span>
                  </div>
                  <div className="dossier-row">
                    <span className="mono dossier-key">Base</span>
                    <span className="dossier-val">{profile.location}</span>
                  </div>
                </div>

                <div className="mono" style={{ color: 'var(--ink-muted)' }}>
                  Current Areas of Study &amp; Craft
                </div>
                <div className="focus-wrap">
                  {(profile.focusAreas || []).map((area) => (
                    <span className="focus-chip" key={area}>
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Correspondence */}
        <section className="section section-band" id="contact">
          <div className="container">
            <div className="contact-grid">
              <div className="reveal">
                <div className="mono section-index">06 / Correspondence</div>
                <h2 className="contact-heading">
                  Let&apos;s build something <span className="serif-italic">worth keeping.</span>
                </h2>
                <p className="contact-lead">
                  Reach out for internships, student project collaborations, technical discussions,
                  or feedback on any build.
                </p>

                <div className="contact-channels">
                  <div className="channel-row">
                    <div className="channel-info">
                      <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                        Email
                      </span>
                      <a href={`mailto:${profile.email}`} className="channel-val">
                        {profile.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      className="channel-action"
                      onClick={handleCopyEmail}
                      id="copy-email-btn"
                    >
                      {copiedEmail ? <Check size={12} /> : <Copy size={12} />}
                      {copiedEmail ? 'Copied' : 'Copy'}
                    </button>
                  </div>

                  {profile.showPhone && profile.displayPhone && (
                    <div className="channel-row">
                      <div className="channel-info">
                        <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                          Phone
                        </span>
                        <a
                          href={`tel:${profile.displayPhone.replace(/\s+/g, '')}`}
                          className="channel-val"
                        >
                          {profile.displayPhone}
                        </a>
                      </div>
                      <Phone size={15} style={{ color: 'var(--ink-muted)' }} />
                    </div>
                  )}

                  <div className="channel-row">
                    <div className="channel-info">
                      <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                        GitHub
                      </span>
                      <a
                        href={profile.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="channel-val"
                      >
                        github.com/{githubHandle}
                      </a>
                    </div>
                    <a
                      href={profile.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="channel-action"
                    >
                      Open <ArrowUpRight size={12} />
                    </a>
                  </div>

                  <div className="channel-row">
                    <div className="channel-info">
                      <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                        LinkedIn
                      </span>
                      <a
                        href={profile.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="channel-val"
                      >
                        in/rian-frankklin-56a437379
                      </a>
                    </div>
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="channel-action"
                    >
                      Open <ArrowUpRight size={12} />
                    </a>
                  </div>
                </div>
              </div>

              <div className="correspondence-card reveal">
                <CropMarks />
                {receipt ? (
                  <div className="receipt-box">
                    <span className="receipt-stamp">DISPATCHED · REF #{receipt.refCode}</span>
                    <h3>Note received, {receipt.name}.</h3>
                    <p>
                      Your message has been logged in Rian&apos;s correspondence desk. Expect a
                      reply via email shortly.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      onClick={() => setReceipt(null)}
                    >
                      Write Another Note
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} noValidate>
                    <div className="mono" style={{ color: 'var(--ink-muted)', marginBottom: 20 }}>
                      Dispatch Form · Direct Inbox
                    </div>

                    {formError && <div className="form-error">{formError}</div>}

                    <div className="form-grid" style={{ marginBottom: 18 }}>
                      <div className="field">
                        <label className="mono" htmlFor="c-name">Name *</label>
                        <input
                          id="c-name"
                          required
                          maxLength={100}
                          value={contactForm.name}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, name: e.target.value })
                          }
                          placeholder="Your name"
                        />
                      </div>
                      <div className="field">
                        <label className="mono" htmlFor="c-email">Email *</label>
                        <input
                          id="c-email"
                          type="email"
                          required
                          maxLength={160}
                          value={contactForm.email}
                          onChange={(e) =>
                            setContactForm({ ...contactForm, email: e.target.value })
                          }
                          placeholder="you@example.com"
                        />
                      </div>
                    </div>

                    <div className="field">
                      <label className="mono" htmlFor="c-topic">Topic</label>
                      <select
                        id="c-topic"
                        value={contactForm.topic}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, topic: e.target.value })
                        }
                      >
                        {INQUIRY_TOPICS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field">
                      <label className="mono" htmlFor="c-msg">Message *</label>
                      <textarea
                        id="c-msg"
                        required
                        minLength={10}
                        maxLength={2500}
                        value={contactForm.message}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, message: e.target.value })
                        }
                        placeholder="Share what you're working on, a role, or a quick hello..."
                      />
                    </div>

                    {/* Honeypot */}
                    <div className="sr-only" aria-hidden="true">
                      <label htmlFor="c-website">Leave empty</label>
                      <input
                        id="c-website"
                        tabIndex={-1}
                        autoComplete="off"
                        value={contactForm.website}
                        onChange={(e) =>
                          setContactForm({ ...contactForm, website: e.target.value })
                        }
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submitting}
                      id="contact-submit-btn"
                    >
                      {submitting ? 'Sending...' : 'Send Note'} <Send size={15} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <div className="container colophon-inner mono">
          <span>© {new Date().getFullYear()} {profile.fullName} · Chromepet, Chennai</span>
          <div className="colophon-links">
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => openStudio('projects')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                font: 'inherit',
                color: 'inherit',
                cursor: 'pointer',
              }}
            >
              Owner Studio
            </button>
          </div>
        </div>
      </footer>

      <ProjectDrawer
        project={selectedProject}
        isOwner={isOwner}
        onClose={() => setSelectedProject(null)}
        onEdit={(proj) => openStudio('projects', proj)}
        onToast={showToast}
      />

      <ResumeDrawer
        open={resumeOpen}
        profile={profile}
        projects={projects}
        courses={courses}
        onClose={() => setResumeOpen(false)}
      />

      <StudioDrawer
        open={studioOpen}
        initialTab={studioTab}
        user={user}
        profile={profile}
        projects={projects}
        courses={courses}
        inquiries={inquiries}
        editingProjectInit={editingProjectInit}
        onClose={() => {
          setStudioOpen(false);
          setEditingProjectInit(null);
        }}
        onToast={showToast}
      />

      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        projects={visibleProjects}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'paper' ? 'dark' : 'paper'))}
        onOpenProject={(proj) => setSelectedProject(proj)}
        onOpenResume={() => setResumeOpen(true)}
        onOpenStudio={() => openStudio(unreadCount > 0 ? 'inbox' : 'projects')}
        onCopyEmail={handleCopyEmail}
      />

      <button
        type="button"
        className={`back-to-top no-print ${scrolled ? 'visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        id="back-to-top-btn"
      >
        <ArrowUp size={18} />
      </button>

      {toastMsg && (
        <div className="toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}
    </>
  );
}
