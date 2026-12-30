# Rian Frankklin F — Portfolio

Personal portfolio website for **Rian Frankklin F** — 2nd-year B.E. Computer Science & Engineering undergraduate at **Madras Institute of Technology, Chromepet, Chennai**.

**Live Site:** https://rianfrankklin-portfolio-74328166454.asia-south1.run.app

## Projects Featured

1. **StudyForge** (`Web` · 2026) — Browser-based study habit tracker with daily goal ring, rolling 7-day bar chart, and localStorage persistence ([source](https://github.com/rianfrankklin/StudyForge)).
2. **Fish Collector – 2D Underwater Game** (`Game Dev` · Harvard CS50x 2026) — Scratch arcade game with dedicated spotlight section, screenshot placeholders, key features, and skills demonstrated.
3. **JudgeIt** (`Web` · 2026, 5-Member Team Project) — Role-based Java 21 / Spring Boot coding assessment platform; verified contribution to the User Management module via PR #1 ([team repo](https://github.com/sabareeshwaran1302/JudgeIt)).

## Features

- **Real-time 3D kinetic background (`src/components/KineticField.jsx`):** Full-viewport perspective topographic contour terrain and floating depth-sorted node network reacting to pointer movement and scroll depth.
- **Interactive 3D hero sculpture (`src/components/HeroSculpture3D.jsx`):** Drag to rotate with inertia across **Geodesic**, **Torus Knot**, and 4D **Tesseract** modes.
- **Procedural harmonic wave field (`src/components/WavePlate3D.jsx`):** Cursor-reactive 3D ribbon wave surface in the About section.
- **Editorial typography & themes:** `Instrument Serif`, `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` with **Archival Paper** (light) and **Drafting Room** (dark) modes.
- **Project Index, Spotlights & Case Sheets:** Filterable categories (`All`, `Web`, `Game Dev`, `Systems`, `ML / Data`, `Tools`), Index rows vs. Gallery Plates toggle, dedicated spotlights for `Fish Collector` and `JudgeIt`, and slide-over case-study drawer (`src/components/ProjectDrawer.jsx`).
- **DSA & LeetCode Practice Archive (`src/components/PracticeArchive.jsx`):** Filterable repository log indexing 22 C/C++ files from [`rianfrankklin/DSA`](https://github.com/rianfrankklin/DSA) and 2 solutions from [`rianfrankklin/Leetcode`](https://github.com/rianfrankklin/Leetcode).
- **Print-Ready CV / Resume Drawer (`src/components/ResumeDrawer.jsx`):** ATS-clean single-page print/PDF sheet synced directly with portfolio data and phone privacy settings.
- **Courses & Certifications Archive:** Structured transcript ledger ready for verified credentials.
- **Correspondence Desk (`POST /api/inquiries`):** Express API with field validation, honeypot spam protection, per-IP rate limiting, and Firestore persistence returning a confirmation reference receipt.
- **Owner Studio (`src/components/StudioDrawer.jsx`):** Google Sign-In protected workspace (owner-only) for managing projects, courses, bio/privacy settings (including optional public phone toggle), and reading visitor messages.
- **CI Workflow (`.github/workflows/ci.yml`):** Automated GitHub Actions workflow verifying `npm ci`, `npm run build`, and `node --check server.js` on pushes and pull requests to `main`.

## Project Structure

```text
├── .github/workflows/ci.yml       # Build & server syntax verification CI
├── index.html
├── server.js                      # Express static server + POST /api/inquiries
├── vite.config.js
├── package.json
├── firestore.rules                # Audited Firestore security rules (5/5)
├── firebase-blueprint.json        # Firestore collection schema blueprint
├── firebase-applet-config.json    # Firebase Web SDK public client config
├── .firebaserc
├── .gcloudignore
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── firebase.js
    ├── data/defaults.js
    ├── styles/index.css
    └── components/
        ├── KineticField.jsx
        ├── HeroSculpture3D.jsx
        ├── WavePlate3D.jsx
        ├── FishCollectorSpotlight.jsx
        ├── JudgeItSpotlight.jsx
        ├── PracticeArchive.jsx
        ├── SealStamp.jsx
        ├── ProjectDrawer.jsx
        ├── ResumeDrawer.jsx
        └── StudioDrawer.jsx
```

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

## Security Model

- `profile/main` is publicly readable (`list`/`delete` denied); `displayPhone` is enforced empty in `firestore.rules` unless `showPhone == true`.
- `projects` and `courses` are publicly readable only when `isPublished == true`; all mutations are restricted to the verified owner email (`rianfrankklin@gmail.com`).
- `inquiries` are created exclusively via `server.js` using the Firebase Admin SDK (`allow create: if false;` on clients) and can only be read, triaged, or deleted by the verified owner.
