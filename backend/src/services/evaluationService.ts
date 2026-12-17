import { supabaseAdmin } from '../config/supabase.js';
import {
  evaluateCandidateWithGemini,
  generateInterviewQuestionsWithGemini,
} from './geminiService.js';
import { AppError } from '../utils/AppError.js';

function getDb() {
  if (!supabaseAdmin) {
    throw new AppError('Supabase is not configured', 503, 'SUPABASE_NOT_CONFIGURED');
  }
  return supabaseAdmin;
}

export async function runCandidateEvaluation(candidateId: string, recruiterId: string) {
  const db = getDb();

  const { data: candidate, error: candErr } = await db
    .from('candidates')
    .select('*, jobs!inner(*)')
    .eq('id', candidateId)
    .eq('recruiter_id', recruiterId)
    .single();

  if (candErr || !candidate) {
    throw new AppError('Candidate not found', 404, 'NOT_FOUND');
  }

  const job = candidate.jobs;
  const aiResult = await evaluateCandidateWithGemini({
    jobTitle: job.title,
    jobDescription: job.description,
    jobRequirements: job.requirements ?? [],
    githubSummary: candidate.github_summary ?? {},
    resumeText: candidate.resume_text,
  });

  const payload = {
    candidate_id: candidate.id,
    job_id: job.id,
    overall_score: aiResult.overall_score,
    skills_score: aiResult.skills_score,
    experience_score: aiResult.experience_score,
    education_score: aiResult.education_score,
    score_breakdown: {
      technical_stack: aiResult.skills_score,
      project_complexity: aiResult.experience_score,
      engineering_hygiene: aiResult.education_score,
      role_fit: aiResult.overall_score,
    },
    verified_skills: aiResult.matched_skills,
    missing_skills: aiResult.missing_skills,
    strengths: aiResult.strengths,
    weaknesses: aiResult.weaknesses,
    recommendation: aiResult.recommendation,
    interview_questions: aiResult.interview_questions,
  };

  const { data: evaluation, error: evalErr } = await db
    .from('evaluations')
    .upsert(payload, { onConflict: 'candidate_id' })
    .select()
    .single();

  if (evalErr) throw new AppError(evalErr.message, 500, 'DB_ERROR');
  return { evaluation, detailed_explanation: aiResult.detailed_explanation, disclaimer: aiResult.disclaimer };
}

export async function getCandidateEvaluation(candidateId: string, recruiterId: string) {
  const db = getDb();
  const { data, error } = await db
    .from('evaluations')
    .select('*, candidates!inner(recruiter_id)')
    .eq('candidate_id', candidateId)
    .eq('candidates.recruiter_id', recruiterId)
    .single();

  if (error || !data) throw new AppError('Evaluation not found', 404, 'NOT_FOUND');
  return data;
}

export async function regenerateInterviewQuestions(candidateId: string, recruiterId: string) {
  const db = getDb();
  const { data: candidate, error } = await db
    .from('candidates')
    .select('*, jobs!inner(*)')
    .eq('id', candidateId)
    .eq('recruiter_id', recruiterId)
    .single();

  if (error || !candidate) throw new AppError('Candidate not found', 404, 'NOT_FOUND');

  const questions = await generateInterviewQuestionsWithGemini({
    jobTitle: candidate.jobs.title,
    jobDescription: candidate.jobs.description,
    githubSummary: candidate.github_summary ?? {},
    resumeText: candidate.resume_text,
  });

  await db
    .from('evaluations')
    .update({ interview_questions: questions })
    .eq('candidate_id', candidateId);

  return questions;
}
