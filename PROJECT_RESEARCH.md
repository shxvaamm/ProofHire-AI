# Assignment-8: AI-Powered Startup Replication Challenge — Project Research

**Deadline:** 18 December 2026, 11:59 PM IST  
**Target Stack:** React + Vite, Tailwind CSS, Node.js, Express, Supabase (PostgreSQL), Gemini API, GitHub, Vercel, Render

---

## 1. Five Recently Funded / Launched AI Startups (June–December 2026)

### 1.1 Kello (India — Recommended)
* **HQ:** Bengaluru, India  
* **Funding & Date:** **$3.71 Million (~₹33 Crore) Seed Round** — Announced **December 2026**  
* **Investors:** Led by **Peak XV Partners**, with participation from **Kunal Shah** (CRED founder) and **Day Zero Ventures**.  
* **Verification Sources:** Economic Times / IndiaTimes Tech, PeepalsGlobal (December 2026).  
* **Problem Statement:** Traditional keyword-based recruiting (LinkedIn Boolean search, ATS keyword matching) fails to identify true engineering and domain talent, especially when candidates have strong proof-of-work in code repositories, research, or open-source contributions rather than polished resumes.  
* **Target Audience:** Tech recruiters, hiring managers, and fast-growing startups.  
* **Business Model:** B2B SaaS subscription (per-seat / usage-based credits for candidate search and shortlisting).  
* **Key Features:** AI-powered "people search engine" indexing 850M+ professionals, analyzing career trajectories, GitHub repositories, research papers, and open-source contributions.

---

### 1.2 Emergent (India-Founded)
* **HQ:** Bengaluru, India / San Francisco, USA  
* **Funding & Date:** **$130 Million Series C** — Announced **July 2026** (Valued at $1.5B, unicorn status).  
* **Investors:** Led by **Creaegis**, co-led by **MNI Ventures–Claypond Capital** and **Sentinel Global**, with **Khosla Ventures**, **SoftBank Vision Fund 2**, **Lightspeed**, and **Y Combinator**.  
* **Verification Sources:** TechCrunch, LiveMint, Economic Times, Emergent Official Blog (July 2026).  
* **Problem Statement:** Non-technical founders and SMBs cannot afford expensive engineering teams or months of development to turn ideas into production-ready web and mobile applications.  
* **Target Audience:** Non-technical entrepreneurs, solo founders, SMBs, and product managers.  
* **Business Model:** Freemium + tiered SaaS subscriptions (usage/compute-based credits; reported $120M ARR with 200,000+ paying customers).  
* **Key Features:** Autonomous "vibe coding" platform that builds, tests, and deploys full-stack web and mobile apps from natural language prompts.

---

### 1.3 Sarvam AI (India)
* **HQ:** Bengaluru, India  
* **Funding & Date:** **$234 Million Series B** (First Close, **June 15, 2026**) + **₹698 Crore (~$74M) Series B Extension** (**August 3, 2026**), reaching ~$1.51B valuation.  
* **Investors:** **HCLTech** ($150M lead in June), **Nvidia** (~$25M lead in August), **Bessemer Venture Partners**, **Khosla Ventures**, **Peak XV Partners**, Glade Brook Capital, Gaja Capital.  
* **Verification Sources:** Sarvam AI Official Announcement (June 2026), Economic Times, Business Standard (August 2026).  
* **Problem Statement:** Global frontier LLMs underperform on Indian languages (vernacular accuracy, code-mixing, voice prosody) and raise data-sovereignty concerns for Indian enterprises and government.  
* **Target Audience:** Indian enterprises, banks, telecoms, developers, and government agencies.  
* **Business Model:** Enterprise API licensing, sovereign cloud deployments, and custom voice/agentic AI solutions.  
* **Key Features:** Sovereign Indic LLMs, real-time vernacular voice AI agents, and enterprise-grade agentic workflows.

---

### 1.4 KIME (International — Denmark)
* **HQ:** Copenhagen, Denmark  
* **Funding & Date:** **$6.3 Million (~€5.8M) Seed Round** — Announced **December 17, 2026**  
* **Investors:** Led by **Seed Capital**, with **PSV Tech**, **Nordic Makers**, and angels including **Riccardo Zacconi** (King founder).  
* **Verification Sources:** Dealroom, Unite.AI, Vestbee (December 2026).  
* **Problem Statement:** Consumers increasingly discover products via AI assistants (ChatGPT, Claude, Gemini) instead of Google blue links, leaving brands blind to how AI describes or recommends them.  
* **Target Audience:** B2B/B2C marketing teams, SEO/growth agencies, and e-commerce brands.  
* **Business Model:** B2B SaaS subscription based on tracked prompts, markets, and execution workflows.  
* **Key Features:** Generative Engine Optimization (GEO) analytics, AI citation tracking, and an Agentic Workforce Execution (AWX) layer to optimize site structure and content for AI readability.

