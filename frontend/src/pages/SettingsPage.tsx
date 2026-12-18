import { AppLayout } from '../components/layout/AppLayout';
import { useAuth } from '../context/AuthContext';

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <AppLayout title="Settings">
      <div className="max-w-xl bg-[#111114] border border-white/10 rounded-lg p-6">
        <h2 className="text-sm font-semibold text-zinc-100 mb-1">Workspace Settings</h2>
        <p className="text-xs text-zinc-400 mb-6">Manage your recruiter account and evaluation preferences.</p>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-medium text-zinc-300 mb-1">Recruiter Email</label>
            <input
              type="text"
              readOnly
              value={user?.email ?? ''}
              className="w-full px-3 py-2 rounded-md border border-white/10 bg-[#09090B] text-zinc-400"
            />
          </div>
          <div>
            <label className="block font-medium text-zinc-300 mb-1">AI Evaluation Model</label>
            <input
              type="text"
              readOnly
              value="Google Gemini 3.5 Flash Lite (Backend Managed)"
              className="w-full px-3 py-2 rounded-md border border-white/10 bg-[#09090B] text-zinc-400"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
