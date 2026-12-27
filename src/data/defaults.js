export const DEFAULT_PROFILE = {
  fullName: 'Rian Frankklin F',
  headline: 'Building software with clarity & quiet precision.',
  bio: "I'm a 2nd-year B.E. Computer Science & Engineering undergraduate at Madras Institute of Technology, Chromepet, Chennai. I care about understanding how systems work from first principles — translating classroom theory, late-night experiments, and real-world curiosity into clean, dependable software.",
  availability: 'Open to internships, research collaborations & student builds',
  location: 'Chromepet, Chennai · India',
  institution: 'Madras Institute of Technology, Anna University',
  program: 'B.E. Computer Science & Engineering · 2nd Year',
  email: 'rianfrankklin@gmail.com',
  githubUrl: 'https://github.com/rianfrankklin',
  linkedinUrl: 'https://www.linkedin.com/in/rian-frankklin-56a437379',
  showPhone: false,
  displayPhone: '',
  focusAreas: [
    'Data Structures & Algorithms',
    'Full-Stack Web Engineering',
    'Systems & Computer Science Fundamentals',
    'Database Design',
    'Clean UI Craft',
    'Open-Source Exploration',
  ],
};

export const DEFAULT_PROJECTS = [
  {
    id: 'studyforge',
    title: 'StudyForge',
    summary:
      'Browser-based study habit tracker to log focused sessions, track daily goals with a conic progress ring, and review 7-day consistency.',
    description:
      'Built to help students build better study habits with zero backend setup. StudyForge lets users log study sessions by subject, topic, date, and duration (0.25–24 hours), configure daily study goals (1–16 hours) visualized through a dynamic CSS conic-gradient progress ring, and inspect a rolling 7-day bar chart comparing daily focus time.\n\nAll session records, user greeting preferences, and daily goal targets persist locally in the browser via localStorage. Includes live searchable session history, one-click record deletion, and explicit HTML escaping (escapeText) before rendering user-entered subjects and topics.',
    category: 'Web',
    year: '2026',
    role: 'Solo Developer',
    stack: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    repoUrl: 'https://github.com/rianfrankklin/StudyForge',
    liveUrl: '',
    featured: true,
    isPublished: true,
    order: 1,
  },
];

export const PROJECT_CATEGORIES = ['All', 'Web', 'Systems', 'ML / Data', 'Tools'];

export const COURSE_KINDS = ['Course', 'Certification', 'Workshop', 'Specialization'];

export const INQUIRY_TOPICS = [
  'Collaboration',
  'Internship / Role',
  'Project Feedback',
  'General Note',
];
