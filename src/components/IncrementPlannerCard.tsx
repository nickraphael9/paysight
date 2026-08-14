import React, { useState } from 'react';
import {
  Target,
  TrendingUp,
  HelpCircle,
  CheckCircle,
  MessageSquare,
  Sparkles,
  DollarSign,
} from 'lucide-react';
import { BenchmarkResult } from '../types';
import { calculateSalaryAtPercentile, calculateIncrementPlan } from '../lib/calculations';
import { MAS_FORECAST_DEFAULT_INFLATION_RATE } from '../data/wageTaxConstants';

interface IncrementPlannerCardProps {
  result: BenchmarkResult;
  onUpdateTarget: (targetPercentile: number) => void;
}

export const IncrementPlannerCard: React.FC<IncrementPlannerCardProps> = ({
  result,
  onUpdateTarget,
}) => {
  const { input, band, userPercentile, annualGross, monthlyGross } = result;
  const isCandidate = input.framing === 'candidate';

  const [targetPercentile, setTargetPercentile] = useState<number>(() => {
    return Math.min(90, Math.max(userPercentile + 15, 60));
  });
  const [inflationRate] = useState<number>(MAS_FORECAST_DEFAULT_INFLATION_RATE);
  const [showNegotiationScript, setShowNegotiationScript] = useState(false);

  // Recompute live on slider adjustment
  const targetSalary = calculateSalaryAtPercentile(targetPercentile, band);
  const plan = calculateIncrementPlan(annualGross, targetSalary, 1, inflationRate);

  const handleSliderChange = (newTarget: number) => {
    setTargetPercentile(newTarget);
    onUpdateTarget(newTarget);
  };

  return (
    <div className="bg-[#121214] rounded-2xl border border-zinc-800 shadow-xl p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-6 border-b border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-700/60 mb-1.5">
            <Target className="w-3.5 h-3.5" />
            <span>Career Growth & Compensation Target</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
            {isCandidate ? 'Candidate Target & Increment Calibration' : 'Where You Could Realistically Aim'}
          </h2>
        </div>
        <div className="text-xs text-zinc-400 font-bold uppercase tracking-wider bg-zinc-900 px-3 py-1.5 rounded-xl border border-zinc-800">
          Inflation Base: <strong className="text-white font-mono">{(inflationRate * 100).toFixed(1)}% / yr</strong> (MAS 2026)
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Target Percentile Controls */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Target Percentile Slider */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-black text-zinc-300 uppercase tracking-widest flex items-center gap-1.5">
                <span>Target Percentile Goal</span>
              </label>
              <span className="text-sm font-black text-emerald-400 font-mono bg-emerald-950/80 px-2.5 py-0.5 rounded-lg border border-emerald-700/60 uppercase">
                P{targetPercentile} percentile
              </span>
            </div>

            <div className="space-y-2">
              <input
                id="slider-target-percentile"
                type="range"
                min={Math.max(10, Math.min(userPercentile, 30))}
                max="95"
                step="1"
                value={targetPercentile}
                onChange={e => handleSliderChange(parseInt(e.target.value, 10))}
                className="w-full h-2.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400 focus:outline-none"
              />
              <div className="flex justify-between text-[10px] font-mono text-zinc-400 font-bold uppercase">
                <span>Current: P{userPercentile}</span>
                <span>P50 (Median)</span>
                <span>P75 (Quartile)</span>
                <span>P90 (Top 10%)</span>
              </div>
            </div>
          </div>

          {/* Quick Benchmark Comparison Metrics & Exact Salary Tally */}
          <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700 space-y-3 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400 font-bold uppercase tracking-wider">Current Gross Salary:</span>
              <div className="text-right">
                <span className="font-mono font-black text-white text-sm">
                  S${annualGross.toLocaleString()} / yr
                </span>
                <span className="text-[10px] font-mono text-zinc-400 block">
                  (S${monthlyGross.toLocaleString()} / mo)
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-zinc-800">
              <span className="text-zinc-400 font-bold uppercase tracking-wider">Target at P{targetPercentile}:</span>
              <div className="text-right">
                <span className="font-mono font-black text-emerald-400 text-sm">
                  S${plan.targetAnnualSalary.toLocaleString()} / yr
                </span>
                <span className="text-[10px] font-mono text-emerald-500/80 block">
                  (S${plan.targetMonthlySalary.toLocaleString()} / mo)
                </span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-zinc-800 font-bold">
              <span className="text-zinc-300 uppercase tracking-wider">Target Compensation Gap:</span>
              <div className="text-right">
                <span className="font-mono text-emerald-400 font-black text-sm">
                  +S${plan.gapAnnualAmount.toLocaleString()}
                </span>
                <span className="text-[10px] font-mono text-emerald-400 block">
                  (+{plan.gapPercent.toFixed(1)}% total adjustment)
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Suggested Annual Increment Calculation Breakdown */}
        <div className="lg:col-span-6 bg-[#1A1A1E] text-white rounded-2xl p-6 sm:p-7 relative border border-zinc-700">
          
          <div className="flex items-center justify-between mb-4">
            <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">
              Recommended Annual Growth Target
            </span>
            <span className="text-[10px] font-black px-2 py-0.5 rounded bg-zinc-900 border border-zinc-700 text-zinc-300 uppercase tracking-wider">
              Annual Cycle
            </span>
          </div>

          {/* Suggested Increment Percentage */}
          <div className="mb-6">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl sm:text-6xl font-black tracking-tight font-mono text-emerald-400">
                +{(plan.totalSuggestedIncrementPercent * 100).toFixed(1)}%
              </span>
              <span className="text-xs font-black text-zinc-400 uppercase tracking-wider">
                target adjustment
              </span>
            </div>
            <p className="text-xs text-zinc-300 mt-1 leading-relaxed">
              Target increment to progress from <strong className="text-white">P{userPercentile}</strong> to <strong className="text-white">P{targetPercentile}</strong> benchmark standing.
            </p>
          </div>

          {/* Strict Separation of Inflation vs Market Gap */}
          <div className="space-y-2 pt-4 border-t border-zinc-800">
            <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">
              Growth Component Breakdown
            </p>

            {/* Component 1: Inflation Keep-Pace */}
            <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-400" />
                  <span>1. MAS Baseline Inflation Keep-Pace</span>
                </p>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Protects real purchasing power against Singapore core CPI.
                </p>
              </div>
              <div className="font-mono font-black text-blue-400 text-sm">
                +{(plan.inflationRate * 100).toFixed(1)}%
              </div>
            </div>

            {/* Component 2: Market Parity Adjustment */}
            <div className="p-3 rounded-xl bg-zinc-900/90 border border-zinc-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>2. Market Parity Adjustment</span>
                </p>
                <p className="text-[11px] text-zinc-400 mt-0.5">
                  Adjustment to bridge peer percentile gap.
                </p>
              </div>
              <div className="font-mono font-black text-emerald-400 text-sm">
                +{(plan.marketGapCagr * 100).toFixed(1)}%
              </div>
            </div>
          </div>

          {/* Toggle Appraisal Talking Points */}
          <div className="mt-6 pt-4 border-t border-zinc-800 flex items-center justify-between">
            <button
              type="button"
              id="btn-toggle-talking-points"
              onClick={() => setShowNegotiationScript(!showNegotiationScript)}
              className="text-xs font-black uppercase tracking-wider text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{showNegotiationScript ? 'Hide Appraisal Script' : 'View Appraisal Negotiation Script'}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Expandable Negotiation Script */}
      {showNegotiationScript && (
        <div className="mt-6 p-5 rounded-xl bg-[#1A1A1E] border border-zinc-700 text-xs text-zinc-300 space-y-3">
          <div className="flex items-center gap-2 font-black uppercase tracking-wider text-white text-sm">
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Singapore Performance Appraisal & Compensation Framing Script</span>
          </div>
          <p className="leading-relaxed bg-zinc-900 p-4 rounded-xl border border-zinc-800 text-zinc-200 font-mono text-[11px]">
            &ldquo;Based on current Ministry of Manpower Occupational Wage statistics for <strong className="text-white">{band.occupationTitle}</strong> in the <strong className="text-white">{band.industryName}</strong> sector, the market median benchmark sits at <strong className="text-emerald-400">S${band.p50Annual.toLocaleString()}</strong>. Over the past performance cycle, my deliverables delivered measurable business outcomes. To ensure compensation aligns with market parity while factoring in the 1.5% MAS baseline inflation, I would like to propose a target adjustment to <strong className="text-emerald-400">S${plan.targetAnnualSalary.toLocaleString()} / yr</strong> (S${plan.targetMonthlySalary.toLocaleString()} / mo, +{(plan.totalSuggestedIncrementPercent * 100).toFixed(1)}%).&rdquo;
          </p>
          <p className="text-[11px] text-zinc-400 italic">
            Tip: Singapore employers respond best to data-grounded benchmarks tied directly to quantifiable KPIs and statutory MOM salary percentiles.
          </p>
        </div>
      )}

    </div>
  );
};
