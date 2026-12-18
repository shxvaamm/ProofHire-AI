# ProofHire AI — Hire by Proof-of-Work, Not Resume Buzzwords

**Assignment-8: AI-Powered Startup Replication Challenge**

- **Live Frontend (Vercel):** https://proof-hire-ai-two.vercel.app/
- **Live Backend (Render):** https://proofhire-ai-h6n4.onrender.com

---

## 1. Project Overview & Problem Statement
Traditional technical recruiting relies heavily on keyword-matching resumes and Applicant Tracking Systems (ATS), which often overlook strong engineers whose best work lives in public code repositories rather than buzzword-optimized PDFs. Conversely, candidates frequently list skills on resumes without verifiable project evidence.

**ProofHire AI** solves this by evaluating engineering candidates using **verifiable proof-of-work**—combining their public GitHub repositories with uploaded PDF/DOCX resumes and analyzing them against a Job Description using **Google Gemini 3.5 Flash Lite**.

---

## 2. Target Users & Hiring Problem Solved
- **Target Users:** Tech recruiters, startup founders, and engineering hiring managers.
- **Problem Solved:** Replaces manual GitHub/resume screening with an objective, structured, and explainable AI evaluation that separates *skills verified in code* from *skills missing or unverified*, while generating repository-grounded technical interview questions.

---

## 3. Startup Inspiration & Reference
- **Inspired By:** **Kello** (Bengaluru, India) — raised **$3.71M Seed** in **December 2026** (led by Peak XV Partners, with Kunal Shah and Day Zero Ventures) to build an AI-powered people-search engine for engineering recruitment.
- **Original Differentiation:** Rather than scraping 850M+ profiles, ProofHire AI focuses on **deep proof-of-work verification** for active job pipelines using live GitHub REST API data, PDF/DOCX resume parsing, and structured Gemini AI evaluations.

---

## 4. Open-Source References & Licenses
- **`srbhr/Resume-Matcher`** — **Apache 2.0 License** (Reference for resume-to-JD matching).
- **`Akhilesh664/AI_ResumeMatcher`** — **MIT License** (Reference for React + NLP skill mapping).
- **ProofHire AI License:** **MIT License**.

---

## 5. Key Features
- **Recruiter Authentication:** Email/Password sign-up, login, and session persistence via Supabase Auth (JWT).
- **Job Pipeline Management:** Create, view, edit, and delete job descriptions with live candidate counts.
- **GitHub Proof-of-Work Scanner:** Fetches public user profiles, follower/repo counts, and top non-fork repositories via GitHub REST API v3.
- **PDF & DOCX Resume Parsing:** Secure in-memory file upload (`multer`, 5 MB limit) with text extraction (`pdf-parse` for PDF, `mammoth` for DOCX).
- **Live Gemini AI Evaluation:** Generates structured JSON evaluations validated with Zod (`overall_score`, `skills_score`, `experience_score`, `education_score`, `matched_skills`, `missing_skills`, `strengths`, `weaknesses`, `interview_questions`, `recommendation`) with a clear **human-review decision-support notice**.
- **ATS-Grade Dashboard & Drawer:** Linear/Ashby-inspired SaaS UI with real-time KPIs, search/filtering, and a two-column Candidate Profile & AI Evaluation Drawer.

---

## 6. Technology Stack & Architecture
- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Lucide Icons
- **Backend:** Node.js, Express, TypeScript, Zod, Multer, `pdf-parse`, `mammoth`
- **Database & Auth:** Supabase PostgreSQL + Supabase Auth (JWT + Row Level Security)
- **AI:** Google Gemini API (`@google/genai`, `gemini-3.5-flash-lite`)

```text
[React + Vite + Tailwind CSS (Vercel)]
        │  HTTPS / REST + Bearer JWT
        ▼
[Node.js + Express + TypeScript (Render)]
   ├──► [GitHub REST API v3] (Public profiles & top repositories)
   ├──► [Google Gemini API (@google/genai — gemini-3.5-flash-lite)]
   └──► [Supabase (PostgreSQL + Auth + RLS)]
```

---

## 7. How AI Works (Gemini Integration)
1. Recruiter creates a job and adds a candidate (`github_username` + optional PDF/DOCX resume).
2. Backend fetches the candidate's public GitHub profile and top 6 non-fork repositories.
3. Backend sends `{ jobTitle, jobDescription, jobRequirements, githubSummary, resumeText }` to **Gemini 3.5 Flash Lite** with `responseMimeType: "application/json"`.
4. **Zod (`EvaluationOutputSchema`)** validates the structured JSON output (0–100 scores, matched/missing skills, strengths/weaknesses, 5 repo-grounded interview questions, and recommendation).
5. Results are persisted in Supabase `public.evaluations` and displayed in the Evaluation Drawer with a decision-support disclaimer.

---

## 8. Screenshots
- *Overview Dashboard* — `[Screenshot placeholder: Overview KPIs & Recruitment Activity]`
- *Job Pipeline & Candidate Table* — `[Screenshot placeholder: Candidate Table & Score Badges]`
- *Two-Column Evaluation Drawer* — `[Screenshot placeholder: Candidate Profile & Gemini AI Report]`

---

## 9. Local Installation & Setup
1. **Database:** Run [backend/supabase/migrations/001_initial_schema.sql](./backend/supabase/migrations/001_initial_schema.sql) in your Supabase SQL Editor and grant `service_role` table permissions (see [DATABASE_SETUP.md](./DATABASE_SETUP.md)).
2. **Backend:**
   ```bash
   cd backend
   cp .env.example .env
   npm install
   npm run dev
   ```
3. **Frontend:**
   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```

---

## 10. Environment Variable Names
- **Backend (`backend/.env`):** `PORT`, `NODE_ENV`, `CORS_ORIGIN`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `GITHUB_TOKEN` (optional).
- **Frontend (`frontend/.env`):** `VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`.

---

## 11. Future Improvements
- Automated GitHub README & commit-history deep analysis.
- Side-by-side candidate comparison matrix and CSV/PDF report export.
- Webhook notifications for new candidate evaluations.
