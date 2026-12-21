# Aasif Portfolio — Project Summary

Generated for review by another AI. This summary reflects the repository at the time of inspection.

## 1. Repository and Folder Structure

### Root

```text
aasif-portfolio/
├── .github/
│   └── modernize/
│       └── .runtime/
│           └── agent-hooks/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── config/
│       │   └── db.js
│       ├── controllers/
│       │   └── feedbackController.js
│       ├── models/
│       │   └── Feedback.js
│       ├── routes/
│       │   └── feedbackRoutes.js
│       └── validators/
│           └── feedbackValidator.js
├── docs/
└── frontend/
    ├── .env.example
    ├── eslint.config.js
    ├── index.html
    ├── lanyard-registry.json
    ├── package-lock.json
    ├── package.json
    ├── src/
    └── vite.config.js
```

`node_modules`, `.git`, `dist` generated output, and binary assets are excluded from the detailed tree below.

### `frontend/src` — full source tree

```text
frontend/src/
├── main.jsx
├── app/
│   ├── App.jsx
│   └── router.jsx
├── assets/
│   └── images/
│       ├── react.svg
│       └── vite.svg
├── components/
│   ├── layout/
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── PageLayout.jsx
│   │   └── ScrollToTop.jsx
│   └── ui/
│       ├── Button.jsx
│       └── MeteorGridBackground.tsx
├── features/
│   ├── about/
│   │   ├── About.jsx
│   │   ├── Lanyard.css
│   │   ├── Lanyard.jsx
│   │   ├── QuickGlanceRibbon.jsx
│   │   ├── about.css
│   │   └── aboutData.js
│   ├── achievements/
│   │   ├── Achievements.jsx
│   │   ├── achievements.css
│   │   └── achievementsData.js
│   ├── contact/
│   │   ├── Contact.jsx
│   │   ├── contact.css
│   │   └── contactData.js
│   ├── experience/
│   │   ├── Experience.jsx
│   │   ├── experience.css
│   │   └── experienceData.js
│   ├── leadership/
│   │   ├── Leadership.jsx
│   │   ├── leadership.css
│   │   └── leadershipData.js
│   ├── projects/
│   │   ├── Projects.jsx
│   │   ├── projects.css
│   │   └── projectsData.js
│   ├── resume/
│   │   ├── Resume.jsx
│   │   ├── resume.css
│   │   └── resumeData.js
│   └── skills/
│       ├── Skills.jsx
│       ├── skills.css
│       └── skillsData.js
└── styles/
    ├── App.css
    └── index.css
```

There is no `src/data/` or `src/constants/` directory. Feature data is colocated in `src/features/*/*Data.js`.

### Root/backend configuration

- `frontend/package.json` / `package-lock.json`: frontend dependencies and scripts.
- `frontend/vite.config.js`: React plugin, host-enabled dev server, polling watch.
- `frontend/eslint.config.js`: ESLint flat config with recommended JS, React Hooks, and React Refresh rules.
- `frontend/vercel.json`: SPA rewrite from any path to `/index.html`.
- `frontend/index.html`: Vite entry document.
- `frontend/.env.example`: empty.
- `frontend/lanyard-registry.json`: shadcn registry metadata/content for the Lanyard component; its embedded CSS is not the source used by the current app.
- `backend/package.json`: empty file; no scripts or dependencies.
- `backend/.env.example`: empty.
- `backend/src`: Express/Mongoose feedback API skeleton.
- `README.md`: default React + Vite template text, not project-specific.
- `.gitignore`: ignores `node_modules`, `dist`, logs, and editor files.
- `.github/modernize`: modernization runtime metadata, unrelated to application deployment.

## 2. Tech Stack and Dependencies

### Frontend package

The frontend is an ES module package (`"type": "module"`).

**Runtime dependencies**

- `react` / `react-dom` `^19.3.1`
- `react-router-dom` `^7.18.7`
- `three` `^0.180.0`
- `lucide-react` `^1.89.0`
- `react-pdf` `^11.1.0`
- `gsap` `^3.15.1`

**Development dependencies**

