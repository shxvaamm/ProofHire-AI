import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { env, isGeminiConfigured } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export const EvaluationOutputSchema = z.object({
  overall_score: z.number().int().min(0).max(100),
  skills_score: z.number().int().min(0).max(100),
  experience_score: z.number().int().min(0).max(100),
  education_score: z.number().int().min(0).max(100),
  matched_skills: z.array(z.string()),
  missing_skills: z.array(z.string()),
  strengths: z.array(z.string()),
  weaknesses: z.array(z.string()),
  detailed_explanation: z.string(),
  interview_questions: z.array(z.string()).min(1),
  recommendation: z.enum(['Strong Hire', 'Consider', 'Not Recommended']),
  disclaimer: z.string().default(
    'AI evaluation is a decision-support tool and requires human recruiter review.'
  ),
});

export type EvaluationOutput = z.infer<typeof EvaluationOutputSchema>;

const InterviewQuestionsSchema = z.object({
  interview_questions: z.array(z.string()).min(1),
});

function getClient(): GoogleGenAI {
  if (!isGeminiConfigured || !env.GEMINI_API_KEY) {
    throw new AppError(
      'GEMINI_API_KEY is not configured on the server. Set GEMINI_API_KEY in backend/.env.',
      503,
      'GEMINI_NOT_CONFIGURED'
    );
  }
  return new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
}

export async function evaluateCandidateWithGemini(input: {
  jobTitle: string;
  jobDescription: string;
  jobRequirements: string[];
  githubSummary: unknown;
  resumeText?: string | null;
}): Promise<EvaluationOutput> {
  const ai = getClient();

  const prompt = `You are a fair, objective technical hiring assistant.
Evaluate the candidate strictly based on job-related evidence from their GitHub repositories and resume text.

RULES:
- Use ONLY evidence present in the provided GitHub summary and resume text. Never invent qualifications.
- Do NOT use or infer protected or sensitive attributes (gender, religion, caste, ethnicity, age, etc.).
- Scores (0-100) must be explainable and grounded in job-related criteria.
- Return ONLY valid JSON matching this exact structure:
{
  "overall_score": number (0-100),
  "skills_score": number (0-100),
  "experience_score": number (0-100),
  "education_score": number (0-100),
  "matched_skills": string[],
  "missing_skills": string[],
  "strengths": string[],
  "weaknesses": string[],
  "detailed_explanation": string,
  "interview_questions": string[] (5 tailored questions referencing their actual projects/experience),
  "recommendation": "Strong Hire" | "Consider" | "Not Recommended",
  "disclaimer": "AI evaluation is a decision-support tool and requires human recruiter review."
}

JOB TITLE: ${input.jobTitle}
JOB REQUIREMENTS: ${JSON.stringify(input.jobRequirements)}
JOB DESCRIPTION: ${input.jobDescription}

CANDIDATE GITHUB SUMMARY: ${JSON.stringify(input.githubSummary)}
CANDIDATE RESUME TEXT: ${input.resumeText || 'Not provided'}`;

  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
    },
  });

  const rawText = response.text;
  if (!rawText) {
    throw new AppError('Gemini returned an empty response', 502, 'GEMINI_EMPTY_RESPONSE');
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    throw new AppError('Gemini returned invalid JSON', 502, 'GEMINI_INVALID_JSON');
  }

  const validated = EvaluationOutputSchema.safeParse(parsedJson);
  if (!validated.success) {
    throw new AppError(
      `Gemini output failed schema validation: ${validated.error.message}`,
      502,
      'GEMINI_SCHEMA_ERROR'
    );
  }

  return validated.data;
}

export async function generateInterviewQuestionsWithGemini(input: {
  jobTitle: string;
  jobDescription: string;
  githubSummary: unknown;
  resumeText?: string | null;
}): Promise<string[]> {
  const ai = getClient();

  const prompt = `Generate 5 tailored technical interview questions for a ${input.jobTitle} candidate.
Ground the questions in the candidate's actual GitHub repositories and resume text.
Return ONLY valid JSON: { "interview_questions": string[] }

JOB DESCRIPTION: ${input.jobDescription}
GITHUB SUMMARY: ${JSON.stringify(input.githubSummary)}
RESUME TEXT: ${input.resumeText || 'Not provided'}`;

  const response = await ai.models.generateContent({
    model: env.GEMINI_MODEL,
    contents: prompt,
    config: { responseMimeType: 'application/json' },
  });

  const raw = response.text ? JSON.parse(response.text) : {};
  const validated = InterviewQuestionsSchema.safeParse(raw);
  if (!validated.success) {
    throw new AppError('Failed to generate valid interview questions', 502, 'GEMINI_SCHEMA_ERROR');
  }
  return validated.data.interview_questions;
}
