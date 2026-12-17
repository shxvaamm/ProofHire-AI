import { useEffect, useState } from 'react';
import { Briefcase, Plus, Users } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { JobCard } from '../components/jobs/JobCard';
import { CreateJobModal } from '../components/jobs/CreateJobModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import type { Job } from '../types';

export function DashboardPage() {
  const { token } = useAuth();
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const loadJobs = async () => {
    setLoading(true);
    try {
      const res = await api.getJobs(token);
      setJobs(res.jobs);
    } catch (err: any) {
      showToast(err.message || 'Failed to load jobs', 'error');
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
    showToast('Job pipeline created & skills extracted!', 'success');
  };

  const handleDelete = async (id: string) => {
    await api.deleteJob(token, id);
    setJobs((prev) => prev.filter((j) => j.id !== id));
    showToast('Job deleted', 'info');
  };

  const totalCandidates = jobs.reduce((acc, j) => acc + (j.candidate_count ?? 0), 0);

  return (
    <AppLayout>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Hiring Pipelines</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Create job descriptions and evaluate candidates by their GitHub proof-of-work.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Job Pipeline
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <Briefcase className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Active Job Pipelines</div>
            <div className="text-2xl font-bold">{jobs.length}</div>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex items-center gap-4">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs text-slate-500">Total Candidates Evaluated</div>
            <div className="text-2xl font-bold">{totalCandidates}</div>
          </div>
        </div>
      </div>

      {/* Jobs Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-52 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse" />
          ))}
        </div>
      ) : jobs.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-12 text-center">
          <p className="font-medium text-slate-700 dark:text-slate-300">No job pipelines yet</p>
          <p className="text-sm text-slate-500 mt-1 mb-4">Create your first job description to start evaluating candidates.</p>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 text-white"
          >
            <Plus className="w-4 h-4" /> Create Job
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} onDelete={handleDelete} />
          ))}
        </div>
      )}

      <CreateJobModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </AppLayout>
  );
}
