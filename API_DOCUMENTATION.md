# ProofHire AI — API Documentation

**Base URL:** `https://<render-app>.onrender.com/api` (Local: `http://localhost:5000/api`)  
**Authentication:** All `/api/jobs*` and `/api/candidates*` endpoints require:
`Authorization: Bearer <supabase_access_token>`

---

## 1. Health Check
- **`GET /api/health`** (Public)
  - **200 OK:** `{ "status": "ok", "timestamp": "2026-12-17T16:45:00.000Z" }`

---

## 2. Jobs Endpoints

### `GET /api/jobs`
Returns all jobs owned by the authenticated recruiter, including candidate counts.
- **200 OK:**
```json
{
  "jobs": [
    {
      "id": "uuid",
      "title": "Full-Stack AI Engineer",
      "required_skills": ["React", "Node.js", "PostgreSQL", "Gemini API"],
      "seniority": "Junior/Mid",
      "candidate_count": 4,
      "created_at": "2026-12-17T17:00:00Z"
    }
  ]
}
```

### `POST /api/jobs`
Creates a new job and uses Gemini API to extract `required_skills` and `seniority`.
- **Request Body:**
```json
{
  "title": "Full-Stack AI Engineer",
  "description": "We are looking for an engineer experienced in React, Node.js..."
}
```
- **201 Created:** Returns the created job object.
- **400 Bad Request:** Validation error (e.g. description < 20 chars).

### `GET /api/jobs/:jobId`
Returns a single job with all its candidates and their evaluations.
- **200 OK:** `{ "job": { ... }, "candidates": [ { ..., "evaluation": { ... } } ] }`
- **404 Not Found:** Job does not exist or belongs to another user.

### `DELETE /api/jobs/:jobId`
Deletes a job and cascades to its candidates and evaluations.
- **200 OK:** `{ "deleted": true }`

---

## 3. Candidates & Evaluation Endpoints

### `POST /api/jobs/:jobId/candidates`
Fetches candidate's public GitHub profile + top 6 non-fork repos + READMEs, runs Gemini Proof-of-Work evaluation, and saves to Supabase.
- **Request Body:**
```json
{
  "github_username": "torvalds",
  "resume_text": "Optional pasted resume or bio..."
}
```
- **201 Created:** Returns `{ "candidate": { ... }, "evaluation": { ... } }`.
- **404 Not Found:** GitHub username not found.
- **409 Conflict:** Candidate already evaluated for this job.

### `PATCH /api/candidates/:candidateId/status`
Updates candidate pipeline status.
- **Request Body:** `{ "status": "Shortlisted" }` (`Evaluated` | `Shortlisted` | `Rejected`)
- **200 OK:** `{ "candidate": { "id": "uuid", "status": "Shortlisted" } }`

### `DELETE /api/candidates/:candidateId`
Removes a candidate from the job.
- **200 OK:** `{ "deleted": true }`

---

## 4. Standard Error Format
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "github_username is required"
  }
}
```
