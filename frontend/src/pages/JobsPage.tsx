import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2 } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { CreateJobModal } from '../components/jobs/CreateJobModal';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { api } from '../lib/api';
import type { Job } from '../types';

export function JobsPage() {
  const { token } = useAuth();
  const { showToast } = useToast();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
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
    showToast('Job created', 'success');
  };

  const handleDelete = async (id: string) => {
    await api.deleteJob(token, id);
    setJobs((prev) => prev.filter((j) => j.id !== id));
    showToast('Job deleted', 'info');
  };

  const filtered = jobs.filter((j) =>
    j.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout
      title="Jobs"
      actions={
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium bg-[#356AE6] hover:bg-[#2957C8] text-white"
        >
          <Plus className="w-3.5 h-3.5" />
          New job
        </button>
      }
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="relative max-w-xs w-full">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search jobs..."
            className="w-full pl-8 pr-3 py-1.5 bg-white border border-slate-200 rounded-md text-xs focus:outline-none focus:border-[#356AE6]"
          />
        </div>
        <span className="text-xs text-slate-500">{filtered.length} jobs</span>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-2.5 px-4">Role Title</th>
                <th className="py-2.5 px-4">Level</th>
                <th className="py-2.5 px-4">Candidates</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-400">Loading jobs...</td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-slate-500">No jobs found.</td>
                </tr>
              ) : (
                filtered.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50/70">
                    <td className="py-3 px-4 font-medium text-slate-900">
                      <Link to={`/jobs/${job.id}`} className="hover:text-[#356AE6]">
                        {job.title}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-slate-600">{job.seniority}</td>
                    <td className="py-3 px-4 text-slate-600">{job.candidate_count ?? 0}</td>
                    <td className="py-3 px-4">
                      <span className="inline-flex items-center px-2 py-0.5 rounded-sm text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Open
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-2">
                      <Link
                        to={`/jobs/${job.id}`}
                        className="text-[#356AE6] font-medium hover:underline"
                      >
                        Manage
                      </Link>
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="text-slate-400 hover:text-rose-600 inline-flex align-middle"
                        title="Delete job"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <CreateJobModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </AppLayout>
  );
}
