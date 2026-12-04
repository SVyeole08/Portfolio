# Sarvadnya Yeole : Portfolio

A modular full-stack developer portfolio built with **Next.js, TypeScript, and Tailwind CSS** on the frontend, paired with a **FastAPI** backend that proxies GitHub GraphQL and REST requests so API tokens stay server-side.

---

## Tech Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, Motion (`motion`), Lucide Icons
- **Backend:** Python 3.13, FastAPI, Uvicorn, HTTPX, Pydantic Settings
- **Containerization:** Docker & Docker Compose

---

## Project Structure

```text
Portfolio/
├── backend/
│   ├── app/
│   │   ├── config.py          # Environment settings (GITHUB_TOKEN, CORS_ORIGINS)
│   │   └── main.py            # FastAPI routes (/api/health, /api/github/*)
│   ├── .env.example
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── public/
│   │   ├── profile.jpg        # Profile photo
│   │   └── resume.pdf         # Downloadable resume
│   ├── src/
│   │   ├── app/
│   │   │   ├── globals.css    # Theme tokens, typography, and heatmap levels
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── components/
│   │   │   ├── GitHubHeatmap.tsx
│   │   │   ├── Navbar.tsx
│   │   │   ├── ProjectCard.tsx
│   │   │   └── Reveal.tsx
│   │   └── data/
│   │       └── portfolio.ts   # Centralized portfolio copy, links, skills, projects
│   ├── .env.example
│   ├── Dockerfile
│   └── package.json
└── docker-compose.yml
```

---

## Environment Variables

### Backend (`backend/.env`)

Copy `backend/.env.example` to `backend/.env`:

| Variable       | Description                                                        | Default                 |
| -------------- | ------------------------------------------------------------------ | ----------------------- |
| `GITHUB_TOKEN` | GitHub personal access token used for GraphQL contribution queries | `""`                    |
| `CORS_ORIGINS` | Comma-separated list of allowed frontend origins                   | `http://localhost:3000` |

### Frontend (`frontend/.env.local`)

Copy `frontend/.env.example` to `frontend/.env.local`:

| Variable              | Description                     | Default                 |
| --------------------- | ------------------------------- | ----------------------- |
| `NEXT_PUBLIC_API_URL` | Base URL of the FastAPI backend | `http://localhost:8000` |

> **Note:** If `GITHUB_TOKEN` is omitted or the backend is offline, the rest of the portfolio still works normally and the GitHub heatmap section displays an unavailable notice rather than fabricated data.

---

## Running the Project

### Option 1: Docker Compose (Recommended)

1. Ensure `backend/.env` exists (Docker Compose loads it via `env_file`):

   ```bash
   cp backend/.env.example backend/.env
   ```

   Add your `GITHUB_TOKEN` in `backend/.env` if you want live GitHub contribution data.

2. Build and start both services:

   ```bash
   docker compose up --build
   ```

3. Open:
   - Frontend: `http://localhost:3000`
   - Backend API / Docs: `http://localhost:8000/docs`

---

### Option 2: Run Locally (Without Docker)

Run the **backend** and **frontend** in separate terminals.

#### 1. Backend (FastAPI)

**Linux / macOS:**

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```

**Windows (PowerShell):**

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
uvicorn app.main:app --reload --port 8000
```

#### 2. Frontend (Next.js)

**Linux / macOS:**

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

**Windows (PowerShell):**

```powershell
cd frontend
npm install
Copy-Item .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Available Scripts & API Endpoints

### Frontend Scripts (`frontend/`)

- `npm run dev` : Start the Next.js development server
- `npm run build` : Build the production bundle
- `npm run start` : Start the production server
- `npm run lint` : Run Next.js linting

### Backend Endpoints (`backend/`)

- `GET /api/health` : Health check (`{"status": "ok"}`)
- `GET /api/github/repos?username=SVyeole08&limit=4` : Fetch recently updated public repositories (`limit` 1–10)
- `GET /api/github/contributions?username=SVyeole08` : Fetch the 1-year contribution calendar via GitHub GraphQL (requires `GITHUB_TOKEN`)

---

## Customization

The project separates data from UI components so most updates do not require editing JSX:

- **Portfolio content:** Edit `frontend/src/data/portfolio.ts` (`siteConfig`, `about`, `education`, `skills`, `projects`, `learningNow`).
- **Assets:** Replace `frontend/public/profile.jpg` and `frontend/public/resume.pdf`.
- **Visual design:** Edit `frontend/src/app/globals.css` for theme colors, card styles, typography, spacing, and heatmap color levels.
- **GitHub username:** Update `USERNAME` (`"SVyeole08"`) and the profile link in `frontend/src/components/GitHubHeatmap.tsx` (and `siteConfig.github` in `frontend/src/data/portfolio.ts`).

---

## Deployment

Recommended split deployment:

- **Frontend → Vercel**
  - Root directory: `frontend`
  - Set `NEXT_PUBLIC_API_URL` to your deployed backend URL
- **Backend → Render or Railway**
  - Root directory: `backend`
  - Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
  - Set `GITHUB_TOKEN` (kept server-side only) and `CORS_ORIGINS` (e.g., your Vercel domain)