- `vite` `^8.4.0` (lock currently resolves `8.4.2`)
- `@vitejs/plugin-react` `^6.3.0`
- `typescript` `^7.1.2`
- `@types/react`, `@types/react-dom`, `@types/three`
- ESLint 10 plus React Hooks and React Refresh plugins
- `globals`

**Scripts**

- `npm run dev` → `vite`
- `npm run build` → `vite build`
- `npm run lint` → `eslint .`
- `npm run preview` → `vite preview`

### Important dependency observations

- The project does **not** currently install Tailwind CSS or Framer Motion, despite both appearing in skills, project data, and experience data.
- `gsap` is installed but no source file imports it.
- `typescript` is installed, but only `MeteorGridBackground.tsx` is TypeScript/TSX; the rest is JavaScript/JSX.
- `react-pdf` is used for resume preview and PDF.js worker configuration.
- `three` powers both the Lanyard and MeteorGrid visual components.
- `lucide-react` supplies page icons.

### Build/lint/deploy configuration

- Vite uses `@vitejs/plugin-react`.
- Dev server binds to all hosts and uses polling at 1-second intervals.
- ESLint ignores `dist`; it applies recommended rules to JS/JSX and React Hooks/Refresh rules.
- Vercel is configured with a catch-all rewrite to `index.html`, which supports browser routing.
- No Netlify, Docker, CI workflow, or root deployment configuration is present.
- `frontend/dist` exists, but `dist` is ignored by `.gitignore`.

## 3. Architecture and Routing

### Entry and provider wiring

1. `main.jsx` creates the React root and renders `<RouterProvider>` inside `<React.StrictMode>`.
2. `router.jsx` creates a browser router.
3. The `/` route renders `App`.
4. `App` renders `PageLayout`, `ScrollToTop`, and `<Outlet />`.
5. `PageLayout` renders `Navbar`, the routed page inside `<main>`, and `Footer`.

### Routes

| Route | Page |
|---|---|
| `/` | `About` (index route) |
| `/projects` | `Projects` |
| `/skills` | `Skills` |
| `/experience` | `Experience` |
| `/achievements` | `Achievements` |
| `/contact` | `Contact` |
| `/resume` | `Resume` |

- Resume is reachable by direct URL and the Navbar Resume action, but is not listed among the main navigation links.
- `Leadership.jsx` exists but is not imported or routed.
- `createBrowserRouter` requires server rewrites for deep links; `vercel.json` provides the Vercel rewrite.

### Shared layout and UI

- `Navbar`: sticky translucent header, brand, main links, Feedback link, Resume action, same-page scroll handling, active route styling.
- `Footer`: quick links, GitHub/LinkedIn/email links, dynamic year, same-page scroll handling.
- `PageLayout`: common shell for all routed pages.
- `ScrollToTop`: smooth-scrolls to the top when the pathname changes.
- `Button`: reusable `<a>` or `<button>` component with primary/secondary-like variant classes.
- `MeteorGridBackground.tsx`: Three.js animated field with scan waves, meteors, bloom, parallax, click pulses, visibility throttling, and reduced-motion support.

### State and context

- No global React Context or Redux-style state exists.
- `Resume` owns loading/error/page-width state and uses `ResizeObserver`.
- `QuickGlanceRibbon` owns canvas URLs, reduced-motion state, navbar height, and DOM-based scroll animation state.
- `MeteorGridBackground` owns renderer lifecycle and external-store media-query state.
- `Lanyard` owns Three.js scene, physics, pointer interaction, and automatic flip state.

## 4. Feature-by-Feature Breakdown

### `src/features/about`

**Files**

- `About.jsx`
- `aboutData.js`
- `about.css`
- `Lanyard.jsx`
- `Lanyard.css`
- `QuickGlanceRibbon.jsx`

**Functionality**

- Home hero with greeting, name, role, description, and social links.
- Three.js `Lanyard` badge using `/frontpic.png` and `/backpic.png`, with drag/throw, sway, breeze, auto-flip, and a gold clasp/strap.
- `QuickGlanceRibbon` renders stat cards to canvas blobs, then drives a pinned scroll story: title → 3D helix ribbon → responsive grid.
- About introduction, journey paragraphs, education cards, approach cards, looking-ahead text, and projects CTA.
- Full-page `MeteorGrid` background with champagne/gold configuration.
- `Lanyard.css` exists but is not imported by `Lanyard.jsx`; the current component creates/sets its canvas styles directly.

