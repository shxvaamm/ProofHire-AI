import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Briefcase, CheckCircle2, Clock, Plus, Users } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { CreateJobModal } from '../components/jobs/CreateJobModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import type { Candidate, Job } from '../types';

export function DashboardPage() {
  const { token, user } = useAuth();
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modalOpen, setModalOpen] = useState(false);

  const loadJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await api.getJobs(token);
      setJobs(res.jobs);
      const details = await Promise.all(res.jobs.map((j) => api.getJobDetail(token, j.id)));
      setCandidates(details.flatMap((d) => d.candidates));
    } catch (err: any) {
      setError(err.message || 'Failed to load workspace data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadJobs();
  }, [token]);

  const handleCreate = async (payload: { title: string; description: string }) => {
    const { job } = await api.createJob(token, payload);
    setJobs((prev) => [job, ...prev]);
    showToast('Job created', 'success');
  };

  const totalCandidates = candidates.length;
  const pendingReviews = candidates.filter((c) => c.status === 'Evaluated').length;
  const shortlistedCount = candidates.filter((c) => c.status === 'Shortlisted').length;

  return (
    <AppLayout
      title="Overview"
      actions={
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          New job
        </button>
      }
    >
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-zinc-100">Overview</h2>
        <p className="text-xs text-zinc-400 mt-0.5">
          Welcome back{user?.email ? `, ${user.email}` : ''}. Here is your recruiting pipeline summary.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-md bg-rose-500/10 border border-rose-500/25 text-rose-400 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button onClick={loadJobs} className="underline font-medium">Retry</button>
        </div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active Jobs', value: jobs.length, icon: Briefcase },
          { label: 'Total Candidates', value: totalCandidates, icon: Users },
          { label: 'Pending Reviews', value: pendingReviews, icon: Clock },
          { label: 'Shortlisted', value: shortlistedCount, icon: CheckCircle2 },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-[#111114] border border-white/10 rounded-lg p-4">
              <div className="flex items-center justify-between text-zinc-400 mb-2">
                <span className="text-xs font-medium">{kpi.label}</span>
                <Icon className="w-4 h-4 text-zinc-500" />
              </div>
              <div className="text-2xl font-semibold text-zinc-100">
                {loading ? '—' : kpi.value}
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#111114] border border-white/10 rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-zinc-100">Recruitment Activity</h3>
              <p className="text-xs text-zinc-500">Pipeline volume across active roles</p>
            </div>
            <Link to="/jobs" className="text-xs font-medium text-blue-400 hover:underline">
              View all jobs
            </Link>
          </div>

          {loading ? (
            <div className="h-44 bg-white/5 rounded-md animate-pulse" />
          ) : jobs.length === 0 ? (
            <div className="h-44 border border-dashed border-white/10 rounded-md flex flex-col items-center justify-center text-center p-4">
              <p className="text-xs font-medium text-zinc-400">No active job pipelines</p>
              <button
                onClick={() => setModalOpen(true)}
                className="mt-2 text-xs font-medium text-blue-400 hover:underline"
              >
                Create your first job
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.slice(0, 5).map((job) => {
                const count = job.candidate_count ?? 0;
                const widthPct = Math.min(100, Math.max(8, count * 20));
                return (
                  <div key={job.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <Link to={`/jobs/${job.id}`} className="font-medium text-zinc-200 hover:text-blue-400 truncate">
                        {job.title}
                      </Link>
                      <span className="text-zinc-500 shrink-0 ml-2">{count} candidates</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-sm overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-sm" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="bg-[#111114] border border-white/10 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-zinc-100 mb-3">Recent Job Openings</h3>
            {loading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => <div key={i} className="h-10 bg-white/5 rounded-md animate-pulse" />)}
              </div>
            ) : jobs.length === 0 ? (
              <p className="text-xs text-zinc-500">No job openings yet.</p>
            ) : (
              <div className="divide-y divide-white/10">
                {jobs.slice(0, 4).map((job) => (
                  <Link
                    key={job.id}
                    to={`/jobs/${job.id}`}
                    className="py-2.5 flex items-center justify-between group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-zinc-200 group-hover:text-blue-400 truncate">
                        {job.title}
                      </div>
                      <div className="text-[11px] text-zinc-500">{job.seniority}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-blue-400 shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 mt-4 border-t border-white/10 flex flex-col gap-2">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full py-2 px-3 rounded-md text-xs font-medium bg-zinc-100 hover:bg-white text-zinc-900 transition-colors"
            >
              + Create Job Opening
            </button>
            <Link
              to="/candidates"
              className="w-full py-2 px-3 rounded-md text-xs font-medium border border-white/10 hover:bg-white/5 text-zinc-300 text-center transition-colors"
            >
              Browse Candidates
            </Link>
          </div>
        </div>
      </div>

      <CreateJobModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </AppLayout>
  );
}
