import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Circle, Eye, EyeOff, Github } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_081238_406ed0e3-5d83-436e-a512-0bbff7ec5b95.mp4';

export function LoginPage() {
  const { signIn, signUp, signInDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!email || password.length < 6) {
      showToast('Enter a valid email and password (min 6 chars).', 'error');
      return;
    }
    setLoading(true);
    const { error } = isSignUp ? await signUp(email, password) : await signIn(email, password);
    setLoading(false);
    if (error) {
      showToast(error, 'error');
      return;
    }
    showToast(isSignUp ? 'Account created!' : 'Welcome back!', 'success');
    navigate('/dashboard');
  };

  const handleDemo = () => {
    signInDemo();
    showToast('Signed in with Demo Recruiter account', 'info');
    navigate('/dashboard');
  };

  return (
    <main className="flex min-h-screen w-full bg-black text-white selection:bg-white/30 p-2 lg:h-screen lg:overflow-hidden lg:p-4">
      {/* Left Column: Video Hero (No overlay) */}
      <div className="hidden lg:flex w-[52%] relative flex-col items-center justify-end pb-28 px-12 rounded-3xl overflow-hidden shadow-2xl h-full">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={VIDEO_URL} type="video/mp4" />
        </video>

        <div className="relative z-10 w-full max-w-xs space-y-6">
          <div className="flex items-center gap-2.5">
            <Circle className="w-5 h-5 fill-white text-white" />
            <span className="text-xl font-semibold tracking-tight">ProofHire AI</span>
          </div>

          <div>
            <h2 className="text-4xl font-medium tracking-tight whitespace-nowrap">
              Join ProofHire
            </h2>
            <p className="text-white/75 text-sm leading-relaxed mt-2">
              Follow these 3 quick phases to activate your recruiting workspace.
            </p>
          </div>

          <div className="space-y-2.5">
            <StepItem number={1} text="Register your identity" active />
            <StepItem number={2} text="Create your job pipeline" />
            <StepItem number={3} text="Evaluate GitHub proof-of-work" />
          </div>
        </div>
      </div>

      {/* Right Column: Auth Form */}
      <div className="flex-1 flex flex-col items-center justify-center py-10 lg:py-6 px-4 sm:px-12 lg:px-16 overflow-y-auto">
        <div className="w-full max-w-md space-y-6">
          <div>
            <h1 className="text-3xl font-medium tracking-tight">
              {isSignUp ? 'Create New Profile' : 'Welcome Back'}
            </h1>
            <p className="text-white/50 text-sm mt-1">
              {isSignUp
                ? 'Input your basic details to begin evaluating candidates.'
                : 'Sign in to access your ProofHire AI workspace.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="recruiter@company.com"
                className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl h-11 px-4 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-white/20"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#1A1A1A] border border-white/10 rounded-xl h-11 px-4 pr-11 text-sm text-white placeholder:text-white/25 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-white/40 hover:text-white"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              <p className="text-[11px] text-white/40 mt-1.5">Requires at least 6 characters.</p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 bg-white text-black font-semibold rounded-xl hover:bg-white/90 active:scale-[0.99] transition-all disabled:opacity-60 mt-2"
            >
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <div className="relative flex items-center justify-center">
            <div className="w-full border-t border-white/10" />
            <span className="bg-black px-4 text-xs font-medium text-white/40 uppercase tracking-widest">
              Or
            </span>
          </div>

          <button
            type="button"
            onClick={handleDemo}
            className="w-full h-11 bg-black border border-white/15 rounded-xl text-sm font-medium text-white hover:bg-white/5 flex items-center justify-center gap-2 transition-colors"
          >
            <Github className="w-4 h-4" />
            Continue with Demo Account
          </button>

          <p className="text-center text-xs text-white/50">
            {isSignUp ? 'Member of the team?' : "Don't have an account?"}{' '}
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-white font-medium hover:underline"
            >
              {isSignUp ? 'Log in' : 'Sign up'}
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}

function StepItem({
  number,
  text,
  active = false,
}: {
  number: number;
  text: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium ${
        active
          ? 'bg-white text-black border border-white'
          : 'bg-[#1A1A1A] text-white'
      }`}
    >
      <span
        className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
          active ? 'bg-black text-white' : 'bg-white/10 text-white/50'
        }`}
      >
        {number}
      </span>
      <span>{text}</span>
    </div>
  );
}
