import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code2, Github, ShieldCheck, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const BG_URL =
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/35281788-af1d-4637-b2bf-24ebe55f11bb.png';

export function LandingPage() {
  const { user } = useAuth();
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    while (svg.firstChild) svg.removeChild(svg.firstChild);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COLS = 96;
    const DOT = 8;
    const GAP = 7;
    const STEP = DOT + GAP;
    const MAX_DOTS = 22;
    const BASE_Y = 380;

    const columns: Array<{ norm: number; rest: number; c: number; rects: SVGRectElement[] }> = [];
    const rowColors: string[] = [];
    for (let r = 0; r < MAX_DOTS; r++) {
      const t = r / (MAX_DOTS - 1);
      rowColors.push(
        `rgb(${Math.round(235 - t * 165)},${Math.round(252 - t * 32)},${Math.round(255 - t * 19)})`
      );
    }

    for (let c = 0; c < COLS; c++) {
      const x = c * STEP + 4;
      const norm = (c - COLS * 0.5) / (COLS * 0.5);
      const rest = Math.max(3, Math.round(12 - Math.abs(norm) * 6 + Math.sin(c * 0.35) * 2));
      const slant = Math.round(norm * 2);
      const rects: SVGRectElement[] = [];

      for (let r = 0; r < MAX_DOTS; r++) {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', String(x));
        rect.setAttribute('y', String(BASE_Y - (r + slant) * STEP));
        rect.setAttribute('width', String(DOT));
        rect.setAttribute('height', String(DOT));
        rect.setAttribute('rx', '1.5');
        rect.setAttribute('fill', rowColors[r]);
        rect.setAttribute('opacity', r < rest ? (0.28 + 0.55 * (r / MAX_DOTS)).toFixed(2) : '0');
        svg.appendChild(rect);
        rects.push(rect);
      }
      columns.push({ c, norm: Math.abs(norm), rest, rects });
    }

    if (reducedMotion) return;

    const clock = document.documentElement.animate(
      [{ opacity: 1 }, { opacity: 1 }],
      { duration: 3600000, iterations: Infinity }
    );

    let rafId = 0;
    const envelope = (tSec: number) => {
      const cycle = tSec % 2.6;
      if (cycle > 2.2) return 0.05;
      const syllable = 0.5 + 0.5 * Math.sin(tSec * 2 * Math.PI * 6.0);
      return Math.sin((cycle / 2.2) * Math.PI) * (0.35 + 0.65 * syllable);
    };

    const frame = () => {
      const tSec = (Number(clock.currentTime) || 0) / 1000;
      for (let i = 0; i < columns.length; i++) {
        const col = columns[i];
        const delayedT = Math.max(0, tSec - col.norm * 0.18);
        const env = envelope(delayedT);
        const wobble = 0.65 + 0.35 * Math.sin(delayedT * 2.1 + col.c * 0.45);
        const height = Math.min(MAX_DOTS, col.rest + Math.round(env * wobble * 4));
        for (let r = 0; r < MAX_DOTS; r++) {
          col.rects[r].setAttribute(
            'opacity',
            r < height ? (0.28 + 0.55 * (r / MAX_DOTS)).toFixed(2) : '0'
          );
        }
      }
      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(rafId);
      clock.cancel();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#09131F] text-zinc-100 overflow-hidden">
      {/* 3-Slice Navy-to-Cyan Glow Background */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div
          className="absolute top-0 left-0 right-0 h-[36%] bg-no-repeat"
          style={{
            backgroundImage: `url(${BG_URL})`,
            backgroundSize: '100% 300%',
            backgroundPosition: '50% 0%',
          }}
        />
        <div
          className="absolute top-[34%] left-0 right-0 h-[38%] bg-no-repeat"
          style={{
            backgroundImage: `url(${BG_URL})`,
            backgroundSize: '100% 420%',
            backgroundPosition: '50% 52%',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[36%] bg-no-repeat"
          style={{
            backgroundImage: `url(${BG_URL})`,
            backgroundSize: '100% 300%',
            backgroundPosition: '50% 100%',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0px, black 40px)',
            maskImage: 'linear-gradient(to bottom, transparent 0px, black 40px)',
          }}
        />
        <svg
          ref={svgRef}
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 w-full h-[46vh] opacity-80"
        />
      </div>

      <header className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-bold text-lg text-white">ProofHire AI</span>
        </div>
        <Link
          to={user ? '/dashboard' : '/login'}
          className="px-4 py-2 rounded-lg text-sm font-medium bg-blue-600 hover:bg-blue-500 text-white transition-colors"
        >
          {user ? 'Open Dashboard' : 'Sign In'}
        </Link>
      </header>

      <main className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 pt-16 pb-24 text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight mb-6 text-white">
          Hire by <span className="text-[#46DCEC]">Proof-of-Work</span>,
          <br />
          Not Resume Buzzwords.
        </h1>

        <p className="text-lg text-slate-300 max-w-2xl mx-auto mb-10">
          ProofHire AI scans a candidate&apos;s public GitHub repositories, code architecture, and READMEs against your Job Description—delivering verified skill matrices and repo-grounded interview questions in seconds.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
          <Link
            to={user ? '/dashboard' : '/login'}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg text-base font-semibold bg-blue-600 hover:bg-blue-500 text-white transition-all"
          >
            Launch Recruiter Workspace
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="p-6 rounded-xl bg-[#09131F]/75 backdrop-blur-md border border-white/15">
            <Github className="w-8 h-8 text-[#46DCEC] mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-white">Live GitHub Scanning</h3>
            <p className="text-sm text-slate-300">
              Automatically fetches non-fork repositories, languages, stars, and READMEs for any candidate username.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#09131F]/75 backdrop-blur-md border border-white/15">
            <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-white">Verified Skill Matrix</h3>
            <p className="text-sm text-slate-300">
              Distinguishes skills proven in real code from skills merely claimed on a resume.
            </p>
          </div>
          <div className="p-6 rounded-xl bg-[#09131F]/75 backdrop-blur-md border border-white/15">
            <Code2 className="w-8 h-8 text-amber-400 mb-4" />
            <h3 className="font-semibold text-lg mb-2 text-white">Repo-Grounded Interviews</h3>
            <p className="text-sm text-slate-300">
              Generates 5 custom technical interview questions referencing the candidate&apos;s actual projects.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
