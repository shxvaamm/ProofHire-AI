# ProofHire AI — Hire by Proof-of-Work, Not Resume Buzzwords

**ProofHire AI** is an AI-powered engineering talent evaluation platform inspired by **Kello** ($3.71M Seed, Dec 2026). Traditional keyword-based recruiting fails to identify true engineering talent when candidates have strong proof-of-work in code repositories rather than buzzword-heavy resumes. ProofHire AI scans a candidate's public GitHub repositories and uploaded PDF/DOCX resumes against a Job Description using **Google Gemini 3.5 Flash Lite**, delivering explainable match scores, verified skill matrices, and repo-grounded interview questions.

---

## Features
- **Recruiter Authentication:** Email/Password sign-up & login powered by Supabase Auth (JWT).
- **Job Pipeline Management:** Create, view, edit, and delete job descriptions with candidate counts.
- **GitHub Proof-of-Work Scanner:** Fetches public profile, top non-fork repositories, languages, and stars via GitHub REST API.
- **PDF & DOCX Resume Parsing:** Secure in-memory upload (`multer`, 5 MB limit) with text extraction (`pdf-parse`, `mammoth`).
- **Live Gemini AI Evaluation:** Structured JSON evaluation validated with Zod (`overall_score`, `skills_score`, `experience_score`, `education_score`, `matched_skills`, `missing_skills`, `strengths`, `weaknesses`, `interview_questions`, `recommendation`) + human-review decision-support notice.
- **Responsive SaaS UI:** Mobile-first React + Tailwind CSS dashboard with Light/Dark mode, toast notifications, and slide-over Evaluation Drawer.

---

## Architecture

```text
[React + Vite + Tailwind CSS (Vercel)]
        │  HTTPS / REST + Bearer JWT
        ▼
[Node.js + Express + TypeScript (Render)]
   ├──► [GitHub REST API v3] (Public profiles & top repositories)
   ├──► [Google Gemini API (@google/genai — gemini-3.5-flash-lite)]
   └──► [Supabase (PostgreSQL + Auth + RLS)]
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full system design.

---

## Technology Stack
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons
- **Backend:** Node.js, Express, TypeScript, Zod, Multer, `pdf-parse`, `mammoth`
- **Database & Auth:** Supabase PostgreSQL + Supabase Auth (JWT + Row Level Security)
- **AI:** Google Gemini API (`@google/genai`, `gemini-3.5-flash-lite`)

---

## Supabase Database Setup
1. Create a project at [supabase.com](https://supabase.com).
2. Run [backend/supabase/migrations/001_initial_schema.sql](./backend/supabase/migrations/001_initial_schema.sql) in the **Supabase SQL Editor**.
3. Grant `service_role` table permissions (see [DATABASE_SETUP.md](./DATABASE_SETUP.md)).

---

## Local Installation

### 1. Backend
```bash
cd backend
cp .env.example .env
# Fill in SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, GEMINI_API_KEY
npm install
npm run dev
```

### 2. Frontend
```bash
cd frontend
cp .env.example .env
# Fill in VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, VITE_API_URL
npm install
npm run dev
```

---

## Environment Variables
- **Backend (`backend/.env`):** `PORT`, `NODE_ENV`, `CORS_ORIGIN`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `GITHUB_TOKEN` (optional).
- **Frontend (`frontend/.env`):** `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

---

## API Documentation
See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for all endpoints (`/health`, `/api/jobs`, `/api/candidates`, `/api/evaluations`, `/api/ai/*`).

---

## Deployment
- **Frontend (Vercel):** Root directory `frontend`, build command `npm run build`, output `dist`, set `VITE_*` env vars.
- **Backend (Render):** Root directory `backend`, build command `npm install && npm run build`, start command `npm start`, set backend env vars.

---

## Future Scope
- Automated GitHub README & commit-history deep analysis.
- Side-by-side candidate comparison matrix & CSV/PDF export.
- Webhook notifications for new candidate evaluations.

---

## Open-Source References & License
- Inspired by [Kello](https://peepalsglobal.com) and open-source projects such as `srbhr/Resume-Matcher` (Apache 2.0) and `Akhilesh664/AI_ResumeMatcher` (MIT).
- Licensed under the **MIT License**.
