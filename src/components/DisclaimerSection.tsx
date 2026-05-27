import { useState } from 'react';

const NOTES = [
  {
    icon: '📊',
    title: 'Informational only',
    text: 'Tax Loss Harvesting calculations are estimates for planning purposes. Actual tax savings depend on your jurisdiction and individual tax situation.',
  },
  {
    icon: '💸',
    title: 'After Harvesting figures',
    text: 'The "After Harvesting" values assume you sell selected holdings at their current market price and immediately realise those gains or losses.',
  },
  {
    icon: '⚖️',
    title: 'STCG vs LTCG',
    text: 'Short-term capital gains (STCG) apply to assets held under 12 months. Long-term capital gains (LTCG) apply to assets held 12 months or more.',
  },
  {
    icon: '🧑‍💼',
    title: 'Consult a professional',
    text: 'This tool is not financial or tax advice. Please consult a qualified tax advisor before making any investment decisions.',
  },
];

const DisclaimerSection = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-5 rounded-2xl overflow-hidden border border-amber-500/20 bg-amber-950/10">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-3.5 text-sm hover:bg-white/[0.02] transition-colors group"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-5 h-5 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-3 h-3 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <span className="font-medium text-amber-300/80 text-sm">Important Notes &amp; Disclaimers</span>
        </div>
        <svg
          className={`w-4 h-4 text-slate-500 group-hover:text-slate-400 transition-all duration-200 ${open ? 'rotate-180' : ''}`}
          fill="none" stroke="currentColor" viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <div className="px-5 pb-5 pt-2 border-t border-amber-500/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {NOTES.map((n) => (
            <div key={n.title} className="flex gap-3 bg-white/[0.02] rounded-xl p-3 border border-white/[0.05]">
              <span className="text-lg mt-0.5">{n.icon}</span>
              <div>
                <p className="text-xs font-semibold text-slate-300 mb-0.5">{n.title}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{n.text}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DisclaimerSection;
