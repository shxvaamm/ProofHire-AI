import type { NextFunction, Response } from 'express';
import { supabaseAdmin } from '../config/supabase.js';
import { fetchGitHubProfile } from '../services/githubService.js';
import type { AuthenticatedRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

function getDb() {
  if (!supabaseAdmin) {
    throw new AppError('Supabase is not configured', 503, 'SUPABASE_NOT_CONFIGURED');
  }
  return supabaseAdmin;
}

export async function createCandidate(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const db = getDb();
    const { jobId } = req.params;
    const { github_username, resume_text, email, phone } = req.body;

    const { data: job, error: jobErr } = await db
      .from('jobs')
      .select('*')
      .eq('id', jobId)
      .eq('recruiter_id', req.user!.id)
      .single();

    if (jobErr || !job) throw new AppError('Job not found', 404, 'NOT_FOUND');

    const gh = await fetchGitHubProfile(github_username);

    const { data: candidate, error: candErr } = await db
      .from('candidates')
      .insert({
        recruiter_id: req.user!.id,
        job_id: jobId,
        github_username,
        full_name: gh.full_name,
        avatar_url: gh.avatar_url,
        bio: gh.bio,
        email: email || null,
        phone: phone || null,
        resume_text: resume_text || null,
        github_summary: {
          public_repos: gh.public_repos,
          followers: gh.followers,
          top_repos: gh.top_repos,
        },
        status: 'Evaluated',
      })
      .select()
      .single();

    if (candErr) {
      if (candErr.code === '23505') {
        throw new AppError('Candidate already evaluated for this job', 409, 'DUPLICATE_CANDIDATE');
      }
      throw new AppError(candErr.message, 500, 'DB_ERROR');
    }

    // Baseline evaluation (Gemini AI will replace this in Phase 3)
    const { data: evaluation, error: evalErr } = await db
      .from('evaluations')
      .insert({
        candidate_id: candidate.id,
        job_id: jobId,
        overall_score: 78,
        skills_score: 80,
        experience_score: 75,
        education_score: 78,
        score_breakdown: {
          technical_stack: 80,
          project_complexity: 76,
          engineering_hygiene: 78,
          role_fit: 78,
        },
        verified_skills: gh.top_repos.map((r) => r.language).filter(Boolean),
        missing_skills: [],
        strengths: [`${gh.public_repos} public repositories analyzed on GitHub.`],
        weaknesses: ['Awaiting Gemini AI deep code review in Phase 3.'],
        recommendation: 'Consider',
        interview_questions: gh.top_repos.slice(0, 3).map(
          (r) => `Walk through the architecture and key trade-offs in your ${r.name} repository.`
        ),
      })
      .select()
      .single();

    if (evalErr) throw new AppError(evalErr.message, 500, 'DB_ERROR');

    res.status(201).json({ candidate: { ...candidate, evaluation }, evaluation });
  } catch (err) {
    next(err);
  }
}

export async function updateCandidateStatus(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const db = getDb();
    const { candidateId } = req.params;
    const { status } = req.body;

    const { data, error } = await db
      .from('candidates')
      .update({ status })
      .eq('id', candidateId)
      .eq('recruiter_id', req.user!.id)
      .select()
      .single();

    if (error || !data) throw new AppError('Candidate not found', 404, 'NOT_FOUND');
    res.json({ candidate: data });
  } catch (err) {
    next(err);
  }
}

export async function deleteCandidate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const db = getDb();
    const { candidateId } = req.params;
    const { error } = await db
      .from('candidates')
      .delete()
      .eq('id', candidateId)
      .eq('recruiter_id', req.user!.id);

    if (error) throw new AppError(error.message, 500, 'DB_ERROR');
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
}