---

### 1.5 Solid (International — USA)
* **HQ:** San Francisco, USA  
* **Funding & Date:** **$6 Million Seed Round** — Announced **December 17, 2026**  
* **Investors:** Co-led by **Glasswing Ventures** and **Runa Capital**, with angels from OpenAI and Nvidia.  
* **Verification Sources:** GlobeNewswire, Dealroom, FinSMEs (December 2026).  
* **Problem Statement:** Enterprises want autonomous AI agents to run end-to-end business operations, but lack safe execution environments, permission boundaries, and budget controls.  
* **Target Audience:** Mid-market and enterprise operations, finance, and engineering teams.  
* **Business Model:** Enterprise SaaS + per-agent / compute-based pricing.  
* **Key Features:** Autonomous agents with dedicated operating environments (own machine, accounts, approved budget) operating across web, desktop, mobile, and APIs.

---

## 2. Startup Comparison

| Criteria | Kello (India) | Emergent (India) | Sarvam AI (India) | KIME (Denmark) | Solid (USA) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Funding (H2 2026)** | $3.71M Seed (Dec 2026) | $130M Series C (Jul 2026) | $234M + $74M Series B (Jun/Aug 2026) | $6.3M Seed (Dec 2026) | $6M Seed (Dec 2026) |
| **Domain** | AI Talent & People Search | Autonomous App Builder | Sovereign Indic LLMs & Voice | Generative Engine Optimization (GEO) | Guardrailed Ops Agents |
| **Real-World Problem** | High (broken keyword hiring) | High (high dev cost) | High (Indic language gap) | High (AI search shift) | High (unsafe agent ops) |
| **24-Hour Build Feasibility** | **Very High** | Low–Medium (sandbox risk) | Low (needs GPU/model infra) | High | Low (needs VM/sandbox infra) |
| **Resume / Portfolio Value** | **Very High** (GitHub + AI + DB) | High | Medium (wrapper risk) | High | Medium (hard to demo safely) |
| **5–10 Min Video Demo** | **Excellent** (live JD + GitHub scan) | Good | Good | Good | Hard |

---

## 3. Open-Source References & Licenses

1. **`srbhr/Resume-Matcher`** — **Apache 2.0 License**  
   * *Relevance:* Parses resumes, computes ATS/vector similarity against job descriptions, and supports Gemini/OpenAI/Ollama.  
2. **`Akhilesh664/AI_ResumeMatcher`** — **MIT License**  
   * *Relevance:* React + NLP-driven resume-to-JD skill mapping and match categorization (Strong/Medium/Weak).  
3. **`elmo` / `GEO-optim/GEO` (GEO-Bench)** — **MIT License / Apache 2.0 License**  
   * *Relevance:* Reference architectures for AI citation tracking and LLM visibility benchmarking (relevant to KIME).  
4. **`stackblitz/bolt.new` & `firecrawl/open-lovable`** — **MIT License**  
   * *Relevance:* Reference architectures for prompt-to-app generation (relevant to Emergent).  
5. **`browser-use/browser-use` & `crewAIInc/crewAI`** — **MIT License**  
   * *Relevance:* Reference frameworks for autonomous browser/multi-agent execution (relevant to Solid).

---

## 4. Recommended Project: **ProofHire AI** (Inspired by Kello)

### Why Kello is the Strongest Choice
1. **Feasible in ~25 Hours:** Unlike Sarvam AI (sovereign LLMs) or Solid (isolated agent VMs), an AI-powered **Proof-of-Work Talent Evaluator** can be built cleanly with React, Express, Supabase, GitHub REST API, and Gemini API.
2. **Originality Over Copying:** Instead of scraping 850M LinkedIn profiles (which is legally/technically impossible in a college project), **ProofHire AI** focuses on **verifiable engineering proof-of-work**: analyzing a candidate's **actual GitHub repositories, READMEs, tech stack, and resume text** against a **Job Description (JD)**.
3. **Strong B.Tech CSE AI/ML Portfolio Value:** Demonstrates full-stack engineering, third-party API integration (GitHub + Gemini), structured LLM outputs, relational database design (Supabase), and clean UI/UX.

---

## 5. Original Product Concept: **ProofHire AI**

**Tagline:** *Hire by Proof-of-Work, Not Resume Buzzwords.*

**Core Value Proposition:**  
Recruiters and startup founders paste a **Job Description** and add **candidate GitHub usernames** (plus optional resume/bio text). ProofHire AI automatically fetches the candidate's public GitHub profile, top repositories, languages, stars, and READMEs, then uses **Gemini API** to produce:
1. **Proof-of-Work Match Score (0–100)** with breakdown (Technical Stack, Project Complexity, Documentation/Engineering Hygiene, Role Fit).
2. **Verified Skill Matrix** (separating *Verified in Code* vs. *Claimed Only*).
3. **Red Flags & Strengths Summary** (e.g., "Strong React/Node repos, no automated tests found").
4. **Tailored Technical Interview Questions** grounded in the candidate's actual repositories.