### `src/features/achievements`

**Files**

- `Achievements.jsx`
- `achievements.css`
- `achievementsData.js`

**Functionality**

- Achievement cards with Lucide icons, categories, years, descriptions, and optional external details links.
- Leadership/campus involvement cards and two headline metrics.
- Gallery wall with event/category headings, image grids, lazy loading, and external image links.
- CTA to Contact.
- The gallery currently uses 18 `YOUR_CLOUDINARY_URL_*` placeholders.

### `src/features/contact`

**Files**

- `Contact.jsx`
- `contact.css`
- `contactData.js`

**Functionality**

- Contact hero and contact details for email, phone, location, GitHub, and LinkedIn.
- Required name/email/subject/message form.
- Submission creates a `mailto:` URL containing the form fields and redirects the browser.
- No API request or client-side success/error state is implemented.
- The backend feedback API is unrelated to this contact form.

### `src/features/experience`

**Files**

- `Experience.jsx`
- `experience.css`
- `experienceData.js`

**Functionality**

- Timeline cards with type, duration, role, organization, location, responsibilities, and technologies.
- Dynamic count of experience entries.
- CTA to Achievements.

### `src/features/leadership`

**Files**

- `Leadership.jsx`
- `leadership.css`
- `leadershipData.js`

**Functionality**

- Standalone leadership page with hero, three hard-coded metrics, four leadership cards, tags, and Contact CTA.
- It is not routed or linked from the current router.
- It duplicates some content already represented in the Achievements page.

### `src/features/projects`

**Files**

- `Projects.jsx`
- `projects.css`
- `projectsData.js`

**Functionality**

- Project cards with title/category, description, impact metrics, feature list, technology tags, live URL, and GitHub URL.
- Image links open the live/demo destination.
- A project with no `imageUrl` receives a “Project screenshot coming soon” placeholder.
- CTA to Experience.

### `src/features/resume`

**Files**

- `Resume.jsx`
- `resume.css`
- `resumeData.js`

**Functionality**

- PDF preview using `react-pdf` and `pdfjs-dist`.
- Responsive page width via `ResizeObserver`.
- Loading/error states, download link, and close/back navigation.
- PDF source is `/resume.pdf`.

### `src/features/skills`

**Files**

- `Skills.jsx`
- `skills.css`
- `skillsData.js`

**Functionality**

- Categorized skill cards, featured primary-focus styling, category count, and computer science foundations.
- CTA to Projects.

## 5. Data Files Summary

### `aboutData.js`

**Hero**

- `Mohammed Aasif`, role `Full Stack Developer`.
- Social links: GitHub, LinkedIn, Email.

**Quick highlights**

1. `220+` — Event Registrations — EXAGENT AI 2026
2. `2×` — Hackathon Finalist — DEVHOUSE 25 · NEXUS 2026
3. `10+` — Hackathons — Participation
4. `CSE` — Department Topper — Computer Science & Engineering
5. `50+` — Events Organized — Workshops and college events
6. `1,500+` — Event Audience — Handled across events

**Lanyard settings**

- Front `/frontpic.png`, back `/backpic.png`
- Portrait, glossy, cover fit, black card, gold metal, 0.7 size, center anchor
- Gravity/damping/elasticity/breeze/sway configuration
- Automatic flip every 4 seconds
- Interactive and intro enabled
- Bounds to `.hero`

**About content**

- Three journey paragraphs.
- Education:
  - B.E. CSE at CAHCET, 2023–2027, 8.9 CGPA, Department Topper.
  - HSC Computer Science at K.H. Matriculation Boys HSS, 91.2%, 547/600.
- Beyond: Continuous Learning, Problem Solving, Collaboration.
- Looking ahead: Full Stack Developer growth and backend engineering.
- Projects CTA.

### `achievementsData.js`

