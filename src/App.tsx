import { useEffect, useState, useCallback } from 'react';
import { fetchHoldings } from './api/holdingsApi';
import { fetchCapitalGains } from './api/capitalGainsApi';
import { CapitalGains, ComputedGains, Holding } from './types';
import CapitalGainsCard from './components/CapitalGainsCard';
import HoldingsTable from './components/HoldingsTable';
import DisclaimerSection from './components/DisclaimerSection';

// ── Helpers ──────────────────────────────────────────────────────────────────

const computeGains = (cg: CapitalGains): ComputedGains => {
  const stcgNet = cg.stcg.profits - cg.stcg.losses;
  const ltcgNet = cg.ltcg.profits - cg.ltcg.losses;
  return {
    stcgProfits: cg.stcg.profits, stcgLosses: cg.stcg.losses, stcgNet,
    ltcgProfits: cg.ltcg.profits, ltcgLosses: cg.ltcg.losses, ltcgNet,
    realisedCapitalGains: stcgNet + ltcgNet,
  };
};

const computeAfterHarvestingGains = (
  base: CapitalGains, holdings: Holding[], selectedCoins: Set<string>
): ComputedGains => {
  let sp = 0, sl = 0, lp = 0, ll = 0;
  for (const h of holdings) {
    if (!selectedCoins.has(h.coin)) continue;
    if (h.stcg.gain > 0) sp += h.stcg.gain; else if (h.stcg.gain < 0) sl += Math.abs(h.stcg.gain);
    if (h.ltcg.gain > 0) lp += h.ltcg.gain; else if (h.ltcg.gain < 0) ll += Math.abs(h.ltcg.gain);
  }
  const stcgProfits = base.stcg.profits + sp, stcgLosses = base.stcg.losses + sl;
  const ltcgProfits = base.ltcg.profits + lp, ltcgLosses = base.ltcg.losses + ll;
  const stcgNet = stcgProfits - stcgLosses, ltcgNet = ltcgProfits - ltcgLosses;
  return { stcgProfits, stcgLosses, stcgNet, ltcgProfits, ltcgLosses, ltcgNet, realisedCapitalGains: stcgNet + ltcgNet };
};

// ── Skeleton card ─────────────────────────────────────────────────────────────
const CardSkeleton = ({ blue }: { blue?: boolean }) => (
  <div className={`flex-1 rounded-2xl p-5 space-y-5 ${
    blue
      ? 'bg-gradient-to-br from-[#0e2444] to-[#091929] border border-blue-500/20'
      : 'bg-[#111827] border border-white/[0.07]'
  }`}>
    <div className="flex items-center gap-2 pb-4 border-b border-white/[0.05]">
      <div className="skeleton w-2 h-2 rounded-full" />
      <div className="skeleton h-3 w-28 rounded" />
    </div>
    {[1,2,3].map(i => (
      <div key={i} className="grid grid-cols-3 gap-4">
        <div className="skeleton h-3.5 rounded" />
        <div className="skeleton h-3.5 rounded" />
        <div className="skeleton h-3.5 rounded" />
      </div>
    ))}
    <div className="skeleton h-12 rounded-xl mt-2" />
  </div>
);

// ── Stat chip ──────────────────────────────────────────────────────────────────
const StatChip = ({ label, value, positive }: { label: string; value: string; positive?: boolean }) => (
  <div className="flex flex-col items-center px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.06]">
    <span className="text-xs text-slate-500 mb-0.5">{label}</span>
    <span className={`text-sm font-bold ${positive ? 'text-green-400' : 'text-red-400'}`}>{value}</span>
  </div>
);