---

## 6. Feature List (MVP Scope)

1. **Authentication & Workspace (Supabase Auth):** Recruiter sign-up/login to manage their own jobs and candidate evaluations.
2. **Job Description (JD) Manager:** Create, edit, and store JDs with extracted required skills (auto-parsed by Gemini).
3. **GitHub Proof-of-Work Scanner:** Enter a GitHub username → backend fetches profile, top 6–8 non-fork repositories, languages, stars, and README snippets via GitHub REST API.
4. **AI Candidate Evaluation Engine (Gemini API):** Structured JSON evaluation comparing GitHub evidence + optional resume text against the JD.
5. **Candidate Comparison & Shortlist Dashboard:** Side-by-side ranking table, status tags (`Shortlisted`, `Interviewing`, `Rejected`), and recruiter notes.
6. **Repository-Grounded Interview Generator:** 5 custom technical questions referencing the candidate's actual projects.

---

## 7. Proposed Architecture

```text
[React + Vite + Tailwind CSS (Vercel)]
        │  HTTPS / REST (JWT Auth)
        ▼
[Node.js + Express API (Render)]
   ├──► [GitHub REST API] (Fetch user profile, repos, languages, READMEs)
   ├──► [Gemini API (@google/genai)] (JD parsing, candidate scoring, interview Qs)
   └──► [Supabase (PostgreSQL + Auth)] (Persist users, JDs, candidates, evaluations)
```

---

## 8. Database Design (Supabase / PostgreSQL)

1. **`jobs`**
   * `id` (uuid, PK)
   * `user_id` (uuid, FK → `auth.users`)
   * `title` (text)
   * `description` (text)
   * `required_skills` (jsonb — array of strings)
   * `created_at` (timestamptz)

2. **`candidates`**
   * `id` (uuid, PK)
   * `job_id` (uuid, FK → `jobs.id`, on delete cascade)
   * `github_username` (text)
   * `full_name` (text)
   * `avatar_url` (text)
   * `resume_text` (text, nullable)
   * `github_summary` (jsonb — repos, languages, stars)
   * `status` (text — `'Evaluated' | 'Shortlisted' | 'Rejected'`)
   * `created_at` (timestamptz)

3. **`evaluations`**
   * `id` (uuid, PK)
   * `candidate_id` (uuid, FK → `candidates.id`, on delete cascade)
   * `overall_score` (int)
   * `score_breakdown` (jsonb — stack, complexity, hygiene, role_fit)
   * `verified_skills` (jsonb)
   * `strengths` (jsonb)
   * `gaps` (jsonb)
   * `interview_questions` (jsonb)
   * `created_at` (timestamptz)

---

## 9. AI Integration Plan (Gemini API)

* **SDK:** `@google/genai` (Node.js) using `gemini-2.5-flash` for fast, cost-effective structured JSON responses.
* **Call 1 — JD Skill Extractor:** Converts raw JD text into `{ role_title, core_skills[], nice_to_have[], seniority }`.
* **Call 2 — Proof-of-Work Evaluator:** Takes `{ jd_json, github_profile, top_repos_with_readmes, optional_resume_text }` and returns a strict JSON schema:
  * `overall_score` (0–100)
  * `score_breakdown` (`technical_stack`, `project_complexity`, `engineering_hygiene`, `role_fit`)
  * `verified_skills[]` & `missing_skills[]`
  * `strengths[]` & `red_flags[]`
  * `interview_questions[]` (each referencing a specific repo name)

---

## 10. Development Timeline (Until 18 Dec 2026, 11:59 PM IST)

| Time Window (IST) | Milestone |
| :--- | :--- |
| **17 Dec, 10:30 PM – 12:00 AM** | Initialize GitHub repo, Supabase project + SQL schema, Express backend skeleton + GitHub API fetcher. |
| **18 Dec, 12:00 AM – 02:00 AM** | Integrate Gemini API (`@google/genai`) for JD parsing & candidate evaluation; test endpoints with Postman/curl. |
| **18 Dec, 09:00 AM – 01:00 PM** | Build React + Vite + Tailwind frontend: Auth, JD Manager, Add Candidate modal, Evaluation Detail view. |
| **18 Dec, 02:00 PM – 05:00 PM** | Build Candidate Comparison Table, status filters, Interview Questions tab, and polish UI/UX. |
| **18 Dec, 05:00 PM – 07:30 PM** | Deploy backend to **Render** and frontend to **Vercel**; verify production CORS, env vars, and Supabase Auth. |
| **18 Dec, 07:30 PM – 10:00 PM** | End-to-end testing, seed demo JDs/candidates, record 5–10 min YouTube demo video. |
| **18 Dec, 10:00 PM – 11:59 PM** | Final README.md, upload video, and submit assignment before deadline. |
