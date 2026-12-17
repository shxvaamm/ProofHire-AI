import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { AddCandidateModal } from '../components/candidates/AddCandidateModal';
import { CandidateTable } from '../components/candidates/CandidateTable';
import { EvaluationDrawer } from '../components/candidates/EvaluationDrawer';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import type { Candidate, CandidateStatus, Job } from '../types';

export function JobDetailPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const { token } = useAuth();
  const { showToast } = useToast();

  const [job, setJob] = useState<Job | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'All' | CandidateStatus>('All');
  const [addOpen, setAddOpen] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);

  useEffect(() => {
    if (!jobId) return;
    setLoading(true);
    api
      .getJobDetail(token, jobId)
      .then((res) => {
        setJob(res.job);
        setCandidates(res.candidates);
      })
      .catch((err) => showToast(err.message || 'Failed to load job', 'error'))
      .finally(() => setLoading(false));
  }, [jobId, token]);

  const handleEvaluate = async (payload: { github_username: string; resume_text?: string }) => {
    if (!jobId) return;
    const { candidate } = await api.evaluateCandidate(token, jobId, payload);
    setCandidates((prev) => [candidate, ...prev]);
    showToast(`Evaluated @${payload.github_username} successfully!`, 'success');
  };

  const handleStatusChange = async (candidateId: string, status: CandidateStatus) => {
    await api.updateCandidateStatus(token, candidateId, status);
    setCandidates((prev) => prev.map((c) => (c.id === candidateId ? { ...c, status } : c)));
    showToast(`Status updated to ${status}`, 'info');
  };

  const filtered = filter === 'All' ? candidates : candidates.filter((c) => c.status === filter);

  return (
    <AppLayout>
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-900 dark:hover:text-white mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Pipelines
      </Link>

      {loading ? (
        <div className="h-40 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
      ) : job ? (
        <>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300 mb-2">
                  {job.seniority}
                </span>
                <h1 className="text-2xl font-bold">{job.title}</h1>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl">
                  {job.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {job.required_skills.map((s) => (
                    <span
                      key={s}
                      className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setAddOpen(true)}
                className="shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white"
              >
                <Plus className="w-4 h-4" />
                Evaluate Candidate
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-1">
            {(['All', 'Shortlisted', 'Evaluated', 'Rejected'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-colors ${
                  filter === tab
                    ? 'bg-indigo-600 text-white'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <CandidateTable
            candidates={filtered}
            onSelect={setSelectedCandidate}
            onStatusChange={handleStatusChange}
          />
        </>
      ) : (
        <p className="text-slate-500">Job not found.</p>
      )}

      <AddCandidateModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        onEvaluate={handleEvaluate}
      />

      <EvaluationDrawer
        candidate={selectedCandidate}
        onClose={() => setSelectedCandidate(null)}
      />
    </AppLayout>
  );
}
