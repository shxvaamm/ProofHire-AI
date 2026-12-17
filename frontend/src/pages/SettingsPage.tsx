import { AppLayout } from '../components/layout/AppLayout';
import { useAuth } from '../context/AuthContext';

export function SettingsPage() {
  const { user } = useAuth();

  return (
    <AppLayout title="Settings">
      <div className="max-w-xl bg-white border border-slate-200 rounded-lg p-6">
        <h2 className="text-sm font-semibold text-slate-900 mb-1">Workspace Settings</h2>
        <p className="text-xs text-slate-500 mb-6">Manage your recruiter account and evaluation preferences.</p>

        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-medium text-slate-700 mb-1">Recruiter Email</label>
            <input
              type="text"
              readOnly
              value={user?.email ?? ''}
              className="w-full px-3 py-2 rounded-md border border-slate-200 bg-slate-50 text-slate-600"
            />
          </div>
          <div>
            <label className="block font-medium text-slate-700 mb-1">AI Evaluation Model</label>
            <input
              type="text"
              readOnly
              value="Google Gemini 3.5 Flash Lite (Backend Managed)"
              className="w-full px-3 py-2 rounded-md border border-slate-200 bg-slate-50 text-slate-600"
            />
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