**Achievements**

1. DEVHOUSE 25 — Hackathon Finalist — 2025 — no details URL.
2. NEXUS 2026 — Top 25 of 111 teams — 2026 — LinkedIn details URL.
3. 10+ Hackathons — active participation — multiple years — no details URL.
4. SIH 2024 · 2025 · 2026 — cleared internal college round — 2024–2026 — LinkedIn details URL.

**Leadership highlights**

- `50+` Workshops & Events
- `1,500+` Event Audience

**Leadership cards**

1. Workshops & Events — Organizer & Coordinator — 50+
2. ACTOUTFEST — Event Host — 1,500+
3. MMES Innovation & Incubation Cell — TorchBearer — MIIC
4. Campus to Corporate — Volunteer — C3
5. Critical Thinking — Workshop Organizer — SGC

**Gallery events**

1. Critical Thinking Workshop — 3 placeholder photos
2. NEXUS 2026 — 3 placeholder photos
3. ACTOUTFEST — 3 placeholder photos
4. BUILD X AI — 3 placeholder photos
5. C3 Sprintathon — 3 placeholder photos
6. EXAGENT AI 2026 — 3 placeholder photos

All 18 image URLs are placeholder strings.

### `contactData.js`

- Email: `aasifmmd12345@gmail.com`
- Phone: `+91 9585270647`
- Location: `Melvisharam, Ranipet, Tamil Nadu`
- GitHub: `https://github.com/aasif-developer`
- LinkedIn: `https://linkedin.com/in/mohammed-aasif-dev`

### `experienceData.js`

1. **Administrator — Student Guidance Cell (SGC)**, CAHCET, May 2026–Present.
   - Built/deployed EXAGENT AI 2026 with React/Supabase/Vercel and 220+ registrations.
   - Maintained the SGC website and added sections/pages.
   - Technologies: React, Supabase, Vercel.
2. **Design & Development Intern — Azero Tech**, Vellore, June–July 2026.
   - Designed role-based dashboard/navigation in Figma.
   - Built React/Vite/Tailwind/React Router prototype.
   - Technologies: Figma, React, Vite, Tailwind CSS, React Router.
3. **Java Development Intern — TechnoHacks Solutions Pvt. Ltd.**, remote, May–June 2026.
   - Java recursion, strings, arrays, and file handling tasks.
   - Technology: Java.

### `leadershipData.js`

The standalone leadership page has four entries:

1. Workshops & Events — Organizer & Coordinator — 50+
2. ACTOUTFEST — Event Host — 1,500+ students
3. MMES Innovation & Incubation Cell — TorchBearer — MIIC
4. Campus to Corporate — Volunteer — C3

### `projectsData.js`

1. **REVIBE '26** — Event Management Platform
   - 200+ registrations, 13 events
   - Registration workflow, payment tracking, unique confirmations, role-based dashboards, Supabase
   - React, Vite, Tailwind CSS, Framer Motion, React Router, Supabase, PostgreSQL, Vercel
2. **SGC EXAGENT AI 2026** — Workshop Registration Platform
   - 220+ registrations
   - Team allocation, coordinator/admin dashboards, payment status, responsive Vercel deployment
   - React, Vite, Tailwind CSS, Framer Motion, React Router, Supabase, Vercel
3. **Food Products Search** — Backend REST API
   - Spring Boot/MySQL product search and retrieval
   - Java, Spring Boot, MySQL, Maven
4. **Fast & Foodious** — Canteen Ordering Application
   - Responsive ordering, pre-orders, Firebase data, real-time tracking, digital tokens
   - HTML, CSS, JavaScript, Firebase

### `resumeData.js`

- Title: `Mohammed Aasif - Resume`
- File: `/resume.pdf`
- Download name: `Mohammed-Aasif-Resume.pdf`

### `skillsData.js`

**Skill categories**

1. Backend Engineering — Java, Spring Boot, REST APIs, Maven
2. Frontend Development — React, JavaScript, HTML, CSS, Tailwind CSS, Vite, Framer Motion, React Router
3. Databases & Platforms — MySQL, PostgreSQL, Supabase, Firebase
4. Development Tools — Git, GitHub, VS Code, Figma, Vercel, Firebase Hosting

