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
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#356AE6] hover:bg-[#2957C8] text-white transition-colors"
        >
          <Plus className="w-3.5 h-3.5" />
          New job
        </button>
      }
    >
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-slate-900">Overview</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Welcome back{user?.email ? `, ${user.email}` : ''}. Here is your recruiting pipeline summary.
        </p>
      </div>

      {error && (
        <div className="mb-6 p-3 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center justify-between">
          <span>{error}</span>
          <button onClick={loadJobs} className="underline font-medium">Retry</button>
        </div>
      )}

      {/* KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Active Jobs', value: jobs.length, icon: Briefcase },
          { label: 'Total Candidates', value: totalCandidates, icon: Users },
          { label: 'Pending Reviews', value: pendingReviews, icon: Clock },
          { label: 'Shortlisted', value: shortlistedCount, icon: CheckCircle2 },
        ].map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="bg-white border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-xs font-medium">{kpi.label}</span>
                <Icon className="w-4 h-4 text-slate-400" />
              </div>
              <div className="text-2xl font-semibold text-slate-900">
                {loading ? '—' : kpi.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Main Grid: Activity + Recent Jobs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recruitment Activity */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">Recruitment Activity</h3>
              <p className="text-xs text-slate-500">Pipeline volume across active roles</p>
            </div>
            <Link to="/jobs" className="text-xs font-medium text-[#356AE6] hover:underline">
              View all jobs
            </Link>
          </div>

          {loading ? (
            <div className="h-44 bg-slate-100 rounded-md animate-pulse" />
          ) : jobs.length === 0 ? (
            <div className="h-44 border border-dashed border-slate-200 rounded-md flex flex-col items-center justify-center text-center p-4">
              <p className="text-xs font-medium text-slate-600">No active job pipelines</p>
              <button
                onClick={() => setModalOpen(true)}
                className="mt-2 text-xs font-medium text-[#356AE6] hover:underline"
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
                      <Link to={`/jobs/${job.id}`} className="font-medium text-slate-800 hover:text-[#356AE6] truncate">
                        {job.title}
                      </Link>
                      <span className="text-slate-500 shrink-0 ml-2">{count} candidates</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-sm overflow-hidden">
                      <div className="h-full bg-[#356AE6] rounded-sm" style={{ width: `${widthPct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Job Openings & Quick Actions */}
        <div className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Recent Job Openings</h3>
            {loading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => <div key={i} className="h-10 bg-slate-100 rounded-md animate-pulse" />)}
              </div>
            ) : jobs.length === 0 ? (
              <p className="text-xs text-slate-500">No job openings yet.</p>
            ) : (
              <div className="divide-y divide-slate-100">
                {jobs.slice(0, 4).map((job) => (
                  <Link
                    key={job.id}
                    to={`/jobs/${job.id}`}
                    className="py-2.5 flex items-center justify-between group"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-slate-900 group-hover:text-[#356AE6] truncate">
                        {job.title}
                      </div>
                      <div className="text-[11px] text-slate-500">{job.seniority}</div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#356AE6] shrink-0" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 mt-4 border-t border-slate-100 flex flex-col gap-2">
            <button
              onClick={() => setModalOpen(true)}
              className="w-full py-2 px-3 rounded-md text-xs font-medium bg-slate-900 hover:bg-slate-800 text-white transition-colors"
            >
              + Create Job Opening
            </button>
            <Link
              to="/candidates"
              className="w-full py-2 px-3 rounded-md text-xs font-medium border border-slate-200 hover:bg-slate-50 text-slate-700 text-center transition-colors"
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
