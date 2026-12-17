import type { Candidate, CandidateStatus, Job } from '../types';

const API_URL = (import.meta.env.VITE_API_URL as string | undefined) || 'http://localhost:5000/api';

const SAMPLE_JOBS: Job[] = [
  {
    id: 'job-1',
    title: 'Full-Stack AI Engineer',
    description:
      'Build AI-powered SaaS workflows using React, TypeScript, Node.js, PostgreSQL, and Gemini API. Experience with REST APIs and clean UI/UX required.',
    required_skills: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Gemini API', 'Tailwind CSS'],
    seniority: 'Junior / Mid-Level',
    candidate_count: 2,
    created_at: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: 'job-2',
    title: 'Backend Systems Engineer',
    description:
      'Design scalable microservices in Node.js or Go, manage PostgreSQL schemas, implement JWT auth, and optimize API latency.',
    required_skills: ['Node.js', 'Express', 'PostgreSQL', 'Docker', 'REST APIs'],
    seniority: 'Mid-Level',
    candidate_count: 1,
    created_at: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
];

const SAMPLE_CANDIDATES: Record<string, Candidate[]> = {
  'job-1': [
    {
      id: 'cand-1',
      job_id: 'job-1',
      github_username: 'aisha-dev',
      full_name: 'Aisha Verma',
      avatar_url: 'https://avatars.githubusercontent.com/u/9919?v=4',
      bio: 'Full-stack engineer building AI developer tools in Bengaluru.',
      github_summary: {
        public_repos: 28,
        followers: 142,
        top_repos: [
          {
            name: 'ai-code-reviewer',
            description: 'Automated PR review bot powered by Gemini 2.5 Flash and GitHub Webhooks.',
            language: 'TypeScript',
            stars: 84,
            url: 'https://github.com/aisha-dev/ai-code-reviewer',
          },
          {
            name: 'saas-analytics-kit',
            description: 'React + Vite + Tailwind + Supabase starter for B2B SaaS.',
            language: 'TypeScript',
            stars: 41,
            url: 'https://github.com/aisha-dev/saas-analytics-kit',
          },
        ],
      },
      status: 'Shortlisted',
      created_at: new Date(Date.now() - 3600000 * 10).toISOString(),
      evaluation: {
        id: 'eval-1',
        candidate_id: 'cand-1',
        overall_score: 91,
        score_breakdown: {
          technical_stack: 94,
          project_complexity: 88,
          engineering_hygiene: 90,
          role_fit: 92,
        },
        verified_skills: ['React', 'TypeScript', 'Node.js', 'Gemini API', 'Tailwind CSS'],
        missing_skills: ['PostgreSQL'],
        strengths: [
          'Built production-grade Gemini API webhook integration in ai-code-reviewer.',
          'Clean TypeScript architecture with clear README documentation.',
        ],
        gaps: ['No public PostgreSQL/SQL migration examples found in top repositories.'],
        interview_questions: [
          'In ai-code-reviewer, how did you handle Gemini API rate limits and webhook retries?',
          'How would you design the PostgreSQL schema for multi-tenant SaaS in saas-analytics-kit?',
        ],
        created_at: new Date(Date.now() - 3600000 * 10).toISOString(),
      },
    },
    {
      id: 'cand-2',
      job_id: 'job-1',
      github_username: 'rohan-ml',
      full_name: 'Rohan Kulkarni',
      avatar_url: 'https://avatars.githubusercontent.com/u/583231?v=4',
      bio: 'B.Tech CSE AI/ML student exploring LLMs and Python.',
      github_summary: {
        public_repos: 14,
        followers: 29,
        top_repos: [
          {
            name: 'rag-pdf-assistant',
            description: 'Python FastAPI + LangChain document QA.',
            language: 'Python',
            stars: 19,
            url: 'https://github.com/rohan-ml/rag-pdf-assistant',
          },
        ],
      },
      status: 'Evaluated',
      created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
      evaluation: {
        id: 'eval-2',
        candidate_id: 'cand-2',
        overall_score: 72,
        score_breakdown: {
          technical_stack: 65,
          project_complexity: 76,
          engineering_hygiene: 74,
          role_fit: 73,
        },
        verified_skills: ['Gemini API', 'REST APIs'],
        missing_skills: ['React', 'TypeScript', 'Node.js'],
        strengths: ['Solid Python LLM/RAG fundamentals in rag-pdf-assistant.'],
        gaps: ['Limited public evidence of React, TypeScript, or Node.js frontend/backend work.'],
        interview_questions: [
          'How would you port your rag-pdf-assistant backend from FastAPI to Node.js + Express?',
        ],
        created_at: new Date(Date.now() - 3600000 * 4).toISOString(),
      },
    },
  ],
  'job-2': [],
};

async function request<T>(path: string, token: string | null, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error?.message || `Request failed (${res.status})`);
  }
  return res.json();
}

