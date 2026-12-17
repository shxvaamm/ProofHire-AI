# ProofHire AI — One-Day Development Plan

**Target Deadline:** 18 December 2026, 11:59 PM IST

---

## Phase 1: Project Setup & Database (1.5 Hours)
1. Initialize `backend/` (Node.js + Express + TypeScript/ESModules + Zod + `@google/genai` + `@supabase/supabase-js`).
2. Initialize `frontend/` (React + Vite + Tailwind CSS + `lucide-react` + `@supabase/supabase-js`).
3. Create Supabase project, execute SQL from `DATABASE_SCHEMA.md`, and configure `.env` files.

## Phase 2: Backend Services & API (3 Hours)
1. Implement `env.ts` (Zod env validation), `auth.ts` (Supabase JWT verification), and `errorHandler.ts`.
2. Build `githubService.ts`: fetch user profile, top 6 non-fork repos, languages, and READMEs.
3. Build `geminiService.ts`:
   - `extractJobSkills(description)`
   - `evaluateCandidate(job, githubSummary, resumeText)`
4. Implement `/api/jobs` and `/api/candidates` routes and test with `curl`.

## Phase 3: Frontend UI & Integration (4 Hours)
1. Set up `AuthContext.tsx` and `LoginPage.tsx` (Supabase Auth).
2. Build `LandingPage.tsx` and `DashboardPage.tsx` (`JobCard`, `CreateJobModal`).
3. Build `JobDetailPage.tsx` (`AddCandidateModal`, `CandidateTable`, `ScoreBadge`, `EvaluationDrawer`).
4. Ensure mobile-first responsiveness across all screens.

## Phase 4: Deployment & Verification (2 Hours)
1. Push code to GitHub.
2. Deploy `backend/` to **Render** and `frontend/` to **Vercel**.
3. Configure production environment variables (`CORS_ORIGIN`, `VITE_API_URL`, etc.).
4. Run end-to-end smoke test on live URLs (Sign up → Create JD → Evaluate 3 GitHub profiles → Shortlist).

## Phase 5: Demo Video & Submission (2 Hours)
1. Record a 5–10 minute YouTube walkthrough demonstrating the live app, architecture, and Gemini + GitHub integration.
2. Finalize `README.md` with live links and submit before 11:59 PM IST.
