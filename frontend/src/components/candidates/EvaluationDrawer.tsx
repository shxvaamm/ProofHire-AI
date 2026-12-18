import { AlertTriangle, CheckCircle2, ExternalLink, HelpCircle, Star, X } from 'lucide-react';
import type { Candidate } from '../../types';
import { ScoreBadge } from './ScoreBadge';

interface EvaluationDrawerProps {
  candidate: Candidate | null;
  onClose: () => void;
}

export function EvaluationDrawer({ candidate, onClose }: EvaluationDrawerProps) {
  if (!candidate) return null;
  const ev = candidate.evaluation;
  const gaps = ev?.gaps ?? (ev as any)?.weaknesses ?? [];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70">
      <div className="bg-[#09090B] w-full max-w-4xl h-full overflow-y-auto shadow-2xl border-l border-white/10 flex flex-col">
        <div className="bg-[#111114] border-b border-white/10 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={candidate.avatar_url || `https://github.com/${candidate.github_username}.png`}
              alt={candidate.github_username}
              className="w-10 h-10 rounded-full object-cover bg-zinc-800 border border-white/10"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 className="text-sm font-semibold text-zinc-100 truncate">
                  {candidate.full_name || candidate.github_username}
                </h2>
                <span className="px-2 py-0.5 rounded-sm text-[11px] font-medium bg-white/5 text-zinc-300 border border-white/10">
                  {candidate.status}
                </span>
              </div>
              <a
                href={`https://github.com/${candidate.github_username}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-blue-400"
              >
                @{candidate.github_username}
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {ev && <ScoreBadge score={ev.overall_score} />}
            <button
              onClick={onClose}
              className="p-1.5 rounded-md border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5"
              aria-label="Close drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 space-y-4">
            <div className="bg-[#111114] border border-white/10 rounded-lg p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
                Candidate Profile
              </h3>
              <dl className="space-y-2 text-xs">
                <div className="flex justify-between">
                  <dt className="text-zinc-500">GitHub</dt>
                  <dd className="font-medium text-zinc-200">@{candidate.github_username}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500">Public Repos</dt>
                  <dd className="font-medium text-zinc-200">{candidate.github_summary?.public_repos ?? '—'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500">Followers</dt>
                  <dd className="font-medium text-zinc-200">{candidate.github_summary?.followers ?? '—'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-zinc-500">Applied</dt>
                  <dd className="font-medium text-zinc-200">
                    {new Date(candidate.created_at).toLocaleDateString()}
                  </dd>
                </div>
              </dl>
              {candidate.bio && (
                <p className="mt-3 pt-3 border-t border-white/10 text-xs text-zinc-400">
                  {candidate.bio}
                </p>
              )}
            </div>

            {candidate.github_summary?.top_repos && candidate.github_summary.top_repos.length > 0 && (
              <div className="bg-[#111114] border border-white/10 rounded-lg p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-3">
                  Analyzed Repositories
                </h3>
                <div className="space-y-2">
                  {candidate.github_summary.top_repos.map((r) => (
                    <a
                      key={r.name}
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="block p-2.5 rounded-md border border-white/10 hover:border-blue-500/50 transition-colors"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-blue-400 truncate">{r.name}</span>
                        <span className="inline-flex items-center gap-1 text-zinc-500 shrink-0 ml-2">
                          <Star className="w-3 h-3" /> {r.stars}
                        </span>
                      </div>
                      {r.description && (
                        <p className="text-[11px] text-zinc-400 mt-1 line-clamp-2">{r.description}</p>
                      )}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-7 space-y-4">
            <div className="p-3 rounded-md bg-[#111114] border border-white/10 text-xs text-zinc-400">
              <strong className="text-zinc-200">Decision-Support Notice:</strong> AI scores are generated from public GitHub repositories and provided resume text to support recruiter decisions, not replace human judgment.
            </div>

            {!ev ? (
              <div className="bg-[#111114] border border-white/10 rounded-lg p-6 text-center text-xs text-zinc-500">
                No AI evaluation recorded for this candidate yet.
              </div>
            ) : (
              <>
                <div className="bg-[#111114] border border-white/10 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                      AI Match Breakdown
                    </h3>
                    <span className="text-[11px] text-zinc-500">
                      Evaluated {new Date(ev.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="space-y-2.5">
                    {Object.entries(ev.score_breakdown).map(([key, val]) => (
                      <div key={key}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="capitalize text-zinc-400">{key.replace('_', ' ')}</span>
                          <span className="font-semibold text-zinc-100">{val}/100</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-sm overflow-hidden">
                          <div className="h-full bg-blue-500" style={{ width: `${val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-[#111114] border border-white/10 rounded-lg p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 mb-2.5">
                    Skills Match
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {ev.verified_skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-sm text-[11px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                        {s}
                      </span>
                    ))}
                    {ev.missing_skills.map((s) => (
                      <span key={s} className="px-2 py-0.5 rounded-sm text-[11px] font-medium bg-white/5 text-zinc-500 border border-white/10 line-through">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-[#111114] border border-white/10 rounded-lg p-4 space-y-3">
                  <div>
                    <h3 className="text-xs font-semibold flex items-center gap-1.5 text-emerald-400 mb-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Strengths
                    </h3>
                    <ul className="space-y-1 text-xs text-zinc-300 list-disc pl-4">
                      {ev.strengths.map((item, i) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-white/10">
                    <h3 className="text-xs font-semibold flex items-center gap-1.5 text-amber-400 mb-1.5">
                      <AlertTriangle className="w-3.5 h-3.5" /> Skill Gaps &amp; Risks
                    </h3>
                    <ul className="space-y-1 text-xs text-zinc-300 list-disc pl-4">
                      {gaps.map((item: string, i: number) => <li key={i}>{item}</li>)}
                    </ul>
                  </div>
                </div>

                <div className="bg-[#111114] border border-white/10 rounded-lg p-4">
                  <h3 className="text-xs font-semibold flex items-center gap-1.5 text-blue-400 mb-2.5">
                    <HelpCircle className="w-3.5 h-3.5" /> Repo-Grounded Interview Questions
                  </h3>
                  <div className="space-y-2">
                    {ev.interview_questions.map((q, i) => (
                      <div key={i} className="p-2.5 rounded-md bg-[#09090B] border border-white/10 text-xs text-zinc-300">
                        <span className="font-semibold text-blue-400 mr-1">Q{i + 1}.</span>
                        {q}
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
