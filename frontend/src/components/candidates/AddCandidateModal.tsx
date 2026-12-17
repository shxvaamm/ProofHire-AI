import { useState, type ChangeEvent, type FormEvent } from 'react';
import { FileUp, Github, Sparkles, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../lib/api';

interface AddCandidateModalProps {
  open: boolean;
  onClose: () => void;
  onEvaluate: (payload: { github_username: string; resume_text?: string }) => Promise<void>;
}

export function AddCandidateModal({ open, onClose, onEvaluate }: AddCandidateModalProps) {
  const { token } = useAuth();
  const [username, setUsername] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [parsingFile, setParsingFile] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  if (!open) return null;

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setParsingFile(true);
    try {
      const res = await api.parseResume(token, file);
      setResumeText(res.text);
    } catch (err: any) {
      setError(err.message || 'Failed to parse resume file');
    } finally {
      setParsingFile(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    const clean = username.trim().replace(/^@/, '');
    if (!clean) {
      setError('GitHub username is required.');
      return;
    }
    setSubmitting(true);
    try {
      await onEvaluate({
        github_username: clean,
        resume_text: resumeText.trim() || undefined,
      });
      setUsername('');
      setResumeText('');
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to evaluate candidate');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-xl animate-fade-in">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Evaluate Candidate Proof-of-Work</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-sm">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-1.5">GitHub Username</label>
            <div className="relative">
              <Github className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. torvalds or vercel"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-medium">
                Resume / Bio Text <span className="text-slate-400 font-normal">(Optional)</span>
              </label>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-600 dark:text-indigo-400 cursor-pointer hover:underline">
                <FileUp className="w-3.5 h-3.5" />
                {parsingFile ? 'Parsing...' : 'Upload PDF/DOCX'}
                <input
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>
            <textarea
              rows={4}
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste candidate's resume text to cross-verify claimed skills against their actual GitHub code..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm font-medium border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-60"
            >
              <Sparkles className="w-4 h-4" />
              {submitting ? 'Scanning GitHub & AI...' : 'Run AI Evaluation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
