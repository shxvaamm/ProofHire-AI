export type CandidateStatus = 'Evaluated' | 'Shortlisted' | 'Rejected';

export interface Job {
  id: string;
  user_id?: string;
  title: string;
  description: string;
  required_skills: string[];
  seniority: string;
  candidate_count?: number;
  created_at: string;
}

export interface RepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  url: string;
}

export interface ScoreBreakdown {
  technical_stack: number;
  project_complexity: number;
  engineering_hygiene: number;
  role_fit: number;
}

export interface Evaluation {
  id: string;
  candidate_id: string;
  overall_score: number;
  score_breakdown: ScoreBreakdown;
  verified_skills: string[];
  missing_skills: string[];
  strengths: string[];
  gaps: string[];
  interview_questions: string[];
  created_at: string;
}

export interface Candidate {
  id: string;
  job_id: string;
  github_username: string;
  full_name: string | null;
  avatar_url: string | null;
  bio: string | null;
  resume_text?: string | null;
  github_summary: {
    public_repos?: number;
    followers?: number;
    top_repos?: RepoSummary[];
  };
  status: CandidateStatus;
  created_at: string;
  evaluation?: Evaluation;
}
