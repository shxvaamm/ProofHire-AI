import { ExternalLink, Eye } from 'lucide-react';
import type { Candidate, CandidateStatus } from '../../types';
import { ScoreBadge } from './ScoreBadge';

interface CandidateTableProps {
  candidates: Candidate[];
  onSelect: (candidate: Candidate) => void;
  onStatusChange: (candidateId: string, status: CandidateStatus) => void;
}

export function CandidateTable({ candidates, onSelect, onStatusChange }: CandidateTableProps) {
  if (candidates.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-12 text-center">
        <p className="text-slate-600 dark:text-slate-400 font-medium">No candidates evaluated yet.</p>
        <p className="text-sm text-slate-400 mt-1">Click "Evaluate Candidate" to scan a GitHub profile.</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 bg-slate-50/70 dark:bg-slate-950/40">
              <th className="py-3.5 px-4 font-semibold">Candidate</th>
              <th className="py-3.5 px-4 font-semibold">Match Score</th>
              <th className="py-3.5 px-4 font-semibold hidden md:table-cell">Verified Skills</th>
              <th className="py-3.5 px-4 font-semibold">Status</th>
              <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {candidates.map((c) => (
              <tr
                key={c.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
              >
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={c.avatar_url || `https://github.com/${c.github_username}.png`}
                      alt={c.github_username}
                      className="w-9 h-9 rounded-full object-cover bg-slate-200"
                    />
                    <div>
                      <div className="font-medium text-slate-900 dark:text-white">
                        {c.full_name || c.github_username}
                      </div>
                      <a
                        href={`https://github.com/${c.github_username}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-indigo-600"
                      >
                        @{c.github_username}
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <ScoreBadge score={c.evaluation?.overall_score ?? 0} />
                </td>
                <td className="py-3.5 px-4 hidden md:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {(c.evaluation?.verified_skills ?? []).slice(0, 3).map((s) => (
                      <span
                        key={s}
                        className="px-2 py-0.5 text-xs rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="py-3.5 px-4">
                  <select
                    value={c.status}
                    onChange={(e) => onStatusChange(c.id, e.target.value as CandidateStatus)}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950"
                  >
                    <option value="Evaluated">Evaluated</option>
                    <option value="Shortlisted">Shortlisted</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => onSelect(c)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:text-indigo-300"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Report
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
