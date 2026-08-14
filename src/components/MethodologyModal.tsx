import React from 'react';
import {
  X,
  FileText,
  Database,
  Calculator,
  ShieldCheck,
  CheckCircle,
  ExternalLink,
  BookOpen,
} from 'lucide-react';

interface MethodologyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MethodologyModal: React.FC<MethodologyModalProps> = ({
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="bg-[#121214] rounded-3xl max-w-3xl w-full border border-zinc-800 shadow-2xl p-6 sm:p-8 relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">
            <BookOpen className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight">
              Data Sources, Math & Methodology
            </h3>
            <p className="text-xs text-zinc-400">
              Complete transparency into how PaySight SG computes percentiles, increments, and tax brackets.
            </p>
          </div>
        </div>

        <div className="space-y-6 text-xs text-zinc-300 leading-relaxed">
          
          {/* Section 1: Wage Data */}
          <div className="p-5 rounded-2xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <span>1. Official Singapore Wage Dataset</span>
            </h4>
            <p>
              Singapore wage statistics are sourced from the <strong className="text-white">Ministry of Manpower (MOM) Occupational Wage Survey</strong> published via <strong className="text-white">SingStat Table Builder</strong> and <strong className="text-white">data.gov.sg</strong> (June 2025 / 2026 data series).
            </p>
            <p>
              The source data provides gross monthly wage (including basic wage, overtime payments, commissions, and prorated annual wage supplement/bonuses) at discrete percentile benchmarks: <strong className="text-emerald-400">P10, P25, P50 (median), P75, and P90</strong> broken down by Singapore Standard Occupational Classification (SSOC 2020), 14 broad economic sectors, and 5-year age cohorts.
            </p>
          </div>

          {/* Section 2: Mathematical Interpolation */}
          <div className="p-5 rounded-2xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
              <Calculator className="w-4 h-4 text-emerald-400" />
              <span>2. Piecewise-Linear Percentile Interpolation & Tails</span>
            </h4>
            <p>
              Because government statistics are published at fixed percentile intervals rather than raw microdata, PaySight SG computes your continuous percentile rank using <strong className="text-white">piecewise linear interpolation</strong> across the peer cohort:
            </p>
            <div className="p-3 bg-zinc-900 rounded-xl border border-zinc-700 font-mono text-[11px] text-emerald-400 font-bold">
              Percentile = P_A + [(Salary - Sal_A) / (Sal_B - Sal_A)] × (P_B - P_A)
            </div>
            <p>
              For compensations below P10 or above P90, smooth log-linear decay/asymptotic curves are applied rather than truncating at the bounds, preventing false plateaus.
            </p>
          </div>

          {/* Section 3: Increment Planning & Inflation */}
          <div className="p-5 rounded-2xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-emerald-400" />
              <span>3. Target Increment Logic (Inflation vs Market Gap)</span>
            </h4>
            <p>
              To ensure users never conflate keeping pace with living costs and real career growth, the suggested annual increment is decomposed into two distinct terms:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong className="text-white">MAS Core CPI Baseline:</strong> Set at <strong className="text-white">1.5% per annum</strong> based on the Monetary Authority of Singapore / Ministry of Trade and Industry medium-term forecasts.
              </li>
              <li>
                <strong className="text-white">Market-Gap Closing CAGR:</strong> Compound annual growth rate required to transition from your current salary to the target percentile over chosen horizon <span className="font-mono text-emerald-400">n</span>:
                <br />
                <span className="font-mono font-bold text-emerald-400">CAGR = (TargetSalary / CurrentSalary)^(1/n) − 1</span>
              </li>
            </ul>
          </div>

          {/* Section 4: IRAS Tax & CPF */}
          <div className="p-5 rounded-2xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
            <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>4. IRAS Tax Brackets & 2026 CPF Rules</span>
            </h4>
            <p>
              Calculations strictly mirror the <strong className="text-white">Inland Revenue Authority of Singapore (IRAS)</strong> resident personal tax rates for YA 2026, including the statutory <strong className="text-white">S$80,000 personal income tax relief cap</strong> and the 2026 CPF Ordinary Wage (OW) monthly ceiling increase to <strong className="text-emerald-400">S$8,000 / month</strong> ($96,000/year).
            </p>
          </div>

          {/* Section 5: PDPA & Privacy by Design */}
          <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-800/80 space-y-2">
            <h4 className="text-sm font-black text-emerald-300 uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>5. Singapore PDPA & Privacy Architecture</span>
            </h4>
            <p className="text-zinc-200">
              Salary data entered in the individual benchmark flow is processed <strong className="text-white">100% in-memory in your client browser</strong>. We do not store, log, or transmit your individual salary inputs, NRIC, or company name to any server or external database.
            </p>
            <p className="text-zinc-200">
              The talent marketplace operates under <strong className="text-white">strict double opt-in</strong>: employers only view blinded cards until an introduction is explicitly accepted by the candidate. Candidates retain the right to be forgotten with 1-click profile deletion at any time.
            </p>
          </div>

        </div>

        <div className="mt-6 pt-4 border-t border-zinc-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider transition-colors shadow-lg shadow-emerald-500/20"
          >
            Close Overview
          </button>
        </div>

      </div>
    </div>
  );
};
