import { useState, useRef, useEffect } from 'react';
import { Holding } from '../types';

interface HoldingsTableProps {
  holdings: Holding[];
  selectedCoins: Set<string>;
  onToggle: (coin: string) => void;
  onToggleAll: (selectAll: boolean) => void;
  loading: boolean;
}

type SortKey = 'name' | 'currentPrice' | 'stcg' | 'ltcg';
type SortDir = 'asc' | 'desc';

const fmt = (value: number): string => {
  const abs = Math.abs(value);
  let s: string;
  if (abs >= 1_000_000) s = `$${(abs / 1_000_000).toFixed(2)}M`;
  else if (abs >= 1_000) s = `$${(abs / 1_000).toFixed(2)}K`;
  else s = `$${abs.toFixed(2)}`;
  return value < 0 ? `-${s}` : s;
};

const fmtNum = (v: number, d = 4) => {
  if (v === 0) return '0';
  if (Math.abs(v) < 0.001) return v.toExponential(2);
  return v.toLocaleString('en-US', { maximumFractionDigits: d });
};

// ── Indeterminate checkbox ──────────────────────────────────────────────────
const IndeterminateCheckbox = ({
  checked, indeterminate, onChange, disabled,
}: { checked: boolean; indeterminate: boolean; onChange: (v: boolean) => void; disabled?: boolean }) => {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; }, [indeterminate]);
  return (
    <input
      ref={ref}
      type="checkbox"
      className="custom-checkbox"
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      disabled={disabled}
    />
  );
};

