# ProofHire AI — System Architecture

## 1. High-Level Architecture

**ProofHire AI** is a full-stack AI-powered Proof-of-Work Talent Evaluator built for a one-day deadline.

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    FRONTEND (Vercel)                                    │
│  React 18 + Vite + Tailwind CSS (Mobile-First Responsive UI)            │
│  - Supabase JS Client (Auth: JWT Session)                               │
│  - Axios / Fetch API Client (Bearer JWT → Express Backend)              │
└───────────────────────────────┬─────────────────────────────────────────┘
                                │ HTTPS / REST + Bearer JWT
                                ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                    BACKEND (Render)                                     │
│  Node.js + Express.js                                                   │
│  - Auth Middleware (Verify Supabase JWT)                                │
│  - Zod Input Validation + Global Error Handler                          │
│  - GitHub Service (GitHub REST API v3)                                  │
│  - AI Service (@google/genai — gemini-2.5-flash)                        │
└──────────┬────────────────────┬─────────────────────────┬───────────────┘
           │                    │                         │
           ▼                    ▼                         ▼
┌──────────────────┐  ┌──────────────────┐    ┌──────────────────────────┐
│  Supabase        │  │  GitHub REST API │    │  Google Gemini API       │
│  PostgreSQL +    │  │  Public Profiles │    │  gemini-2.5-flash        │
│  Auth + RLS      │  │  Repos & READMEs │    │  Structured JSON Output  │
└──────────────────┘  └──────────────────┘    └──────────────────────────┘
```

---

## 2. Repository & Folder Structure

```text
assignment-8/
├── frontend/                   # React + Vite + Tailwind CSS (Deploy to Vercel)
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   └── ProtectedRoute.tsx
│   │   │   ├── jobs/
│   │   │   │   ├── JobCard.tsx
│   │   │   │   └── CreateJobModal.tsx
│   │   │   └── candidates/
│   │   │       ├── AddCandidateModal.tsx
│   │   │       ├── CandidateTable.tsx
│   │   │       ├── EvaluationDrawer.tsx
│   │   │       └── ScoreBadge.tsx
│   │   ├── context/
│   │   │   └── AuthContext.tsx
│   │   ├── lib/
│   │   │   ├── supabase.ts
│   │   │   └── api.ts
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx
│   │   │   ├── LoginPage.tsx
│   │   │   ├── DashboardPage.tsx
│   │   │   └── JobDetailPage.tsx
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── tailwind.config.js
│   └── package.json
├── backend/                    # Node.js + Express (Deploy to Render)
│   ├── src/
│   │   ├── config/
│   │   │   ├── env.ts          # Zod-validated environment variables
│   │   │   └── supabase.ts     # Supabase Admin / Service client
│   │   ├── middleware/
│   │   │   ├── auth.ts         # Verify Supabase JWT
│   │   │   ├── validate.ts     # Zod request validation
│   │   │   └── errorHandler.ts # Centralized JSON error responses
│   │   ├── routes/
│   │   │   ├── health.ts
│   │   │   ├── jobs.ts
│   │   │   └── candidates.ts
│   │   ├── services/
│   │   │   ├── githubService.ts
│   │   │   └── geminiService.ts
│   │   └── index.ts
│   └── package.json
├── .env.example
├── ARCHITECTURE.md
├── DATABASE_SCHEMA.md
├── API_DOCUMENTATION.md
└── DEVELOPMENT_PLAN.md
```

---

## 3. Frontend Pages & Components (Mobile-First)

1. **`LandingPage.tsx` (`/`)**: Hero section explaining ProofHire AI, 3-step workflow visual, and CTA to Login/Dashboard.
2. **`LoginPage.tsx` (`/login`)**: Email/Password sign-in & sign-up powered by Supabase Auth.
3. **`DashboardPage.tsx` (`/dashboard`)**:
   - Lists recruiter's Jobs (`JobCard.tsx`) in a responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`).
   - Summary stats (Total Jobs, Candidates Evaluated, Avg Match Score).
   - `CreateJobModal.tsx` to paste a Job Description and auto-extract required skills via Gemini.
4. **`JobDetailPage.tsx` (`/jobs/:jobId`)**:
   - Displays JD summary and extracted skill pills.
   - `AddCandidateModal.tsx` to input `github_username` + optional `resume_text`.
   - `CandidateTable.tsx` (responsive table/cards on mobile) with `ScoreBadge.tsx`, status filter (`All`, `Shortlisted`, `Evaluated`, `Rejected`), and quick status toggle.
   - `EvaluationDrawer.tsx`: Slide-over panel showing score breakdown, verified vs. missing skills, strengths/gaps, analyzed GitHub repos, and 5 repo-grounded interview questions.

---

## 4. Authentication & Authorization

- **Authentication:** Handled by **Supabase Auth** (Email + Password). Frontend receives a JWT `access_token`.
- **Authorization:** Every protected Express route runs `authMiddleware`, which extracts `Authorization: Bearer <token>`, verifies it via `supabase.auth.getUser(token)`, and attaches `req.user`.
- **Data Isolation:** Backend queries filter by `user_id = req.user.id`, backed by **Supabase Row Level Security (RLS)** policies on `jobs`, `candidates`, and `evaluations`.

---

## 5. AI Workflow (Gemini API)

1. **JD Skill Extraction (`POST /api/jobs`):**
   - Input: `title`, `description`.
   - Gemini (`gemini-2.5-flash`) with `responseMimeType: "application/json"` extracts `required_skills[]` and `seniority`.
2. **Candidate Proof-of-Work Evaluation (`POST /api/jobs/:jobId/candidates`):**
   - `githubService` fetches: user profile, top 6 non-fork repos (sorted by `updated`), languages, stars, and READMEs (truncated to 1,500 chars/repo to stay fast and within token limits).
   - `geminiService` evaluates `{ job, github_summary, resume_text }` and returns strict JSON:
     - `overall_score` (0–100)
     - `score_breakdown`: `{ technical_stack, project_complexity, engineering_hygiene, role_fit }`
     - `verified_skills[]`, `missing_skills[]`
     - `strengths[]`, `gaps[]`
     - `interview_questions[]` (5 questions citing specific repo names).

---

## 6. Input Validation, Error Handling & Deployment

- **Validation:** `zod` schemas validate all `req.body` and `req.params` payloads before hitting services.
- **Error Handling:** Express global `errorHandler` catches Zod errors (`400`), Auth errors (`401`), GitHub 404s (`404`), and unexpected errors (`500`) with a consistent `{ error: { code, message } }` format.
- **Deployment:**
  - **Frontend:** Vercel (`VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`).
  - **Backend:** Render Web Service (`PORT`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `GITHUB_TOKEN`, `CORS_ORIGIN`).
