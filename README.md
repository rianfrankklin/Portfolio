# Rian Frankklin F — Portfolio

Personal portfolio website for **Rian Frankklin F** — 2nd-year B.E. Computer Science & Engineering undergraduate at **Madras Institute of Technology, Chromepet, Chennai**.

**Live Site:** https://rianfrankklin-portfolio-74328166454.asia-south1.run.app

## Projects Featured

1. **StudyForge** (`Web` · 2026) — Browser-based study habit tracker with daily goal ring, rolling 7-day bar chart, and localStorage persistence ([source](https://github.com/rianfrankklin/StudyForge)).
2. **Fish Collector – 2D Underwater Game** (`Game Dev` · Harvard CS50x 2026 Week 0 Problem Set) — Scratch arcade game with dedicated spotlight section, real Scratch screenshots (Start, Gameplay, Victory, Game Over) with click-to-enlarge lightbox, key features, and skills demonstrated ([CS50x copy](https://github.com/rianfrankklin/CS50x/tree/main/week-0-problem-set)).
3. **JudgeIt** (`Web` · 2026, 5-Member Team Project) — Role-based Java 21 / Spring Boot coding assessment platform; verified contribution to the User Management module via PR #1 ([team repo](https://github.com/sabareeshwaran1302/JudgeIt)).
4. **Elsewhere** (`Web` · 2027) — Editorial slow-travel discovery & getaway planner with 8 curated guides, day-by-day itinerary builder, smart packing checklist, multi-currency budget estimator, slow-travel essays, personal field notes journal, Evening reading mode, and JSON export ([live demo](https://rianfrankklin.github.io/elsewhere-travel-planner/) · [source](https://github.com/rianfrankklin/elsewhere-travel-planner)).

## Key Features

- **Obsidian Drafting Room + Archival Paper Dual Theme:** Deep carbon-dark default paired with Madras terracotta, warm amber brass, and pine emerald accents — plus a crisp light-paper reading toggle.
- **Sora + Instrument Serif + JetBrains Mono Typography** with a floating glassmorphic pill navbar, active section underline tracking, scroll-progress hairline, and back-to-top button.
- **Interactive 3D Kinetic Backdrop & Hero Sculpture:** Full-viewport topographic contour terrain (`KineticField.jsx`), drag-to-orbit / click-to-pulse 3D geometry switcher (`Geodesic`, `Torus Knot`, 4D `Tesseract` in `HeroSculpture3D.jsx`), and cursor-reactive harmonic wave field (`WavePlate3D.jsx`).
- **Command Palette (`Ctrl+K` / `⌘K`):** Keyboard-navigable quick jumper (`CommandPalette.jsx`) for sections (including the Elsewhere spotlight), project case sheets, resume, email copy, theme toggle, and Owner Studio.
- **Coded Project Card Previews (`ProjectCardVisual.jsx`):** Bespoke visual headers for `StudyForge`, `Fish Collector`, `JudgeIt`, and `Elsewhere` inside a balanced 2×2 grid (with Index row toggle, dedicated spotlight cards, and slide-over Case Sheet drawer).
- **Interactive Engineering Lab (`EngineeringLab.jsx`):** 4 live browser-computed mini demos distilled directly from real projects — `StudyForge` goal ring calculator, `JudgeIt` RBAC route simulator, `Fish Collector` state machine playground, and `Elsewhere` multi-currency budget estimator.
- **Orbital Skills Constellation (`SkillsOrbit.jsx`):** Category-switched concentric orbital map across real languages, web/backend stack, CS core, and tools (zero arbitrary percentage bars).
- **Print-Ready CV / Resume Drawer (`ResumeDrawer.jsx`):** ATS-clean PDF print view synced with live portfolio data and phone privacy settings.
- **Correspondence Desk (`POST /api/inquiries`) & Owner Studio (`StudioDrawer.jsx`):** Validated contact form backed by Firestore Admin SDK, plus Google Sign-In protected Studio CMS for managing projects, courses, privacy settings, and visitor messages.
- **CI Workflow (`.github/workflows/ci.yml`):** Automated GitHub Actions check running `npm ci`, `npm run build`, and `node --check server.js`.

## Local Development

```bash
npm install
npm run dev      # Frontend dev server on http://localhost:5173
```

To build and run the production server locally:

```bash
npm run build
npm start        # Serves dist/ and /api on http://localhost:8080
```