// ── Gain badge ──────────────────────────────────────────────────────────────
const GainBadge = ({ gain }: { gain: number }) => {
  if (gain === 0) return <span className="text-slate-600 text-xs">—</span>;
  const pos = gain > 0;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${
      pos
        ? 'bg-green-500/10 text-green-400 border border-green-500/20'
        : 'bg-red-500/10 text-red-400 border border-red-500/20'
    }`}>
      {pos ? '▲' : '▼'} {fmt(gain)}
    </span>
  );
};

// ── Sort icon ───────────────────────────────────────────────────────────────
const SortIcon = ({ active, dir }: { active: boolean; dir: SortDir }) => (
  <span className={`ml-1 text-[9px] ${active ? 'text-blue-400' : 'text-slate-600'}`}>
    {active ? (dir === 'asc' ? '▲' : '▼') : '⇅'}
  </span>
);

// ── Skeleton row ────────────────────────────────────────────────────────────
const SkeletonRow = ({ i }: { i: number }) => (
  <tr className="border-b border-white/[0.04]" style={{ animationDelay: `${i * 80}ms` }}>
    <td className="px-5 py-4"><div className="skeleton w-5 h-5 rounded" /></td>
    <td className="px-5 py-4">
      <div className="flex items-center gap-3">
        <div className="skeleton w-9 h-9 rounded-full" />
        <div className="space-y-1.5">
          <div className="skeleton h-3.5 w-24 rounded" />
          <div className="skeleton h-3 w-12 rounded" />
        </div>
      </div>
    </td>
    {[100, 80, 90, 90, 70].map((w, j) => (
      <td key={j} className="px-5 py-4 text-right">
        <div className="skeleton h-3.5 rounded ml-auto" style={{ width: `${w}%` }} />
        <div className="skeleton h-3 rounded mt-1.5 ml-auto" style={{ width: '60%' }} />
      </td>
    ))}
  </tr>
);

const INITIAL_VISIBLE = 5;

// ── Main component ──────────────────────────────────────────────────────────
const HoldingsTable = ({ holdings, selectedCoins, onToggle, onToggleAll, loading }: HoldingsTableProps) => {
  const [showAll, setShowAll] = useState(false);
  const [sortKey, setSortKey] = useState<SortKey>('stcg');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  const sorted = [...holdings].sort((a, b) => {
    let av = 0, bv = 0;
    if (sortKey === 'name') return sortDir === 'asc'
      ? a.coinName.localeCompare(b.coinName)
      : b.coinName.localeCompare(a.coinName);
    if (sortKey === 'currentPrice') { av = a.currentPrice; bv = b.currentPrice; }
    if (sortKey === 'stcg') { av = a.stcg.gain; bv = b.stcg.gain; }
    if (sortKey === 'ltcg') { av = a.ltcg.gain; bv = b.ltcg.gain; }
    return sortDir === 'asc' ? av - bv : bv - av;
  });

  const visible = showAll ? sorted : sorted.slice(0, INITIAL_VISIBLE);
  const allSelected = holdings.length > 0 && selectedCoins.size === holdings.length;
  const someSelected = selectedCoins.size > 0 && selectedCoins.size < holdings.length;

  const SortTh = ({ label, k, right = true }: { label: string; k: SortKey; right?: boolean }) => (
    <th className={`px-5 py-3.5 ${right ? 'text-right' : 'text-left'}`}>
      <button className={`sort-btn ${sortKey === k ? 'active' : ''} ${right ? 'ml-auto' : ''}`}
        onClick={() => handleSort(k)}>
        {label}<SortIcon active={sortKey === k} dir={sortDir} />
      </button>
    </th>
  );

  return (
    <div className="bg-[#111827] rounded-2xl border border-white/[0.07] overflow-hidden shadow-lg">

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-3">
          <h3 className="text-base font-semibold text-slate-100">Holdings</h3>
          {!loading && holdings.length > 0 && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-400">
              {holdings.length} assets
            </span>
          )}
          {selectedCoins.size > 0 && (
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400 border border-blue-500/20">
              {selectedCoins.size} selected
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {selectedCoins.size > 0 && (
            <button
              onClick={() => onToggleAll(false)}
              className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
            >
              Clear selection
            </button>
          )}
          {holdings.length > INITIAL_VISIBLE && (
            <button
              onClick={() => setShowAll(p => !p)}
              className="text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-1"
            >
              {showAll ? '↑ Show less' : `View all ${holdings.length}`}
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="table-wrapper overflow-x-auto">
        <table className="w-full min-w-[780px]">
          <thead>
            <tr className="border-b border-white/[0.05] bg-white/[0.02]">
              <th className="px-5 py-3.5 text-left w-10">
                <IndeterminateCheckbox
                  checked={allSelected}
                  indeterminate={someSelected}
                  onChange={onToggleAll}
                  disabled={loading}
                />
              </th>
              <SortTh label="Asset" k="name" right={false} />
              <th className="px-5 py-3.5 text-right">
                <span className="sort-btn" style={{ cursor: 'default' }}>Holdings / Avg Buy</span>
              </th>
              <SortTh label="Current Price" k="currentPrice" />
              <SortTh label="Short-Term Gain" k="stcg" />
              <SortTh label="Long-Term Gain" k="ltcg" />
              <th className="px-5 py-3.5 text-right">
                <span className="sort-btn" style={{ cursor: 'default' }}>Amount to Sell</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} i={i} />)
              : visible.map((h) => {
                  const sel = selectedCoins.has(h.coin);
                  const pnl = h.stcg.gain + h.ltcg.gain;
                  const pnlColor = pnl > 0 ? '#22c55e' : pnl < 0 ? '#ef4444' : '#475569';

                  return (
                    <tr
                      key={h.coin}
                      className={`holdings-row border-b border-white/[0.04] ${sel ? 'selected' : ''}`}
                      onClick={() => onToggle(h.coin)}
                    >
                      {/* Checkbox */}
                      <td className="px-5 py-4" onClick={e => e.stopPropagation()}>
                        <input
                          type="checkbox"
                          className="custom-checkbox"
                          checked={sel}
                          onChange={() => onToggle(h.coin)}
                        />
                      </td>

                      {/* Asset */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative">
                            <img
                              src={h.logo}
                              alt={h.coin}
                              className="w-9 h-9 rounded-full bg-slate-800 object-cover"
                              onError={e => {
                                (e.target as HTMLImageElement).src =
                                  `https://ui-avatars.com/api/?name=${h.coin}&background=1e293b&color=94a3b8&size=36&bold=true`;
                              }}
                            />
                            {sel && (
                              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-blue-500 rounded-full border-2 border-[#111827]" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-100 text-sm leading-tight">{h.coinName}</p>
                            <p className="text-xs text-slate-500 mt-0.5 font-mono">{h.coin}</p>
                          </div>
                        </div>
                      </td>

                      {/* Holdings / Avg Buy */}
                      <td className="px-5 py-4 text-right">
                        <p className="text-sm font-medium text-slate-200">
                          {fmtNum(h.totalHoldings)} <span className="text-slate-500 text-xs">{h.coin}</span>
                        </p>
                        <p className="text-xs text-slate-600 mt-0.5">{fmt(h.averageBuyPrice)} avg</p>
                      </td>

                      {/* Current Price */}
                      <td className="px-5 py-4 text-right">
                        <p className="text-sm font-semibold text-slate-200">{fmt(h.currentPrice)}</p>
                        <div className="mt-1 flex justify-end">
                          <span style={{ color: pnlColor }} className="text-xs font-medium">
                            {pnl >= 0 ? '+' : ''}{fmt(pnl)} P&L
                          </span>
                        </div>
                      </td>

                      {/* Short-Term Gain */}
                      <td className="px-5 py-4 text-right">
                        <GainBadge gain={h.stcg.gain} />
                        {h.stcg.balance > 0 && (
                          <p className="text-xs text-slate-600 mt-1.5">{fmtNum(h.stcg.balance)} {h.coin}</p>
                        )}
                      </td>

                      {/* Long-Term Gain */}
                      <td className="px-5 py-4 text-right">
                        <GainBadge gain={h.ltcg.gain} />
                        {h.ltcg.balance > 0 && (
                          <p className="text-xs text-slate-600 mt-1.5">{fmtNum(h.ltcg.balance)} {h.coin}</p>
                        )}
                      </td>

                      {/* Amount to Sell */}
                      <td className="px-5 py-4 text-right">
                        {sel ? (
                          <div>
                            <p className="text-sm font-bold text-blue-400">
                              {fmtNum(h.totalHoldings)} <span className="text-xs font-normal text-blue-500/70">{h.coin}</span>
                            </p>
                            <p className="text-xs text-slate-500 mt-0.5">{fmt(h.totalHoldings * h.currentPrice)}</p>
                          </div>
                        ) : (
                          <span className="text-slate-700 text-lg font-light">—</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      {/* Empty state */}
      {!loading && holdings.length === 0 && (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">📭</div>
          <p className="text-slate-500 text-sm">No holdings found</p>
        </div>
      )}

      {/* Footer with count */}
      {!loading && holdings.length > 0 && (
        <div className="px-5 py-3 border-t border-white/[0.04] flex items-center justify-between">
          <p className="text-xs text-slate-600">
            Showing {visible.length} of {holdings.length} assets
          </p>
          {selectedCoins.size > 0 && (
            <p className="text-xs text-blue-500">
              {selectedCoins.size} asset{selectedCoins.size > 1 ? 's' : ''} queued for harvest
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default HoldingsTable;
