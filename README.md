# Mohammed Aasif — Portfolio

Personal full-stack portfolio built with React, Vite, Node.js, Express, and MongoDB Atlas. Includes interactive 3D visuals, an in-browser PDF resume viewer, direct WhatsApp contact, and a live feedback form backed by MongoDB.

**Live Demo:** https://aasif-dev-portfolio.vercel.app/  
**Backend API:** https://aasif-portfolio-backend.vercel.app

## Features

- **Pages & Routing:** About, Skills, Projects, Experience, Achievements, Contact, Resume, and Feedback using React Router
- **Interactive UI:** 3D physics-based ID card lanyard, animated Three.js grid background, and custom CSS styling with reduced-motion support
- **In-Browser Resume:** PDF preview and one-click download powered by `react-pdf`
- **Feedback System (MERN):** Star rating and structured review form stored in MongoDB Atlas with server-side validation and summary stats
- **Direct Contact:** Social links and a contact form that opens a pre-filled WhatsApp message
- **Responsive Layout:** Adapts across desktop and mobile screens

## Tech Stack

- **Frontend:** React, Vite, React Router, Three.js, Lucide React, `react-pdf`, CSS
- **Backend:** Node.js, Express, Mongoose, CORS, dotenv
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (separate frontend and backend projects)

## Folder Structure

```text
aasif-portfolio/
├── backend/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── config/         # MongoDB connection (with caching for Vercel)
│       ├── controllers/    # Feedback create & summary handlers
│       ├── models/         # Mongoose Feedback schema
│       ├── routes/         # Express routes
│       ├── validators/     # Request payload validation
│       ├── app.js          # Express app (Vercel entry point)
│       └── server.js       # Local development server
├── frontend/
│   ├── .env.example
│   ├── package.json
│   ├── vercel.json         # SPA rewrite rules
│   ├── vite.config.js
│   └── src/
│       ├── app/            # App shell & router
│       ├── components/     # Layout & UI components
│       ├── features/       # Page sections and data files
│       └── styles/         # Global CSS and theme variables
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check (`{ "ok": true }`) |
| `POST` | `/api/feedback` | Validate and save a feedback submission |
| `GET` | `/api/feedback/summary` | Returns total feedback count and average rating |

## Local Development

### Prerequisites

- Node.js (LTS recommended)
- A MongoDB Atlas cluster (or local MongoDB URI)

### 1. Clone the repository

```bash
git clone [https://github.com/aasif-developer/aasif-portfolio.git](https://github.com/aasif-developer/aasif-portfolio.git)
cd aasif-portfolio
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (based on `.env.example`):

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/portfolio?retryWrites=true&w=majority
CLIENT_ORIGIN=http://localhost:5173
```

Start the API server:

```bash
npm run dev
```

### 3. Set up the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside `frontend/` (optional if `vite.config.js` proxies `/api` to `http://localhost:5000`):

```env
VITE_API_URL=http://localhost:5000
```

Start the dev server:

```bash
npm run dev
```

### Available Frontend Scripts

```bash
npm run dev      # Start Vite dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Deployment (Vercel)

Both apps are deployed as separate Vercel projects from this repository:

- **Backend project** (Root Directory: `backend`)
  - `MONGODB_URI` — MongoDB Atlas connection string (`Secret`)
  - `CLIENT_ORIGIN` — Live frontend URL with no trailing slash, e.g. `https://aasif-dev-portfolio.vercel.app`
- **Frontend project** (Root Directory: `frontend`)
  - `VITE_API_URL` — Live backend URL with no trailing slash or `/api`, e.g. `https://aasif-portfolio-backend.vercel.app` (`Config`)

Ensure MongoDB Atlas **Network Access** allows connections from your deployment environment, and keep `frontend/vercel.json` in place so nested routes reload without returning `404`.

## Contact

- **GitHub:** https://github.com/aasif-developer
- **LinkedIn:** https://www.linkedin.com/in/mohammed-aasif-dev
- **Email:** aasifmmd12345@gmail.com