export const api = {
  async getJobs(token: string | null): Promise<{ jobs: Job[]; isDemo?: boolean }> {
    try {
      return await request<{ jobs: Job[] }>('/jobs', token);
    } catch {
      return { jobs: SAMPLE_JOBS, isDemo: true };
    }
  },

  async createJob(
    token: string | null,
    payload: { title: string; description: string }
  ): Promise<{ job: Job }> {
    try {
      return await request<{ job: Job }>('/jobs', token, {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    } catch {
      const newJob: Job = {
        id: `job-${Date.now()}`,
        title: payload.title,
        description: payload.description,
        required_skills: ['React', 'TypeScript', 'Node.js', 'REST APIs'],
        seniority: 'Mid-Level',
        candidate_count: 0,
        created_at: new Date().toISOString(),
      };
      SAMPLE_JOBS.unshift(newJob);
      SAMPLE_CANDIDATES[newJob.id] = [];
      return { job: newJob };
    }
  },

  async deleteJob(token: string | null, jobId: string): Promise<void> {
    try {
      await request(`/jobs/${jobId}`, token, { method: 'DELETE' });
    } catch {
      const idx = SAMPLE_JOBS.findIndex((j) => j.id === jobId);
      if (idx !== -1) SAMPLE_JOBS.splice(idx, 1);
    }
  },

  async getJobDetail(
    token: string | null,
    jobId: string
  ): Promise<{ job: Job; candidates: Candidate[] }> {
    try {
      return await request<{ job: Job; candidates: Candidate[] }>(`/jobs/${jobId}`, token);
    } catch {
      const job = SAMPLE_JOBS.find((j) => j.id === jobId) || SAMPLE_JOBS[0];
      return { job, candidates: SAMPLE_CANDIDATES[job.id] || [] };
    }
  },

  async evaluateCandidate(
    token: string | null,
    jobId: string,
    payload: { github_username: string; resume_text?: string }
  ): Promise<{ candidate: Candidate; evaluation: Candidate['evaluation'] }> {
    if (token === 'demo-token') {
      throw new Error('Please sign in with a real Supabase account (not Demo Account) to run live Gemini evaluations.');
    }
    const created = await request<{ candidate: Candidate; evaluation: Candidate['evaluation'] }>(
      `/jobs/${jobId}/candidates`,
      token,
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
    const aiRes = await request<{ evaluation: Candidate['evaluation'] }>(
      `/ai/evaluate/${created.candidate.id}`,
      token,
      { method: 'POST' }
    );
    return {
      candidate: { ...created.candidate, evaluation: aiRes.evaluation },
      evaluation: aiRes.evaluation,
    };
  },

  async updateCandidateStatus(
    token: string | null,
    candidateId: string,
    status: CandidateStatus
  ): Promise<void> {
    try {
      await request(`/candidates/${candidateId}/status`, token, {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      });
    } catch {
      Object.values(SAMPLE_CANDIDATES).forEach((list) => {
        const found = list.find((c) => c.id === candidateId);
        if (found) found.status = status;
      });
    }
  },

  async parseResume(token: string | null, file: File): Promise<{ text: string; filename: string }> {
    const formData = new FormData();
    formData.append('resume', file);
    const res = await fetch(`${API_URL}/ai/parse-resume`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: formData,
    });
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      throw new Error(body?.error?.message || 'Failed to parse resume file');
    }
    return res.json();
  },

  async runAiEvaluation(token: string | null, candidateId: string) {
    return request(`/ai/evaluate/${candidateId}`, token, { method: 'POST' });
  },

  async deleteCandidate(token: string | null, candidateId: string): Promise<void> {
    await request(`/candidates/${candidateId}`, token, { method: 'DELETE' });
  },
};
