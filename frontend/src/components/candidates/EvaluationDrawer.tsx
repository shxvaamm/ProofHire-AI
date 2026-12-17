import { CheckCircle2, AlertTriangle, HelpCircle, Star, X } from 'lucide-react';
import type { Candidate } from '../../types';
import { ScoreBadge } from './ScoreBadge';

interface EvaluationDrawerProps {
  candidate: Candidate | null;
  onClose: () => void;
}

export function EvaluationDrawer({ candidate, onClose }: EvaluationDrawerProps) {
  if (!candidate) return null;
  const ev = candidate.evaluation;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 w-full max-w-xl h-full overflow-y-auto p-6 shadow-2xl animate-fade-in">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <img
              src={candidate.avatar_url || `https://github.com/${candidate.github_username}.png`}
              alt={candidate.github_username}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h2 className="text-lg font-bold">{candidate.full_name || candidate.github_username}</h2>
              <p className="text-sm text-slate-500">@{candidate.github_username}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {ev && <ScoreBadge score={ev.overall_score} />}
            <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {ev && (
          <div className="space-y-6 mt-6">
            {/* Human-Review Disclaimer */}
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-400">
              <strong>Decision-Support Notice:</strong> AI evaluations are generated from public GitHub repositories and provided resume text. They are decision-support tools and require human recruiter review.
            </div>

            {/* Score Breakdown */}
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(ev.score_breakdown).map(([key, val]) => (
                <div key={key} className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 capitalize">{key.replace('_', ' ')}</div>
                  <div className="text-lg font-bold mt-0.5">{val}/100</div>
                </div>
              ))}
            </div>

            {/* Verified Skills */}
            <div>
              <h3 className="text-sm font-semibold mb-2">Verified Skills in Code</h3>
              <div className="flex flex-wrap gap-1.5">
                {ev.verified_skills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                    {s}
                  </span>
                ))}
                {ev.missing_skills.map((s) => (
                  <span key={s} className="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-500 dark:bg-slate-800 line-through">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Strengths & Gaps */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> Key Strengths
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                {ev.strengths.map((item, i) => <li key={i}>{item}</li>)}
              </ul>

              <h3 className="text-sm font-semibold flex items-center gap-1.5 text-amber-600 dark:text-amber-400 pt-2">
                <AlertTriangle className="w-4 h-4" /> Gaps & Risks
              </h3>
              <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5">
                {(ev.gaps ?? (ev as any).weaknesses ?? []).map((item: string, i: number) => <li key={i}>{item}</li>)}
              </ul>
            </div>

            {/* Repo-Grounded Interview Questions */}
            <div>
              <h3 className="text-sm font-semibold flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400 mb-2">
                <HelpCircle className="w-4 h-4" /> Repo-Grounded Interview Questions
              </h3>
              <div className="space-y-2">
                {ev.interview_questions.map((q, i) => (
                  <div key={i} className="p-3 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900 text-sm">
                    <span className="font-semibold text-indigo-600 dark:text-indigo-400 mr-1.5">Q{i + 1}.</span>
                    {q}
                  </div>
                ))}
              </div>
            </div>

            {/* Top Repos */}
            {candidate.github_summary?.top_repos && candidate.github_summary.top_repos.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold mb-2">Analyzed Repositories</h3>
                <div className="space-y-2">
                  {candidate.github_summary.top_repos.map((r) => (
                    <a
                      key={r.name}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-400 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm text-indigo-600 dark:text-indigo-400">{r.name}</span>
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500">
                          <Star className="w-3.5 h-3.5" /> {r.stars}
                        </span>
                      </div>
                      {r.description && <p className="text-xs text-slate-500 mt-1">{r.description}</p>}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
