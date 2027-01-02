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

export const FISH_COLLECTOR_DETAILS = {
  id: 'fish-collector',
  subtitle: '2D Underwater Game',
  projectType: 'Game Development',
  technology: 'Scratch',
  course: 'Harvard CS50x 2026 · Week 0 Problem Set',
  status: 'Completed',
  categoryLabel: 'Game Development / Problem Solving',
  placeholderUrlNote: 'Linked to rianfrankklin/CS50x/week-0-problem-set',
  scratchProjectUrl: 'https://github.com/rianfrankklin/CS50x/tree/main/week-0-problem-set',
  keyFeatures: [
    {
      title: 'Player Movement',
      detail: 'Control the cat character underwater using the arrow keys.',
    },
    {
      title: 'Collectibles & Scoring',
      detail: 'Collect fish to increase the live score counter.',
    },
    {
      title: 'Enemy AI',
      detail: 'The enemy crab continuously chases the player across the stage.',
    },
    {
      title: 'Winning Condition',
      detail: 'Collect 10 fish to trigger the victory screen.',
    },
    {
      title: 'Game Over Mechanism',
      detail: 'Collision with the crab triggers the Game Over screen.',
    },
    {
      title: 'Restart Functionality',
      detail: 'Press the R key to restart cleanly from any ending state.',
    },
    {
      title: 'Game State Management',
      detail: 'Gameplay freezes immediately when the player wins or loses.',
    },
    {
      title: 'Boundary Detection',
      detail: 'Restricts player movement to stage bounds so sprites stay inside the playable area.',
    },
    {
      title: 'Sprite Reset',
      detail: 'Resets player, fish, crab, and score back to initial positions on restart.',
    },
  ],
  gameScreens: [
    {
      index: '01',
      name: 'Start Screen',
      caption: 'Displays the game title, instructions, and objective.',
      image: '/images/fish-collector/start-screen.png',
      alt: 'Fish Collector start screen showing title, instructions, and START button',
    },
    {
      index: '02',
      name: 'Gameplay Screen',
      caption: 'Main underwater environment where the player collects fish and avoids the crab.',
      image: '/images/fish-collector/gameplay-screen.png',
      alt: 'Fish Collector gameplay with cat character, chasing crab, clownfish, and live score 3',
    },
    {
      index: '03',
      name: 'Victory Screen',
      caption: 'Appears when the player collects 10 fish.',
      image: '/images/fish-collector/victory-screen.png',
      alt: 'Fish Collector victory screen displaying YOU WIN with score 10',
    },
    {
      index: '04',
      name: 'Game Over Screen',
      caption: 'Appears when the crab catches the player.',
      image: '/images/fish-collector/game-over-screen.png',
      alt: 'Fish Collector game over screen displaying GAME OVER and Enter R to restart',
    },
  ],
  skillsDemonstrated: [
    'Logical thinking & problem-solving',
    'Event-driven programming',
    'Conditional statements',
    'Loops & sprite control',
    'Collision detection',
    'Variables & score management',
    'Game state management',
    'Debugging & testing',
  ],
  developmentHighlights:
    'During development, I implemented and debugged several gameplay mechanics, including sprite boundary restrictions, enemy movement, collision detection, score resetting, and restart functionality. Special attention was given to ensuring that sprites stop moving after a game-ending condition and that restarting correctly restores the initial game state.',
  outcome:
    'Successfully developed a playable 2D arcade game with multiple game states, scoring mechanics, enemy behaviour, and restart functionality. This project strengthened my understanding of programming fundamentals and logical problem-solving.',
};

