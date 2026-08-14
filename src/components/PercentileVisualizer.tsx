import React, { useState, useMemo } from 'react';
import {
  TrendingUp,
  Award,
  HelpCircle,
  BarChart3,
  CheckCircle2,
  AlertCircle,
  Share2,
  Bookmark,
  FileDown,
  LineChart as LineChartIcon,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ReferenceDot,
  CartesianGrid,
} from 'recharts';
import { BenchmarkResult } from '../types';

interface PercentileVisualizerProps {
  result: BenchmarkResult;
  onSaveBenchmark: () => void;
  onExportPdf: () => void;
  isSaved?: boolean;
}

export const PercentileVisualizer: React.FC<PercentileVisualizerProps> = ({
  result,
  onSaveBenchmark,
  onExportPdf,
  isSaved,
}) => {
  const { userPercentile, band, input, annualGross, monthlyGross, ageBand } = result;
  const isCandidate = input.framing === 'candidate';
  const [viewMode, setViewMode] = useState<'annual' | 'monthly'>('annual');

  // Quality of pay standing
  const getStandingLabel = (pct: number) => {
    if (pct >= 85) return { label: 'Top Tier (Top 15%)', color: 'text-emerald-300 bg-emerald-950/80 border-emerald-700/60' };
    if (pct >= 65) return { label: 'Above Median Pay', color: 'text-emerald-400 bg-emerald-950/50 border-emerald-800/60' };
    if (pct >= 40) return { label: 'Competitive Median Market', color: 'text-blue-300 bg-blue-950/80 border-blue-700/60' };
    if (pct >= 20) return { label: 'Below Median Market', color: 'text-amber-300 bg-amber-950/80 border-amber-700/60' };
    return { label: 'Entry / Growth Tier', color: 'text-orange-300 bg-orange-950/80 border-orange-700/60' };
  };

  const standing = getStandingLabel(userPercentile);

  // Generate distribution graph curve data points for recharts
  const chartData = useMemo(() => {
    const isAnnual = viewMode === 'annual';
    const p10 = isAnnual ? band.p10Annual : band.p10Monthly;
    const p25 = isAnnual ? band.p25Annual : band.p25Monthly;
    const p50 = isAnnual ? band.p50Annual : band.p50Monthly;
    const p75 = isAnnual ? band.p75Annual : band.p75Monthly;
    const p90 = isAnnual ? band.p90Annual : band.p90Monthly;

    const minX = Math.round(p10 * 0.7);
    const maxX = Math.round(p90 * 1.35);
    const steps = 40;
    const stepSize = (maxX - minX) / steps;

    // Normal/Log-normal probability density approximation
    const points = [];
    const mu = p50;
    const sigma = (p90 - p10) / 2.56; // approximate std deviation for 80% span

    for (let i = 0; i <= steps; i++) {
      const val = Math.round(minX + i * stepSize);
      // Skewed Gaussian density curve
      const z = (val - mu) / sigma;
      const density = Math.exp(-0.5 * z * z);
      const scaledDensity = Math.round(density * 100);

      // Estimate corresponding percentile
      let estPercentile = 50;
      if (val <= p10) {
        estPercentile = Math.max(1, Math.round(1 + ((val - minX) / (p10 - minX)) * 9));
      } else if (val <= p25) {
        estPercentile = Math.round(10 + ((val - p10) / (p25 - p10)) * 15);
      } else if (val <= p50) {
        estPercentile = Math.round(25 + ((val - p25) / (p50 - p25)) * 25);
      } else if (val <= p75) {
        estPercentile = Math.round(50 + ((val - p50) / (p75 - p50)) * 25);
      } else if (val <= p90) {
        estPercentile = Math.round(75 + ((val - p75) / (p90 - p75)) * 15);
      } else {
        estPercentile = Math.min(99, Math.round(90 + ((val - p90) / (maxX - p90)) * 9));
      }

      points.push({
        salary: val,
        salaryDisplay: isAnnual ? `$${(val / 1000).toFixed(0)}k/yr` : `$${val.toLocaleString()}/mo`,
        density: scaledDensity,
        percentile: estPercentile,
      });
    }
    return points;
  }, [band, viewMode]);

  const userSalaryValue = viewMode === 'annual' ? annualGross : monthlyGross;
  const medianSalaryValue = viewMode === 'annual' ? band.p50Annual : band.p50Monthly;

  return (
    <div className="bg-[#121214] rounded-2xl border border-zinc-800 shadow-xl p-6 sm:p-8">
      
      {/* Top Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-800">
        <div>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-md border ${standing.color}`}>
              {standing.label}
            </span>
            <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">
              Cohort: {ageBand} YO
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-2 tracking-tight uppercase">
            {isCandidate ? "Candidate's Market Percentile" : 'Your Salary Percentile'}
          </h2>
        </div>

        {/* Quick Save / PDF Export buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-save-benchmark"
            onClick={onSaveBenchmark}
            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold uppercase tracking-wider rounded-xl border transition-all ${
              isSaved
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700'
                : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border-zinc-800'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>{isSaved ? 'Saved' : 'Save Benchmark'}</span>
          </button>
          
          <button
            id="btn-export-pdf-action"
            onClick={onExportPdf}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black shadow-md shadow-emerald-500/20 transition-all"
          >
            <FileDown className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Pay Review PDF</span>
          </button>
        </div>
      </div>

      {/* Main Headline Percentile Dial & Peer Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        
        {/* Left: Huge Percentile Number Badge */}
        <div className="lg:col-span-5 bg-[#1A1A1E] text-white rounded-2xl p-6 sm:p-7 relative overflow-hidden border border-zinc-700">
          <div className="absolute right-0 bottom-0 translate-x-4 translate-y-4 opacity-5 pointer-events-none">
            <TrendingUp className="w-48 h-48" />
          </div>

          <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest mb-1">
            Singapore Market Rank
          </p>

          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-6xl sm:text-7xl font-black tracking-tight font-mono text-white">
              P{userPercentile}
            </span>
            <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">
              percentile
            </span>
          </div>

          {/* Plain-Language Microcopy */}
          <p className="text-xs sm:text-sm text-zinc-300 font-medium leading-relaxed mb-4">
            {isCandidate ? 'This candidate earns' : 'You are paid'} more than{' '}
            <strong className="text-emerald-400 font-black">{userPercentile}%</strong> of{' '}
            <span className="text-white underline decoration-emerald-400/50 underline-offset-2 font-bold">
              {band.occupationTitle}
            </span>{' '}
            peers aged {ageBand} in Singapore.
          </p>

          <div className="pt-3 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-400">
            <span>Annual: <strong className="text-white font-mono font-bold">S${annualGross.toLocaleString()}</strong></span>
            <span>Monthly: <strong className="text-white font-mono font-bold">S${monthlyGross.toLocaleString()}</strong></span>
          </div>
        </div>

        {/* Right: Detailed Percentile Key Points Table */}
        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs font-black text-zinc-400 uppercase tracking-widest pb-1">
            <span>Peer Distribution Points</span>
            <span>Monthly (Annual)</span>
          </div>

          <div className="space-y-1.5 text-xs font-bold">
            <div className={`flex items-center justify-between p-2.5 rounded-xl border ${userPercentile >= 90 ? 'bg-emerald-950/60 border-emerald-700/80 text-emerald-300' : 'bg-zinc-900/90 border-zinc-800 text-zinc-300'}`}>
              <div className="flex items-center gap-2">
                <span className="w-7 font-black font-mono text-zinc-400">P90</span>
                <span className="text-zinc-200">Top 10% Earning Tier</span>
              </div>
              <div className="font-mono font-bold text-white">
                S${band.p90Monthly.toLocaleString()} <span className="text-zinc-500 font-normal">(${(band.p90Annual / 1000).toFixed(0)}k/yr)</span>
              </div>
            </div>

            <div className={`flex items-center justify-between p-2.5 rounded-xl border ${userPercentile >= 75 && userPercentile < 90 ? 'bg-emerald-950/60 border-emerald-700/80 text-emerald-300' : 'bg-zinc-900/90 border-zinc-800 text-zinc-300'}`}>
              <div className="flex items-center gap-2">
                <span className="w-7 font-black font-mono text-zinc-400">P75</span>
                <span className="text-zinc-200">Upper Quartile (75th Percentile)</span>
              </div>
              <div className="font-mono font-bold text-white">
                S${band.p75Monthly.toLocaleString()} <span className="text-zinc-500 font-normal">(${(band.p75Annual / 1000).toFixed(0)}k/yr)</span>
              </div>
            </div>

            <div className={`flex items-center justify-between p-2.5 rounded-xl border ${userPercentile >= 50 && userPercentile < 75 ? 'bg-emerald-950/60 border-emerald-700/80 text-emerald-300' : 'bg-zinc-900/90 border-zinc-800 text-zinc-300'}`}>
              <div className="flex items-center gap-2">
                <span className="w-7 font-black font-mono text-emerald-400">P50</span>
                <span className="text-white font-black">Market Median</span>
              </div>
              <div className="font-mono font-black text-emerald-400">
                S${band.p50Monthly.toLocaleString()} <span className="text-emerald-500 font-normal">(${(band.p50Annual / 1000).toFixed(0)}k/yr)</span>
              </div>
            </div>

            <div className={`flex items-center justify-between p-2.5 rounded-xl border ${userPercentile >= 25 && userPercentile < 50 ? 'bg-emerald-950/60 border-emerald-700/80 text-emerald-300' : 'bg-zinc-900/90 border-zinc-800 text-zinc-300'}`}>
              <div className="flex items-center gap-2">
                <span className="w-7 font-black font-mono text-zinc-400">P25</span>
                <span className="text-zinc-200">Lower Quartile (25th Percentile)</span>
              </div>
              <div className="font-mono font-bold text-white">
                S${band.p25Monthly.toLocaleString()} <span className="text-zinc-500 font-normal">(${(band.p25Annual / 1000).toFixed(0)}k/yr)</span>
              </div>
            </div>

            <div className={`flex items-center justify-between p-2.5 rounded-xl border ${userPercentile < 25 ? 'bg-emerald-950/60 border-emerald-700/80 text-emerald-300' : 'bg-zinc-900/90 border-zinc-800 text-zinc-300'}`}>
              <div className="flex items-center gap-2">
                <span className="w-7 font-black font-mono text-zinc-400">P10</span>
                <span className="text-zinc-200">Entry Floor (10th Percentile)</span>
              </div>
              <div className="font-mono font-bold text-white">
                S${band.p10Monthly.toLocaleString()} <span className="text-zinc-500 font-normal">(${(band.p10Annual / 1000).toFixed(0)}k/yr)</span>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Target Amount to Request Box (End Goal Highlight) */}
      <div className="mt-6 p-5 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-[#1A1A1E] to-[#1A1A1E] border border-emerald-700/60 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-900/80 px-2.5 py-0.5 rounded border border-emerald-600">
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span>Target Amount to Request (Appraisal / Counter-Offer)</span>
          </div>
          <h3 className="text-lg font-black text-white">
            Recommended Target Ask: <span className="text-emerald-400 font-mono">S${result.targetAnnualSalary.toLocaleString()} / yr</span>
          </h3>
          <p className="text-xs text-zinc-400">
            Monthly Ask: <strong className="text-white font-mono">S${result.targetMonthlySalary.toLocaleString()} / mo</strong> • Recommended Increment: <strong className="text-emerald-400 font-mono">+{(result.totalSuggestedIncrementPercent * 100).toFixed(1)}%</strong> (+S${result.gapAnnualAmount.toLocaleString()} / yr) to align with upper market quartile.
          </p>
        </div>

        <button
          onClick={onExportPdf}
          className="px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider shadow-md shadow-emerald-500/20 whitespace-nowrap transition-all flex items-center justify-center gap-2 self-start sm:self-auto"
        >
          <FileDown className="w-4 h-4 stroke-[2.5]" />
          <span>Summary Report PDF</span>
        </button>
      </div>

      {/* Interactive Peer Distribution Bell Curve Graph (recharts) */}
      <div className="mt-8 pt-6 border-t border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-black text-white uppercase tracking-wider">
                Peer Salary Distribution Graph
              </h3>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              Population density curve showing peer compensation distribution and your percentile placement.
            </p>
          </div>

          {/* View Toggle: Annual vs Monthly */}
          <div className="flex items-center bg-zinc-900 p-1 rounded-xl border border-zinc-800 self-start sm:self-auto">
            <button
              type="button"
              id="btn-dist-annual"
              onClick={() => setViewMode('annual')}
              className={`px-3 py-1 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${
                viewMode === 'annual'
                  ? 'bg-emerald-400 text-black shadow-xs'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Annual (SGD)
            </button>
            <button
              type="button"
              id="btn-dist-monthly"
              onClick={() => setViewMode('monthly')}
              className={`px-3 py-1 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${
                viewMode === 'monthly'
                  ? 'bg-emerald-400 text-black shadow-xs'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly (SGD)
            </button>
          </div>
        </div>

        {/* Recharts Area Chart */}
        <div className="h-64 sm:h-72 w-full bg-[#1A1A1E] rounded-2xl border border-zinc-700/80 p-4 relative">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <defs>
                <linearGradient id="salaryDensityGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.45} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272A" vertical={false} />
              <XAxis
                dataKey="salary"
                type="number"
                domain={['dataMin', 'dataMax']}
                tickFormatter={(val: number) =>
                  viewMode === 'annual'
                    ? `$${(val / 1000).toFixed(0)}k`
                    : `$${(val / 1000).toFixed(1)}k`
                }
                stroke="#71717A"
                fontSize={11}
                tickLine={false}
              />
              <YAxis hide domain={[0, 'auto']} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-zinc-950 border border-zinc-700 rounded-xl p-3 shadow-2xl text-xs space-y-1">
                        <p className="font-mono font-black text-emerald-400 text-sm">
                          {data.salaryDisplay}
                        </p>
                        <p className="text-zinc-300 font-bold">
                          Estimated Tier: <span className="text-white font-mono">P{data.percentile}</span>
                        </p>
                        <p className="text-[10px] text-zinc-500 uppercase tracking-wider">
                          Relative Cohort Density: {data.density}%
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              
              {/* Reference line for Median (P50) */}
              <ReferenceLine
                x={medianSalaryValue}
                stroke="#A1A1AA"
                strokeDasharray="4 4"
                strokeWidth={1.5}
                label={{
                  value: 'P50 (Median)',
                  position: 'top',
                  fill: '#A1A1AA',
                  fontSize: 10,
                  fontWeight: 'bold',
                }}
              />

              {/* Reference line for User Standing */}
              <ReferenceLine
                x={userSalaryValue}
                stroke="#10B981"
                strokeWidth={2.5}
                label={{
                  value: `${isCandidate ? 'Candidate' : 'You'}: P${userPercentile}`,
                  position: 'top',
                  fill: '#34D399',
                  fontSize: 11,
                  fontWeight: 'bold',
                }}
              />

              <Area
                type="monotone"
                dataKey="density"
                stroke="#10B981"
                strokeWidth={2.5}
                fill="url(#salaryDensityGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Distribution Legend */}
        <div className="flex flex-wrap items-center justify-between gap-2 mt-3 text-[11px] font-mono text-zinc-400">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <span className="text-zinc-200">{isCandidate ? 'Candidate' : 'Your Position'} (P{userPercentile})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-zinc-400" />
              <span>P50 Market Median</span>
            </div>
          </div>
          <div>
            <span>Spread: <strong>P10: S${viewMode === 'annual' ? `${(band.p10Annual / 1000).toFixed(0)}k` : `${band.p10Monthly}`}</strong> ~ <strong>P90: S${viewMode === 'annual' ? `${(band.p90Annual / 1000).toFixed(0)}k` : `${band.p90Monthly}`}</strong></span>
          </div>
        </div>

        {/* Data Source & Confidence Note */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-zinc-400 bg-zinc-900/90 p-3 rounded-xl border border-zinc-800">
          <div className="flex items-center gap-1.5 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span><strong className="text-zinc-200">Data Source:</strong> {band.asOf}</span>
          </div>
          <span className="mt-1 sm:mt-0 text-zinc-500 font-bold uppercase tracking-wider">
            SSOC Piecewise Interpolation Model
          </span>
        </div>

      </div>

    </div>
  );
};
