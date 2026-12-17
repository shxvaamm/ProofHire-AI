import type { NextFunction, Response } from 'express';
import { env, isGeminiConfigured } from '../config/env.js';
import {
  getCandidateEvaluation,
  regenerateInterviewQuestions,
  runCandidateEvaluation,
} from '../services/evaluationService.js';
import { extractResumeText } from '../services/resumeParserService.js';
import type { AuthenticatedRequest } from '../types/index.js';
import { AppError } from '../utils/AppError.js';

export function aiHealth(_req: AuthenticatedRequest, res: Response) {
  res.json({
    status: isGeminiConfigured ? 'configured' : 'missing_api_key',
    model: env.GEMINI_MODEL,
    timestamp: new Date().toISOString(),
  });
}

export async function evaluateCandidate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const candidateId = String(req.params.candidateId);
    const result = await runCandidateEvaluation(candidateId, req.user!.id);
    res.json(result);
  } catch (err) {
    next(err);
  }
}

export async function getEvaluation(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const candidateId = String(req.params.candidateId);
    const evaluation = await getCandidateEvaluation(candidateId, req.user!.id);
    res.json({ evaluation });
  } catch (err) {
    next(err);
  }
}

export async function generateQuestions(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    const candidateId = String(req.params.candidateId);
    const interview_questions = await regenerateInterviewQuestions(
      candidateId,
      req.user!.id
    );
    res.json({ interview_questions });
  } catch (err) {
    next(err);
  }
}

export async function parseResume(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.file) {
      throw new AppError('Resume file is required (PDF or DOCX)', 400, 'MISSING_FILE');
    }
    const text = await extractResumeText(req.file);
    res.json({
      filename: req.file.originalname,
      characters: text.length,
      text,
    });
  } catch (err) {
    next(err);
  }
}
