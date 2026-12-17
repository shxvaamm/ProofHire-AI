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

export async function listEvaluations(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const db = getDb();
    const { data, error } = await db
      .from('evaluations')
      .select('*, jobs!inner(recruiter_id)')
      .eq('jobs.recruiter_id', req.user!.id)
      .order('created_at', { ascending: false });

    if (error) throw new AppError(error.message, 500, 'DB_ERROR');
    res.json({ evaluations: data ?? [] });
  } catch (err) {
    next(err);
  }
}

export async function getEvaluationById(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const db = getDb();
    const { evaluationId } = req.params;
    const { data, error } = await db
      .from('evaluations')
      .select('*, jobs!inner(recruiter_id)')
      .eq('id', evaluationId)
      .eq('jobs.recruiter_id', req.user!.id)
      .single();

    if (error || !data) throw new AppError('Evaluation not found', 404, 'NOT_FOUND');
    res.json({ evaluation: data });
  } catch (err) {
    next(err);
  }
}