**Computer science foundations**

- Data Structures & Algorithms
- Object-Oriented Programming
- Database Management Systems
- Operating Systems
- Computer Networks

## 6. Styling and Design System

### Global theme

- Bright white/champagne-gold palette.
- Core variables:
  - Background `#fdfcf9`
  - Surface `#ffffff`
  - Soft surface `#f6f2ea`
  - Text `#5f594b`
  - Heading text `#26221b`
  - Accent `#b8955a`
  - Dark accent `#8f6f33`
  - Light accent `#d4b87a`
  - Borders `#ebe4d6` / `#d9cbb0`
- System font stack: `system-ui, "Segoe UI", Roboto, sans-serif`.
- No external font import or custom font file is used.
- Container width: `1200px`; navbar height: `76px` desktop / `70px` mobile.
- Light color scheme, optimized text rendering, focus-visible outline, custom thin scrollbar.

### Layout and responsiveness

- CSS uses flex/grid layouts, clamp-based spacing/type, and breakpoints around 1100/900/768/600/480/380/360px.
- Navbar wraps at medium widths and exposes a horizontally scrollable link row.
- Feature CSS has local variables and page-specific card/grid behavior.
- `index.css` and feature CSS include `prefers-reduced-motion` handling.
- The Lanyard and MeteorGrid components also detect reduced motion and render a still/minimal-motion state.

### Animation patterns

- CSS transitions for hover, focus, cards, links, and transforms.
- About CSS has orbit/rotation keyframes.
- `QuickGlanceRibbon` uses scroll progress, easing, canvas card generation, 3D CSS transforms, a helix, and a responsive grid.
- `Lanyard` uses a custom Three.js physics loop, breeze/sway, pointer dragging, and timed face flips.
- `MeteorGrid` uses Three.js scan waves, meteors, shield impacts, bloom, parallax, and optional click pulses.
- Reduced-motion styles disable or greatly shorten animations/transitions.

## 7. Current Status and Gaps

### Validation performed

- `npm run build` succeeds.
- Build emits a large-chunk warning; the main JS bundle is about 1.61 MB (466 KB gzip), largely due to Three.js/PDF.js-related dependencies.
- `npm run lint` fails with 4 errors and 1 warning:
  - `Lanyard.jsx`: ref value is updated during render.
  - `QuickGlanceRibbon.jsx`: synchronous state updates inside effects.
  - `QuickGlanceRibbon.jsx`: unused catch variable.
  - An unused ESLint-disable directive warning.
- The worktree currently reports `frontend/src/features/about/QuickGlanceRibbon.jsx` as modified.

### Broken/incomplete areas

- `Leadership.jsx` exists but is not routed or linked.
- Gallery data contains 18 `YOUR_CLOUDINARY_URL_*` placeholders, so gallery images are not real assets.
- Project data references external Cloudinary screenshots; those URLs are not local and are not verified here.
- Contact form uses `mailto:` only; it does not submit to the backend.
- The backend feedback API is not called by the frontend.
- `backend/package.json` is empty, so backend dependencies/scripts are absent.
- `backend/.env.example` is empty and `server.js` does not load dotenv, despite requiring `MONGODB_URI`.
- No backend CORS setup or frontend API integration exists.
- `frontend/.env.example` is empty.
- `Lanyard.css` is unused by the current component.
- `Leadership` duplicate data and page implementation may drift from Achievements leadership content.
- `gsap` is installed but unused.
- The `src/assets/images` files appear unused by the current application.
- `README.md` is still the default Vite template.
- No tests or test script are present.
- No CI workflow or Netlify deployment configuration is present.
- Vercel config exists only in `frontend`; no root-level deployment setup exists.

### Dependency/content mismatch

- Tailwind CSS and Framer Motion are named in the project/skills data and experience text, but neither package is in `frontend/package.json`.
- The current frontend styling is plain CSS.
- Project descriptions mention Supabase/PostgreSQL/Firebase, but these are content/data references rather than frontend package integrations in this repository.
