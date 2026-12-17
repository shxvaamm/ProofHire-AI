import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import type { Server } from 'node:http';
import app from '../app.js';
import { EvaluationOutputSchema } from '../services/geminiService.js';

let server: Server;
let baseUrl: string;

before(async () => {
  await new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address();
      if (addr && typeof addr === 'object') {
        baseUrl = `http://127.0.0.1:${addr.port}`;
      }
      resolve();
    });
  });
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

describe('ProofHire AI Backend API', () => {
  it('GET /health returns 200 ok', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
    const body = (await res.json()) as { status: string };
    assert.equal(body.status, 'ok');
  });

  it('GET /api/jobs without Authorization returns 401 UNAUTHORIZED', async () => {
    const res = await fetch(`${baseUrl}/api/jobs`);
    assert.equal(res.status, 401);
    const body = (await res.json()) as { error: { code: string } };
    assert.equal(body.error.code, 'UNAUTHORIZED');
  });

  it('POST /api/jobs without Authorization returns 401', async () => {
    const res = await fetch(`${baseUrl}/api/jobs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'AI Engineer', description: 'Build AI apps' }),
    });
    assert.equal(res.status, 401);
  });

  it('GET /api/evaluations without Authorization returns 401', async () => {
    const res = await fetch(`${baseUrl}/api/evaluations`);
    assert.equal(res.status, 401);
  });

  it('AI endpoints reject unauthenticated requests with 401', async () => {
    const r1 = await fetch(`${baseUrl}/api/ai/health`);
    const r2 = await fetch(`${baseUrl}/api/ai/evaluate/cand-1`, { method: 'POST' });
    const r3 = await fetch(`${baseUrl}/api/ai/parse-resume`, { method: 'POST' });
    assert.equal(r1.status, 401);
    assert.equal(r2.status, 401);
    assert.equal(r3.status, 401);
  });

  it('Candidate and Job mutation endpoints reject unauthenticated requests with 401', async () => {
    const r1 = await fetch(`${baseUrl}/api/candidates/cand-1/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'Shortlisted' }),
    });
    const r2 = await fetch(`${baseUrl}/api/jobs/job-1`, { method: 'DELETE' });
    assert.equal(r1.status, 401);
    assert.equal(r2.status, 401);
  });

  it('EvaluationOutputSchema validates structured Gemini output and rejects invalid scores', () => {
    const valid = EvaluationOutputSchema.safeParse({
      overall_score: 88,
      skills_score: 90,
      experience_score: 85,
      education_score: 80,
      matched_skills: ['React', 'TypeScript'],
      missing_skills: ['Docker'],
      strengths: ['Strong TypeScript architecture'],
      weaknesses: ['No Dockerfiles found'],
      detailed_explanation: 'Candidate demonstrates strong frontend and backend skills.',
      interview_questions: ['Explain your state management approach in repo X.'],
      recommendation: 'Strong Hire',
    });
    assert.equal(valid.success, true);

    const invalid = EvaluationOutputSchema.safeParse({
      overall_score: 150,
      skills_score: 90,
      experience_score: 85,
      education_score: 80,
      matched_skills: [],
      missing_skills: [],
      strengths: [],
      weaknesses: [],
      detailed_explanation: 'Invalid',
      interview_questions: [],
      recommendation: 'Strong Hire',
    });
    assert.equal(invalid.success, false);
  });
});
