# Rian Frankklin F — Portfolio

Personal portfolio website for **Rian Frankklin F** — 2nd-year B.E. Computer Science & Engineering undergraduate at **Madras Institute of Technology, Chromepet, Chennai**.

**Live Site:** https://rianfrankklin-portfolio-74328166454.asia-south1.run.app

## Features

- **Real-time 3D kinetic background (`src/components/KineticField.jsx`):** Full-viewport perspective topographic contour terrain and floating depth-sorted node network reacting to pointer movement and scroll depth.
- **Interactive 3D hero sculpture (`src/components/HeroSculpture3D.jsx`):** Drag to rotate with inertia across three switchable mathematical geometries:
  - **Geodesic** — nested icosahedron with counter-rotating inner octahedron and orbital rings
  - **Torus Knot** — trefoil `(3, 2)` knot with a traveling accent pulse
  - **Tesseract** — 4D hypercube rotated in `XW`/`YZ` planes and projected down to 3D → 2D
- **Procedural harmonic wave field (`src/components/WavePlate3D.jsx`):** Cursor-reactive 3D ribbon wave surface in the About section.
- **Editorial typography & themes:** `Instrument Serif`, `Space Grotesk`, `Plus Jakarta Sans`, and `JetBrains Mono` with **Archival Paper** (light) and **Drafting Room** (dark) modes.
- **Project Index & Case Sheets:** Filterable categories (`All`, `Web`, `Systems`, `ML / Data`, `Tools`), Index rows vs. Gallery Plates toggle, and slide-over case-study drawer (`src/components/ProjectDrawer.jsx`).
- **Courses & Certifications Archive:** Structured transcript ledger ready for verified credentials.
- **Correspondence Desk (`POST /api/inquiries`):** Express API with field validation, honeypot spam protection, per-IP rate limiting, and Firestore persistence returning a confirmation reference receipt.
- **Owner Studio (`src/components/StudioDrawer.jsx`):** Google Sign-In protected workspace (owner-only) for managing projects, courses, bio/privacy settings (including optional public phone toggle), and reading visitor messages.

## Project Structure

```text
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
        ├── SealStamp.jsx
        ├── ProjectDrawer.jsx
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
