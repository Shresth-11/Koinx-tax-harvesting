import { useEffect, useRef, useState } from 'react';
import { ComputedGains } from '../types';

interface CapitalGainsCardProps {
  title: string;
  gains: ComputedGains;
  isAfterHarvesting?: boolean;
  savings?: number | null;
}

// ── Formatter ──────────────────────────────────────────────────────────────
const fmt = (value: number): string => {
  const abs = Math.abs(value);
  let s: string;
  if (abs >= 1_000_000) s = `$${(abs / 1_000_000).toFixed(2)}M`;
  else if (abs >= 1_000) s = `$${(abs / 1_000).toFixed(2)}K`;
  else s = `$${abs.toFixed(2)}`;
  return value < 0 ? `-${s}` : s;
};

// ── Animated number cell ────────────────────────────────────────────────────
const AnimatedValue = ({ value, blue }: { value: number; blue?: boolean }) => {
  const [display, setDisplay] = useState(value);
  const [flash, setFlash] = useState(false);
  const prev = useRef(value);

  useEffect(() => {
    if (prev.current === value) return;
    prev.current = value;
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 600);
    // Smooth count animation
    const start = display;
    const diff = value - start;
    const steps = 20;
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setDisplay(start + diff * (i / steps));
      if (i >= steps) { setDisplay(value); clearInterval(interval); }
    }, 16);
    return () => { clearInterval(interval); clearTimeout(t); };
  }, [value]); // eslint-disable-line

  const color = display < 0
    ? flash ? (blue ? 'text-red-300' : 'text-red-400') : (blue ? 'text-red-300' : 'text-red-400')
    : display > 0
    ? flash ? (blue ? 'text-green-300' : 'text-green-400') : (blue ? 'text-green-300' : 'text-green-400')
    : blue ? 'text-blue-200/60' : 'text-slate-500';

  return (
    <span className={`font-semibold text-sm num transition-colors duration-300 ${color} ${flash ? 'scale-110' : ''}`}
      style={{ display: 'inline-block', transition: 'transform 0.2s ease, color 0.3s ease' }}>
      {fmt(display)}
    </span>
  );
};

// ── Row ─────────────────────────────────────────────────────────────────────
const Row = ({
  label, stcg, ltcg, blue, divider,
}: {
  label: string; stcg: number; ltcg: number; blue?: boolean; divider?: boolean;
}) => (
  <div className={`grid grid-cols-3 items-center py-3 ${divider ? (blue ? 'border-b border-blue-500/20' : 'border-b border-white/[0.06]') : ''}`}>
    <span className={`text-sm ${blue ? 'text-blue-200/70' : 'text-slate-400'}`}>{label}</span>
    <div className="text-right"><AnimatedValue value={stcg} blue={blue} /></div>
    <div className="text-right"><AnimatedValue value={ltcg} blue={blue} /></div>
  </div>
);

// ── Main card ───────────────────────────────────────────────────────────────
const CapitalGainsCard = ({ title, gains, isAfterHarvesting = false, savings }: CapitalGainsCardProps) => {
  const b = isAfterHarvesting;

  return (
    <div className={`flex-1 min-w-0 rounded-2xl overflow-hidden ${b
      ? 'bg-gradient-to-br from-[#0e2444] to-[#091929] border border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.08)]'
      : 'bg-[#111827] border border-white/[0.07] shadow-lg'
    }`}>

      {/* Card header stripe */}
      <div className={`px-5 pt-5 pb-4 ${b ? 'border-b border-blue-500/20' : 'border-b border-white/[0.05]'}`}>
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${b ? 'bg-blue-400' : 'bg-slate-500'}`} />
          <h3 className={`text-sm font-semibold uppercase tracking-widest ${b ? 'text-blue-300' : 'text-slate-400'}`}>
            {title}
          </h3>
        </div>
      </div>

      <div className="px-5 pb-5 pt-3">
        {/* Column headers */}
        <div className="grid grid-cols-3 mb-1">
          <span />
          <span className={`text-[10px] font-bold uppercase tracking-widest text-right ${b ? 'text-blue-400/60' : 'text-slate-600'}`}>
            Short-term
          </span>
          <span className={`text-[10px] font-bold uppercase tracking-widest text-right ${b ? 'text-blue-400/60' : 'text-slate-600'}`}>
            Long-term
          </span>
        </div>

        <Row label="Profits"          stcg={gains.stcgProfits} ltcg={gains.ltcgProfits} blue={b} divider />
        <Row label="Losses"           stcg={gains.stcgLosses}  ltcg={gains.ltcgLosses}  blue={b} divider />
        <Row label="Net Capital Gains" stcg={gains.stcgNet}     ltcg={gains.ltcgNet}     blue={b} />

        {/* Realised / Effective */}
        <div className={`mt-4 pt-4 flex items-center justify-between rounded-xl px-4 py-3 ${
          b ? 'bg-blue-500/10 border border-blue-500/20' : 'bg-white/[0.03] border border-white/[0.06]'
        }`}>
          <span className={`text-sm font-semibold ${b ? 'text-blue-200' : 'text-slate-300'}`}>
            {b ? 'Effective Capital Gains' : 'Realised Capital Gains'}
          </span>
          <AnimatedValue value={gains.realisedCapitalGains} blue={b} />
        </div>

        {/* Savings banner */}
        {b && savings != null && savings > 0 && (
          <div className="mt-3 rounded-xl bg-emerald-950/60 border border-emerald-500/30 px-4 py-3">
            <div className="flex items-center justify-center gap-2">
              <span className="text-lg">🎉</span>
              <p className="text-sm text-center text-slate-300">
                You&apos;re going to save{' '}
                <span className="savings-amount font-bold text-base">{fmt(savings)}</span>
                {' '}in taxes!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CapitalGainsCard;
