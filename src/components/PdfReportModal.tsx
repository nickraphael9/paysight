import React, { useMemo } from 'react';
import {
  X,
  FileDown,
  Printer,
  TrendingUp,
  ShieldCheck,
  Award,
  CheckCircle,
  Calendar,
  Building2,
  Briefcase,
  Target,
  DollarSign,
  Calculator,
  Percent,
  Layers,
  Sparkles,
  Info,
} from 'lucide-react';
import { BenchmarkResult, TaxReliefInput } from '../types';
import { calculateIrasTax } from '../lib/calculations';
import { IRAS_PERSONAL_RELIEF_CAP } from '../data/wageTaxConstants';

interface PdfReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: BenchmarkResult;
  taxInput?: TaxReliefInput;
}

export const PdfReportModal: React.FC<PdfReportModalProps> = ({
  isOpen,
  onClose,
  result,
  taxInput,
}) => {
  if (!isOpen) return null;

  const { band, userPercentile, annualGross, monthlyGross, ageBand, input } = result;

  // Compute tax calculation for this benchmark income
  const effectiveTaxInput: TaxReliefInput = useMemo(() => {
    return taxInput || {
      residencyStatus: 'citizen',
      cpfCashTopupSelf: 0,
      cpfCashTopupFamily: 0,
      srsContribution: 0,
      spouseRelief: false,
      spouseHandicapped: false,
      qualifyingChildrenCount: 0,
      handicappedChildrenCount: 0,
      parentDependentsNonCohabit: 0,
      parentDependentsCohabit: 0,
      handicappedParentCount: 0,
      grandparentCaregiver: false,
      nsmanStatus: 'none',
      courseFees: 0,
      foreignMaidLevy: false,
      lifeInsurancePremium: 0,
    };
  }, [taxInput]);

  const taxResult = useMemo(() => {
    return calculateIrasTax(annualGross, effectiveTaxInput, input.age);
  }, [annualGross, effectiveTaxInput, input.age]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="bg-[#121214] rounded-3xl max-w-4xl w-full border border-zinc-800 shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col">
        
        {/* Top bar with actions (hidden during print) */}
        <div className="p-4 sm:p-5 bg-[#0A0A0B] text-white flex items-center justify-between shrink-0 border-b border-zinc-800 no-print">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400 stroke-[2.5]" />
            <span className="font-black text-sm uppercase tracking-wider">PaySight SG • Compensation & IRAS Tax Dossier</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="btn-print-dossier"
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-black rounded-xl text-xs font-black uppercase tracking-wider transition-colors shadow-md shadow-emerald-500/20 cursor-pointer"
            >
              <Printer className="w-4 h-4 stroke-[2.5]" />
              <span>Print / Save PDF Report</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Report Document Body */}
        <div className="p-6 sm:p-10 overflow-y-auto space-y-8 text-zinc-200 bg-[#121214]" id="printable-report">
          
          {/* Header */}
          <div className="border-b-2 border-zinc-800 pb-6 flex flex-col sm:flex-row justify-between sm:items-start gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-800">
                  Official Singapore Calibration Summary
                </span>
                <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">
                  MOM SSOC & IRAS YA 2026
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white uppercase">
                Salary Benchmark & Tax Summary Report
              </h1>
              <p className="text-xs text-zinc-400 font-medium mt-1">
                Calibrated against Singapore Ministry of Manpower Occupational Wage records & IRAS Statutory Tax Schedule
              </p>
            </div>
            
            <div className="text-left sm:text-right shrink-0">
              <span className="text-xs font-mono font-black text-emerald-300 bg-emerald-950 px-3 py-1 rounded-md border border-emerald-800 block sm:inline-block">
                VERIFIED YA 2026/2027
              </span>
              <p className="text-[10px] text-zinc-500 mt-1 font-mono">
                Date: {new Date().toLocaleDateString('en-SG', { dateStyle: 'long' })}
              </p>
            </div>
          </div>

          {/* Profile Overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#1A1A1E] border border-zinc-800 text-xs">
            <div>
              <span className="text-zinc-500 block text-[10px] uppercase font-black tracking-wider">Industry Sector</span>
              <strong className="text-white font-bold">{band.industryName}</strong>
            </div>
            <div>
              <span className="text-zinc-500 block text-[10px] uppercase font-black tracking-wider">Role (SSOC)</span>
              <strong className="text-white font-bold">{band.occupationTitle}</strong>
            </div>
            <div>
              <span className="text-zinc-500 block text-[10px] uppercase font-black tracking-wider">Age & Experience</span>
              <strong className="text-white font-bold">{input.age} yo • {input.experienceYears} yrs exp</strong>
            </div>
            <div>
              <span className="text-zinc-500 block text-[10px] uppercase font-black tracking-wider">Current Compensation</span>
              <strong className="text-emerald-400 font-mono font-black">S${annualGross.toLocaleString()} / yr</strong>
            </div>
          </div>

          {/* SECTION 1: Benchmark Standing & The Target Ask Amount */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
              <Target className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-black text-white uppercase tracking-wider">
                1. Market Percentile Standing & Calibrated Target Ask
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              
              {/* Headline Market Rank */}
              <div className="md:col-span-5 p-5 rounded-2xl bg-[#0A0A0B] border border-zinc-800 text-white flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black text-emerald-400 uppercase tracking-widest block mb-1">
                    Singapore Percentile Rank
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-white">
                      P{userPercentile}
                    </span>
                    <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider">
                      Percentile
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 mt-2 font-medium leading-relaxed">
                    Earns more than <strong className="text-emerald-400">{userPercentile}%</strong> of verified peers aged {ageBand} in Singapore.
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-zinc-800 text-xs space-y-1">
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Market Median (P50):</span>
                    <strong className="text-emerald-400 font-mono">S${band.p50Annual.toLocaleString()} / yr</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-400">Upper Quartile (P75):</span>
                    <strong className="text-zinc-200 font-mono">S${band.p75Annual.toLocaleString()} / yr</strong>
                  </div>
                </div>
              </div>

              {/* Target Compensation Request Card (The Ask) */}
              <div className="md:col-span-7 p-5 rounded-2xl bg-gradient-to-br from-emerald-950/80 via-[#1A1A1E] to-[#1A1A1E] border border-emerald-700/80 text-white space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-emerald-300 uppercase tracking-widest bg-emerald-900/90 px-2 py-0.5 rounded border border-emerald-600">
                    Recommended Target Ask Amount
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">
                    +{(result.totalSuggestedIncrementPercent * 100).toFixed(1)}% adjustment
                  </span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-black font-mono text-white">
                    S${result.targetAnnualSalary.toLocaleString()} <span className="text-sm font-sans font-bold text-zinc-400">/ year</span>
                  </h3>
                  <p className="text-xs font-mono text-emerald-400 font-bold mt-0.5">
                    (S${result.targetMonthlySalary.toLocaleString()} / month gross)
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-zinc-800 text-[11px]">
                  <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800">
                    <span className="text-zinc-400 block text-[10px] uppercase font-bold">1. MAS Core Inflation</span>
                    <strong className="text-blue-400 font-mono font-bold">+{(result.inflationRate * 100).toFixed(1)}% / yr</strong>
                  </div>
                  <div className="p-2 rounded-lg bg-zinc-900/90 border border-zinc-800">
                    <span className="text-zinc-400 block text-[10px] uppercase font-bold">2. Market Parity Gap</span>
                    <strong className="text-emerald-400 font-mono font-bold">+{(result.marketGapCagr * 100).toFixed(1)}% / yr</strong>
                  </div>
                </div>

                <p className="text-[11px] text-zinc-300 italic pt-1">
                  &ldquo;To bridge to the P{result.targetPercentile} quartile benchmark while accounting for MAS core inflation baseline.&rdquo;
                </p>
              </div>

            </div>

            {/* MOM Distribution Milestones Table */}
            <div className="grid grid-cols-5 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-[10px] text-zinc-400 font-mono block">P10</span>
                <strong className="font-mono text-xs text-zinc-300 font-bold">S${(band.p10Annual / 1000).toFixed(0)}k</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-[10px] text-zinc-400 font-mono block">P25</span>
                <strong className="font-mono text-xs text-zinc-300 font-bold">S${(band.p25Annual / 1000).toFixed(0)}k</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-950/70 border border-emerald-800">
                <span className="text-[10px] text-emerald-400 font-mono block">P50 (Median)</span>
                <strong className="font-mono text-xs text-emerald-300 font-bold">S${(band.p50Annual / 1000).toFixed(0)}k</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-[10px] text-zinc-400 font-mono block">P75</span>
                <strong className="font-mono text-xs text-zinc-200 font-bold">S${(band.p75Annual / 1000).toFixed(0)}k</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-zinc-900 border border-zinc-800">
                <span className="text-[10px] text-zinc-400 font-mono block">P90</span>
                <strong className="font-mono text-xs text-zinc-200 font-bold">S${(band.p90Annual / 1000).toFixed(0)}k</strong>
              </div>
            </div>

          </div>

          {/* SECTION 2: IRAS Resident Tax & Take-Home Pay Analysis */}
          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-2 border-b border-zinc-800 pb-2">
              <Calculator className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-black text-white uppercase tracking-wider">
                2. IRAS Resident Individual Income Tax & Take-Home Analysis (YA 2026)
              </h2>
            </div>

            {/* Key Tax Metrics Dashboard */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-800">
                <span className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">
                  Chargeable Income
                </span>
                <strong className="text-base font-black font-mono text-white block mt-1">
                  S${taxResult.chargeableIncome.toLocaleString()}
                </strong>
                <span className="text-[10px] text-zinc-500 mt-0.5 block">
                  After S${taxResult.totalAppliedReliefs.toLocaleString()} reliefs
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-800">
                <span className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">
                  Estimated Tax Payable
                </span>
                <strong className="text-base font-black font-mono text-rose-400 block mt-1">
                  S${taxResult.netTaxPayable.toLocaleString()} / yr
                </strong>
                <span className="text-[10px] text-zinc-500 mt-0.5 block">
                  (~S${Math.round(taxResult.netTaxPayable / 12).toLocaleString()} / mo)
                </span>
              </div>

              <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-800">
                <span className="text-[10px] text-zinc-400 uppercase font-black tracking-wider block">
                  Effective / Marginal Rate
                </span>
                <strong className="text-base font-black font-mono text-white block mt-1">
                  {taxResult.effectiveTaxRate.toFixed(1)}% <span className="text-xs text-zinc-400 font-normal">/ {taxResult.marginalTaxRate}%</span>
                </strong>
                <span className="text-[10px] text-zinc-500 mt-0.5 block">
                  Active Bracket: {taxResult.bracketsBreakdown.filter(b => b.taxableInBand > 0).slice(-1)[0]?.bandLabel || 'First S$20,000 (0%)'}
                </span>
              </div>

              <div className="p-4 rounded-xl bg-emerald-950/50 border border-emerald-800">
                <span className="text-[10px] text-emerald-300 uppercase font-black tracking-wider block">
                  Net Annual Take-Home
                </span>
                <strong className="text-base font-black font-mono text-emerald-400 block mt-1">
                  S${(annualGross - taxResult.netTaxPayable - taxResult.cpfEmployeeMandatoryRelief).toLocaleString()}
                </strong>
                <span className="text-[10px] text-emerald-300/80 mt-0.5 block font-bold">
                  S${Math.round((annualGross - taxResult.netTaxPayable - taxResult.cpfEmployeeMandatoryRelief) / 12).toLocaleString()} / mo liquid
                </span>
              </div>
            </div>

            {/* Deductions & Reliefs Breakdown */}
            <div className="p-4 rounded-2xl bg-[#1A1A1E] border border-zinc-800 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-black text-white uppercase tracking-wider text-xs flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Statutory Reliefs Applied (Cap: S$80,000)</span>
                </span>
                <span className="text-[11px] font-mono font-bold text-emerald-400">
                  Total Reliefs: S${taxResult.totalAppliedReliefs.toLocaleString()}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block font-medium">Earned Income</span>
                  <strong className="font-mono text-white font-bold">S${taxResult.earnedIncomeRelief.toLocaleString()}</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block font-medium">Mandatory Employee CPF</span>
                  <strong className="font-mono text-white font-bold">S${taxResult.cpfEmployeeMandatoryRelief.toLocaleString()}</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block font-medium">SRS & Voluntary CPF</span>
                  <strong className="font-mono text-white font-bold">S${(taxResult.srsRelief + taxResult.cpfCashTopupRelief).toLocaleString()}</strong>
                </div>
                <div className="p-2.5 rounded-lg bg-zinc-900 border border-zinc-800">
                  <span className="text-[10px] text-zinc-400 block font-medium">Family & Other Reliefs</span>
                  <strong className="font-mono text-white font-bold">S${(taxResult.spouseReliefAmount + taxResult.childReliefAmount + taxResult.parentReliefAmount + taxResult.lifeInsuranceReliefAmount).toLocaleString()}</strong>
                </div>
              </div>
            </div>

            {/* Performance Appraisal Framing Statement */}
            <div className="p-4 rounded-2xl bg-zinc-900 border border-zinc-800 text-xs space-y-2">
              <span className="font-black text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Performance Appraisal Pitch & Counter-Offer Wording</span>
              </span>
              <p className="text-zinc-300 font-mono text-[11px] leading-relaxed bg-[#121214] p-3 rounded-xl border border-zinc-800">
                &ldquo;Based on MOM Occupational Wage Survey statistics for <strong className="text-white">{band.occupationTitle}</strong> in <strong className="text-white">{band.industryName}</strong> (Median S${band.p50Annual.toLocaleString()}), and accounting for MAS baseline core inflation (1.5%), I propose a calibrated compensation adjustment to <strong className="text-emerald-400">S${result.targetAnnualSalary.toLocaleString()} / yr</strong> (S${result.targetMonthlySalary.toLocaleString()} / mo, +{(result.totalSuggestedIncrementPercent * 100).toFixed(1)}%).&rdquo;
              </p>
            </div>

          </div>

          {/* Legal & Data Attribution Footnote */}
          <div className="pt-4 border-t border-zinc-800 text-[10px] text-zinc-500 space-y-1">
            <p>
              <strong className="text-zinc-400">Data Sources:</strong> Ministry of Manpower Occupational Wage Survey (SSOC 2020/2026), Singapore Department of Statistics (SingStat Table Builder), and Inland Revenue Authority of Singapore (IRAS) Individual Income Tax Act (YA 2026).
            </p>
            <p>
              <strong className="text-zinc-400">Notice:</strong> This report is generated algorithmically for career planning, offer evaluation, and tax simulation. It does not constitute formal legal, accounting, or tax advisory services.
            </p>
          </div>

        </div>

      </div>
    </div>
  );
};