// ── Main App ──────────────────────────────────────────────────────────────────
const App = () => {
  const [holdings, setHoldings] = useState<Holding[]>([]);
  const [capitalGains, setCapitalGains] = useState<CapitalGains | null>(null);
  const [loadingHoldings, setLoadingHoldings] = useState(true);
  const [loadingGains, setLoadingGains] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCoins, setSelectedCoins] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchCapitalGains()
      .then(r => setCapitalGains(r.capitalGains))
      .catch(() => setError('Failed to load capital gains data.'))
      .finally(() => setLoadingGains(false));
    fetchHoldings()
      .then(r => setHoldings(r.holdings))
      .catch(() => setError('Failed to load holdings data.'))
      .finally(() => setLoadingHoldings(false));
  }, []);

  const handleToggle = useCallback((coin: string) => {
    setSelectedCoins(prev => {
      const next = new Set(prev);
      next.has(coin) ? next.delete(coin) : next.add(coin);
      return next;
    });
  }, []);

  const handleToggleAll = useCallback((selectAll: boolean) => {
    setSelectedCoins(selectAll ? new Set(holdings.map(h => h.coin)) : new Set());
  }, [holdings]);

  const preGains = capitalGains ? computeGains(capitalGains) : null;
  const afterGains = capitalGains && holdings.length > 0
    ? computeAfterHarvestingGains(capitalGains, holdings, selectedCoins)
    : preGains;
  const savings = preGains && afterGains && preGains.realisedCapitalGains > afterGains.realisedCapitalGains
    ? preGains.realisedCapitalGains - afterGains.realisedCapitalGains : null;
  const isLoading = loadingGains || loadingHoldings;

  const fmtShort = (v: number) => {
    const abs = Math.abs(v);
    const s = abs >= 1_000_000 ? `$${(abs/1e6).toFixed(1)}M` : abs >= 1000 ? `$${(abs/1000).toFixed(1)}K` : `$${abs.toFixed(0)}`;
    return v < 0 ? `-${s}` : s;
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>

      {/* ── Top nav ── */}
      <nav className="border-b border-white/[0.05] bg-[#0b0f1a]/80 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <span className="text-xs font-black text-white">K</span>
            </div>
            <span className="font-bold text-slate-200 text-sm">KoinX</span>
            <span className="text-slate-700 mx-1">›</span>
            <span className="text-slate-500 text-sm">Tax Optimisation</span>
          </div>
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block mr-1" />
            Live prices
          </div>
        </div>
      </nav>

      <div className="max-w-6xl mx-auto px-4 py-8">

        {/* ── Page header ── */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Tax Loss Harvesting</h1>
            <p className="text-sm text-slate-500 mt-1.5 max-w-md">
              Select holdings to harvest. The After Harvesting card updates in real-time to show your potential tax savings.
            </p>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <button className="flex items-center gap-2 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-2">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              How it works?
            </button>
          </div>
        </div>

        {/* ── Error banner ── */}
        {error && (
          <div className="mb-5 p-4 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 text-sm flex items-center gap-3">
            <svg className="w-4 h-4 text-red-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </div>
        )}

        {/* ── Disclaimer ── */}
        <DisclaimerSection />

        {/* ── Stats row ── */}
        {!isLoading && preGains && afterGains && selectedCoins.size > 0 && (
          <div className="flex flex-wrap gap-3 mb-5">
            <StatChip label="Pre-harvest gains" value={fmtShort(preGains.realisedCapitalGains)} positive={preGains.realisedCapitalGains >= 0} />
            <StatChip label="Post-harvest gains" value={fmtShort(afterGains.realisedCapitalGains)} positive={afterGains.realisedCapitalGains >= 0} />
            {savings && savings > 0 && (
              <StatChip label="Tax savings" value={`-${fmtShort(savings)}`} positive={true} />
            )}
            <StatChip label="Assets selected" value={`${selectedCoins.size} / ${holdings.length}`} positive={true} />
          </div>
        )}

        {/* ── Capital gains cards ── */}
        {isLoading ? (
          <div className="flex flex-col sm:flex-row gap-4 mb-5 cards-grid">
            <CardSkeleton />
            <CardSkeleton blue />
          </div>
        ) : preGains && afterGains ? (
          <div className="flex flex-col sm:flex-row gap-4 mb-5 cards-grid">
            <CapitalGainsCard title="Pre Harvesting" gains={preGains} />
            <CapitalGainsCard title="After Harvesting" gains={afterGains} isAfterHarvesting savings={savings} />
          </div>
        ) : null}

        {/* ── Holdings table ── */}
        <HoldingsTable
          holdings={holdings}
          selectedCoins={selectedCoins}
          onToggle={handleToggle}
          onToggleAll={handleToggleAll}
          loading={loadingHoldings}
        />

        {/* ── Footer ── */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-700">
          <span>Powered by</span>
          <div className="w-4 h-4 rounded bg-blue-600 flex items-center justify-center">
            <span className="text-[9px] font-black text-white">K</span>
          </div>
          <span>KoinX</span>
          <span>·</span>
          <span>Calculations are estimates only · Not financial advice</span>
        </div>
      </div>
    </div>
  );
};

export default App;