export const ELSEWHERE_DETAILS = {
  id: 'elsewhere',
  subtitle: 'Slow Travel Discovery & Getaway Planner',
  projectType: 'Web Application',
  technology: 'Vanilla HTML, CSS & JS',
  liveUrl: 'https://rianfrankklin.github.io/elsewhere-travel-planner/',
  repoUrl: 'https://github.com/rianfrankklin/elsewhere-travel-planner',
  status: 'Live on GitHub Pages',
  destinations: [
    'Vernazza · Italy',
    'Kyoto · Japan',
    'Lofoten · Norway',
    'Azenhas do Mar · Portugal',
    'Copenhagen · Denmark',
    'Milos · Greece',
    'Hampi · India',
    'Oaxaca · Mexico',
  ],
  modules: [
    {
      title: 'Curated Destination Guides',
      detail: '8 places with coordinates, pace, budget tier, highlights, getting-around tips, and local notes inside an editorial modal.',
    },
    {
      title: 'Day-by-Day Itinerary Builder',
      detail: 'Add or remove up to 14 days, assign stops to Morning, Midday, Afternoon, or Evening, and send guides directly from the modal.',
    },
    {
      title: 'Smart Packing Checklist',
      detail: 'Categorized Essentials, Clothing, and Slow Travel items with live progress bar, custom additions, and one-click check reset.',
    },
    {
      title: 'Travel Budget Estimator',
      detail: 'Multi-currency calculator (INR, USD, EUR) with Stay, Food, Transit, and Experiences breakdown plus per-person and per-day totals.',
    },
    {
      title: 'Essays & Field Notes Journal',
      detail: 'Three slow-travel essays paired with a timestamped personal travel log saved locally in the browser.',
    },
    {
      title: 'Evening Mode & JSON Export',
      detail: 'Persistent Paper / Evening reading theme toggle and one-click JSON snapshot download of the entire trip plan.',
    },
  ],
  storageKeys: [
    'elsewhere:saved:v1',
    'elsewhere:trip:v1',
    'elsewhere:itinerary:v1',
    'elsewhere:packing:v1',
    'elsewhere:budget:v1',
    'elsewhere:notes:v1',
    'elsewhere:theme:v1',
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
  {
    id: 'fish-collector',
    title: 'Fish Collector',
    summary:
      '2D underwater arcade game built in Scratch as the Harvard CS50x 2026 Week 0 Problem Set — guide a cat to collect 10 fish while evading a chasing crab.',
    description:
      "Fish Collector is a 2D underwater-themed arcade game developed using Scratch as the Week 0 Problem Set for Harvard's CS50x 2026 course. The player controls a cat character swimming underwater and must collect fish while avoiding an enemy crab that chases the player. The objective is to collect 10 fish to win the game without getting caught by the crab.\n\nDevelopment Highlights:\nDuring development, I implemented and debugged several gameplay mechanics, including sprite boundary restrictions, enemy movement, collision detection, score resetting, and restart functionality. Special attention was given to ensuring that sprites stop moving after a game-ending condition and that restarting correctly restores the initial game state.\n\nProject Outcome:\nSuccessfully developed a playable 2D arcade game with multiple game states, scoring mechanics, enemy behaviour, and restart functionality. This project strengthened my understanding of programming fundamentals and logical problem-solving.",
    category: 'Game Dev',
    year: '2026',
    role: 'Creator & Developer · CS50x Week 0',
    stack: ['Scratch', 'Event-Driven Logic', 'Collision Detection', 'Game States'],
    repoUrl: 'https://github.com/rianfrankklin/CS50x/tree/main/week-0-problem-set',
    liveUrl: '',
    featured: true,
    isPublished: true,
    order: 2,
  },
  {
    id: 'judgeit',
    title: 'JudgeIt',
    summary:
      'Role-based Java & Spring Boot coding assessment platform for classroom practice — 5-member team project; contributed the User Management module.',
    description:
      "JudgeIt is a collaborative 5-member team project building a role-based coding assessment and explainable grading platform for classroom programming practice.\n\nPlatform Roles:\n• Students: Register and log in securely, view assigned and completed tasks, submit code, and review results, submission history, and leaderboards.\n• Teachers: Create, edit, delete, and assign programming problems, and review student submissions.\n• Administrators: Register teacher accounts and manage their login credentials.\n\nMy Contribution:\nCompleted the User Management module (PR #1, branch rian-user-management — \"Complete user management\", commits edb0eff and ab8ba04).\n\nTech Stack:\nJava 21, Spring Boot, Spring MVC, Spring Data JPA, Maven, Thymeleaf, HTML, MySQL, Jakarta Bean Validation, BCrypt password hashing, and role-based authorization.\n\nRepository hosted on teammate sabareeshwaran1302's GitHub account with full team contribution history preserved.",
    category: 'Web',
    year: '2026',
    role: 'Team Contributor (5-Member Team) · User Management',
    stack: [
      'Java 21',
      'Spring Boot',
      'Spring MVC',
      'Spring Data JPA',
      'Thymeleaf',
      'MySQL',
      'BCrypt',
      'Maven',
    ],
    repoUrl: 'https://github.com/sabareeshwaran1302/JudgeIt',
    liveUrl: '',
    featured: true,
    isPublished: true,
    order: 3,
  },
  {
    id: 'elsewhere',
    title: 'Elsewhere',
    summary:
      'Editorial slow-travel discovery & getaway planner with 8 curated guides, day-by-day itinerary builder, packing checklist, multi-currency budget estimator, field notes journal, and JSON export.',
    description:
      'Elsewhere is a zero-dependency, responsive travel planner built with semantic HTML, CSS custom properties, and vanilla JavaScript — designed around calm editorial typography (Playfair Display & DM Sans) with both Paper light and Evening dark reading modes.\n\nHighlights:\n• 8 curated destinations (Vernazza, Kyoto, Lofoten, Azenhas do Mar, Copenhagen, Milos, Hampi, and Oaxaca) with mood filtering, search shortcut (/), sorting, and detailed guide modals.\n• Full client-side planning workbench persisted in localStorage: day-by-day itinerary builder (up to 14 days), categorized packing checklist with progress bar, INR/USD/EUR budget estimator with segmented cost breakdown, slow-travel essays, personal field notes journal, and one-click JSON export.\n• Deployed automatically via GitHub Actions to GitHub Pages (with features.js bundled cleanly in the static artifact).',
    category: 'Web',
    year: '2027',
    role: 'Solo Developer',
    stack: ['HTML', 'CSS', 'JavaScript', 'localStorage', 'GitHub Pages'],
    repoUrl: 'https://github.com/rianfrankklin/elsewhere-travel-planner',
    liveUrl: 'https://rianfrankklin.github.io/elsewhere-travel-planner/',
    featured: true,
    isPublished: true,
    order: 4,
  },
];

export const PROJECT_CATEGORIES = ['All', 'Web', 'Game Dev', 'Systems', 'ML / Data', 'Tools'];

export const COURSE_KINDS = ['Course', 'Certification', 'Workshop', 'Specialization'];

export const INQUIRY_TOPICS = [
  'Collaboration',
  'Internship / Role',
  'Project Feedback',
  'General Note',
];
