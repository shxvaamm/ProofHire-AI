export function ScoreBadge({ score }: { score: number }) {
  const color =
    score >= 80
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25'
      : score >= 60
      ? 'bg-amber-500/10 text-amber-400 border-amber-500/25'
      : 'bg-rose-500/10 text-rose-400 border-rose-500/25';

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-xs font-semibold border ${color}`}>
      {score}/100
    </span>
  );
}
