import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Github, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function LandingPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      <header className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-bold text-lg">ProofHire AI</span>
        </div>
        <Link
          to={user ? '/dashboard' : '/login'}
          className="px-4 py-2 rounded-xl text-sm font-medium bg-indigo-600 hover:bg-indigo-700 text-white transition-colors"
        >
          {user ? 'Open Dashboard' : 'Sign In'}
        </Link>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-24 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 text-xs font-semibold mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Inspired by Kello • Powered by Gemini 2.5 Flash & GitHub API
        </div>

        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-6">
          Hire by <span className="text-indigo-600 dark:text-indigo-400">Proof-of-Work</span>,
          <br />
          Not Resume Buzzwords.
        </h1>

        <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
          ProofHire AI scans a candidate&apos;s public GitHub repositories, code architecture, and READMEs against your Job Description—delivering verified skill matrices and repo-grounded interview questions in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link
            to={user ? '/dashboard' : '/login'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-base font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-600/20 transition-all"
          >
            Launch Recruiter Workspace
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <Github className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Live GitHub Scanning</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Automatically fetches non-fork repositories, languages, stars, and READMEs for any candidate username.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <ShieldCheck className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Verified Skill Matrix</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Distinguishes skills proven in real code from skills merely claimed on a resume.
            </p>
          </div>
          <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <Code2 className="w-8 h-8 text-amber-600 dark:text-amber-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2">Repo-Grounded Interviews</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Generates 5 custom technical interview questions referencing the candidate&apos;s actual projects.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
