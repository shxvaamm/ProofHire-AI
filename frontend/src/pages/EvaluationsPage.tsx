import { useEffect, useState } from 'react';
import { AppLayout } from '../components/layout/AppLayout';
import { ScoreBadge } from '../components/candidates/ScoreBadge';
import { EvaluationDrawer } from '../components/candidates/EvaluationDrawer';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import type { Candidate } from '../types';

export function EvaluationsPage() {
  const { token } = useAuth();
  const [evaluated, setEvaluated] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Candidate | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { jobs } = await api.getJobs(token);
        const details = await Promise.all(jobs.map((j) => api.getJobDetail(token, j.id)));
        const all = details.flatMap((d) => d.candidates).filter((c) => Boolean(c.evaluation));
        setEvaluated(all);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  return (
    <AppLayout title="Evaluations">
      <div className="mb-4">
        <h2 className="text-sm font-semibold text-slate-900">AI Candidate Evaluations</h2>
        <p className="text-xs text-slate-500">
          AI assessments are decision-support tools and require human recruiter review.
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-4">Candidate</th>
                <th className="py-2.5 px-4">Overall Score</th>
                <th className="py-2.5 px-4">Verified Skills</th>
                <th className="py-2.5 px-4 text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {loading ? (
                <tr><td colSpan={4} className="py-8 text-center text-slate-400">Loading evaluations...</td></tr>
              ) : evaluated.length === 0 ? (
                <tr><td colSpan={4} className="py-8 text-center text-slate-500">No evaluations completed yet.</td></tr>
              ) : (
                evaluated.map((c) => (
                  <tr key={c.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-medium text-slate-900">
                      {c.full_name || c.github_username}
                    </td>
                    <td className="py-3 px-4">
                      <ScoreBadge score={c.evaluation?.overall_score ?? 0} />
                    </td>
                    <td className="py-3 px-4 text-slate-600">
                      {(c.evaluation?.verified_skills ?? []).slice(0, 4).join(', ') || '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => setSelected(c)}
                        className="text-[#356AE6] font-medium hover:underline"
                      >
                        Open Report
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <EvaluationDrawer candidate={selected} onClose={() => setSelected(null)} />
    </AppLayout>
  );
}
