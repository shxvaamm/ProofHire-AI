import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { ScoreBadge } from '../components/candidates/ScoreBadge';
import { EvaluationDrawer } from '../components/candidates/EvaluationDrawer';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import type { Candidate } from '../types';

interface CandidateWithJob extends Candidate {
  job_title: string;
}

export function CandidatesPage() {
  const { token } = useAuth();
  const [candidates, setCandidates] = useState<CandidateWithJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<Candidate | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const { jobs } = await api.getJobs(token);
        const details = await Promise.all(jobs.map((j) => api.getJobDetail(token, j.id)));
        const all: CandidateWithJob[] = details.flatMap((d) =>
          d.candidates.map((c) => ({ ...c, job_title: d.job.title }))
        );
        setCandidates(all);
      } finally {
        setLoading(false);
      }
    })();
  }, [token]);

  const filtered = candidates.filter(
    (c) =>
      (c.full_name || c.github_username).toLowerCase().includes(search.toLowerCase()) ||
      c.job_title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout title="Candidates">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search candidates or roles..."
            className="w-full pl-8 pr-3 py-1.5 bg-[#111114] border border-white/10 rounded-md text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>
        <span className="text-xs text-zinc-500">{filtered.length} candidates</span>
      </div>

      <div className="bg-[#111114] border border-white/10 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-white/[0.02] text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                <th className="py-2.5 px-4">Candidate</th>
                <th className="py-2.5 px-4">Applied Position</th>
                <th className="py-2.5 px-4">Score</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Report</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-xs">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-zinc-500">Loading candidates...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-zinc-500">
                    No candidates found. Add candidates inside a{' '}
                    <Link to="/jobs" className="text-blue-400 hover:underline">Job Pipeline</Link>.
                  </td>
                </tr>
              ) : (
                filtered.map((c) => (
                  <tr key={c.id} className="hover:bg-white/[0.03]">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={c.avatar_url || `https://github.com/${c.github_username}.png`}
                          alt={c.github_username}
                          className="w-7 h-7 rounded-full object-cover bg-zinc-800"
                        />
                        <div>
                          <div className="font-medium text-zinc-100">{c.full_name || c.github_username}</div>
                          <div className="text-[11px] text-zinc-500">@{c.github_username}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-zinc-400">{c.job_title}</td>
                    <td className="py-3 px-4"><ScoreBadge score={c.evaluation?.overall_score ?? 0} /></td>
                    <td className="py-3 px-4 text-zinc-400">{c.status}</td>
                    <td className="py-3 px-4 text-right">
                      <button onClick={() => setSelected(c)} className="text-blue-400 font-medium hover:underline">
                        View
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
