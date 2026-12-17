import type { NextFunction, Response } from 'express';
import { supabaseAdmin } from '../config/supabase.js';
import type { AuthenticatedRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

function getDb() {
  if (!supabaseAdmin) {
    throw new AppError('Supabase is not configured', 503, 'SUPABASE_NOT_CONFIGURED');
  }
  return supabaseAdmin;
}

export async function listJobs(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const db = getDb();
    const { data, error } = await db
      .from('jobs')
      .select('*, candidates(count)')
      .eq('recruiter_id', req.user!.id)
      .order('created_at', { ascending: false });

    if (error) throw new AppError(error.message, 500, 'DB_ERROR');

    const jobs = (data ?? []).map((j: any) => ({
      ...j,
      required_skills: j.requirements ?? [],
      candidate_count: j.candidates?.[0]?.count ?? 0,
    }));

    res.json({ jobs });
  } catch (err) {
    next(err);
  }
}

export async function createJob(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const db = getDb();
    const { title, department, description, requirements, seniority } = req.body;

    // Basic keyword extraction placeholder until Gemini Phase 3
    const extractedSkills =
      Array.isArray(requirements) && requirements.length > 0
        ? requirements
        : ['TypeScript', 'React', 'Node.js', 'REST APIs'];

    const { data, error } = await db
      .from('jobs')
      .insert({
        recruiter_id: req.user!.id,
        title,
        department: department || 'Engineering',
        description,
        requirements: extractedSkills,
        seniority: seniority || 'Mid-Level',
        status: 'open',
      })
      .select()
      .single();

    if (error) throw new AppError(error.message, 500, 'DB_ERROR');

    res.status(201).json({
      job: { ...data, required_skills: data.requirements ?? [], candidate_count: 0 },
    });
  } catch (err) {
    next(err);
  }
}

export async function getJobById(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const db = getDb();
    const { jobId } = req.params;

    const { data: job, error: jobErr } = await db
      .from('jobs')
      .select('*')
      .eq('id', jobId)
      .eq('recruiter_id', req.user!.id)
      .single();

    if (jobErr || !job) throw new AppError('Job not found', 404, 'NOT_FOUND');

    const { data: candidates, error: candErr } = await db
      .from('candidates')
      .select('*, evaluations(*)')
      .eq('job_id', jobId)
      .order('created_at', { ascending: false });

    if (candErr) throw new AppError(candErr.message, 500, 'DB_ERROR');

    const formatted = (candidates ?? []).map((c: any) => ({
      ...c,
      evaluation: Array.isArray(c.evaluations) ? c.evaluations[0] ?? null : c.evaluations,
    }));

    res.json({
      job: { ...job, required_skills: job.requirements ?? [] },
      candidates: formatted,
    });
  } catch (err) {
    next(err);
  }
}

export async function updateJob(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const db = getDb();
    const { jobId } = req.params;
    const { data, error } = await db
      .from('jobs')
      .update({ ...req.body, updated_at: new Date().toISOString() })
      .eq('id', jobId)
      .eq('recruiter_id', req.user!.id)
      .select()
      .single();

    if (error || !data) throw new AppError('Job not found', 404, 'NOT_FOUND');
    res.json({ job: { ...data, required_skills: data.requirements ?? [] } });
  } catch (err) {
    next(err);
  }
}

export async function deleteJob(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  try {
    const db = getDb();
    const { jobId } = req.params;
    const { error } = await db
      .from('jobs')
      .delete()
      .eq('id', jobId)
      .eq('recruiter_id', req.user!.id);

    if (error) throw new AppError(error.message, 500, 'DB_ERROR');
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
}
