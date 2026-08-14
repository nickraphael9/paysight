import React, { useState, useEffect } from 'react';
import {
  Calculator,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Info,
  DollarSign,
  Sparkles,
  HelpCircle,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Layers,
  Percent,
  FileDown,
} from 'lucide-react';
import { TaxReliefInput, TaxCalculationResult } from '../types';
import { calculateIrasTax } from '../lib/calculations';
import { IRAS_PERSONAL_RELIEF_CAP, IRAS_TAX_BANDS } from '../data/wageTaxConstants';

interface TaxReliefCalculatorProps {
  grossAnnualIncome: number;
  userAge: number;
  onOpenUpgradeModal?: () => void;
  isUnlocked?: boolean;
  onIncomeChange?: (income: number) => void;
  onExportPdf?: () => void;
}

export const TaxReliefCalculator: React.FC<TaxReliefCalculatorProps> = ({
  grossAnnualIncome,
  userAge,
  onOpenUpgradeModal,
  isUnlocked = true,
  onIncomeChange,
  onExportPdf,
}) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [customIncome, setCustomIncome] = useState<number>(grossAnnualIncome);
  const [activeSubView, setActiveSubView] = useState<'brackets' | 'reliefs' | 'suggestions'>('brackets');

  useEffect(() => {
    setCustomIncome(grossAnnualIncome);
  }, [grossAnnualIncome]);

  // Relief states
  const [reliefState, setReliefState] = useState<TaxReliefInput>({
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
    lifeInsurancePremium: 0,
  });

  const taxResult: TaxCalculationResult = calculateIrasTax(
    customIncome,
    reliefState,
    userAge
  );

  const srsCap = reliefState.residencyStatus === 'foreigner' ? 35700 : 15300;

  const handleIncomeUpdate = (val: number) => {
    const safe = Math.max(0, val);
    setCustomIncome(safe);
    if (onIncomeChange) {
      onIncomeChange(safe);
    }
  };

  return (
    <div className="bg-[#121214] rounded-2xl border border-zinc-800 shadow-xl p-6 sm:p-8">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-zinc-800">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-700/60 mb-1.5">
            <Calculator className="w-3.5 h-3.5" />
            <span>IRAS Resident Income Tax & CPF Model</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase">
            IRAS Tax Brackets & Relief Planner (YA 2026)
          </h2>
          <p className="text-xs text-zinc-400 mt-1">
            Singapore Inland Revenue Authority individual progressive tax schedule & relief deductions.
          </p>
        </div>

        {/* Right side: Quick Income Adjustment & PDF Export */}
        <div className="flex flex-wrap items-center gap-2">
          {onExportPdf && (
            <button
              id="btn-tax-export-pdf"
              onClick={onExportPdf}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider transition-all shadow-md shadow-emerald-500/20 cursor-pointer"
            >
              <FileDown className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Summary PDF</span>
            </button>
          )}

          <div className="flex items-center gap-2 bg-[#1A1A1E] p-1.5 rounded-xl border border-zinc-700">
            <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider pl-2">
              Annual Income:
            </span>
            <div className="relative">
              <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-500">S$</span>
              <input
                type="number"
                step="1000"
                value={customIncome || ''}
                onChange={e => handleIncomeUpdate(parseInt(e.target.value, 10) || 0)}
                className="w-28 sm:w-36 pl-7 pr-2 py-1 bg-zinc-900 border border-zinc-700 rounded-lg text-xs font-mono font-bold text-white focus:outline-none focus:border-emerald-400"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Headline Tax Metrics Grid (Always Visible & Free) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        
        {/* Effective Tax Rate */}
        <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Effective Tax Rate</span>
            <div className="group relative cursor-pointer">
              <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block w-48 p-2 bg-black text-zinc-300 text-[10px] rounded-lg border border-zinc-700 shadow-xl z-20">
                Total tax payable divided by gross annual income.
              </div>
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black font-mono text-white mt-1">
            {taxResult.effectiveTaxRate.toFixed(1)}%
          </p>
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
            vs {taxResult.grossEffectiveRateWithoutReliefs.toFixed(1)}% before reliefs
          </span>
        </div>

        {/* Marginal Tax Bracket */}
        <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Marginal Bracket</span>
            <div className="group relative cursor-pointer">
              <HelpCircle className="w-3.5 h-3.5 text-zinc-500" />
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block w-48 p-2 bg-black text-zinc-300 text-[10px] rounded-lg border border-zinc-700 shadow-xl z-20">
                The tax rate applied to your top dollar of chargeable income.
              </div>
            </div>
          </div>
          <p className="text-2xl sm:text-3xl font-black font-mono text-emerald-400 mt-1">
            {taxResult.marginalTaxRate.toFixed(1)}%
          </p>
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
            Top tax band rate
          </span>
        </div>

        {/* Total Tax Payable */}
        <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700">
          <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Est. Tax Payable</span>
          <p className="text-2xl sm:text-3xl font-black font-mono text-white mt-1">
            S${taxResult.netTaxPayable.toLocaleString()}
          </p>
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">
            Chargeable: S${taxResult.chargeableIncome.toLocaleString()}
          </span>
        </div>

        {/* Total Relief Savings */}
        <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-700/60">
          <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">Relief Tax Saved</span>
          <p className="text-2xl sm:text-3xl font-black font-mono text-emerald-400 mt-1">
            S${taxResult.totalTaxSaved.toLocaleString()}
          </p>
          <span className="text-[10px] font-bold text-emerald-500/80 uppercase tracking-wider">
            Applied: S${taxResult.totalAppliedReliefs.toLocaleString()}
          </span>
        </div>

      </div>

      {/* Sub-Navigation Tabs within Tax Planner */}
      <div className="flex items-center gap-2 mb-6 border-b border-zinc-800 pb-3">
        <button
          type="button"
          onClick={() => setActiveSubView('brackets')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeSubView === 'brackets'
              ? 'bg-emerald-400 text-black shadow-md shadow-emerald-500/20'
              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>Progressive Tax Brackets</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubView('reliefs')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeSubView === 'reliefs'
              ? 'bg-emerald-400 text-black shadow-md shadow-emerald-500/20'
              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
          }`}
        >
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Personal Reliefs & CPF</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSubView('suggestions')}
          className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all ${
            activeSubView === 'suggestions'
              ? 'bg-emerald-400 text-black shadow-md shadow-emerald-500/20'
              : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Tax Optimization Ideas</span>
        </button>
      </div>

      {/* VIEW 1: Progressive Tax Brackets Table */}
      {activeSubView === 'brackets' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-black text-zinc-300 uppercase tracking-widest">
              IRAS Resident Individual Income Tax Brackets (YA 2026)
            </h3>
            <span className="text-[11px] font-mono font-bold text-zinc-400">
              Chargeable Income: <strong className="text-white">S${taxResult.chargeableIncome.toLocaleString()}</strong>
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-zinc-700 bg-[#1A1A1E]">
            <table className="w-full text-left text-xs">
              <thead className="bg-zinc-900 text-[10px] font-black uppercase tracking-widest text-zinc-400 border-b border-zinc-700">
                <tr>
                  <th className="py-3 px-4">Chargeable Income Bracket</th>
                  <th className="py-3 px-4 text-center">Tax Rate</th>
                  <th className="py-3 px-4 text-right">Taxable in Band</th>
                  <th className="py-3 px-4 text-right">Tax Payable</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800">
                {taxResult.bracketsBreakdown.map((b, idx) => {
                  const isCurrentMarginal = b.taxableInBand > 0 && b.ratePercent === taxResult.marginalTaxRate;
                  const isPassed = b.taxableInBand > 0;
                  return (
                    <tr
                      key={idx}
                      className={`transition-colors ${
                        isCurrentMarginal
                          ? 'bg-emerald-950/40 text-white font-bold'
                          : isPassed
                          ? 'text-zinc-200'
                          : 'text-zinc-500 opacity-60'
                      }`}
                    >
                      <td className="py-2.5 px-4 font-mono flex items-center gap-2">
                        {isCurrentMarginal && (
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                        )}
                        <span>{b.bandLabel}</span>
                        {isCurrentMarginal && (
                          <span className="text-[9px] font-black uppercase px-1.5 py-0.2 rounded bg-emerald-900 text-emerald-300 border border-emerald-700 ml-1">
                            Marginal Tier
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-center font-mono font-bold">
                        {b.ratePercent}%
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono">
                        S${b.taxableInBand.toLocaleString()}
                      </td>
                      <td className="py-2.5 px-4 text-right font-mono font-bold text-white">
                        S${b.taxInBand.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot className="bg-zinc-900/90 border-t border-zinc-700 font-bold">
                <tr>
                  <td className="py-3 px-4 uppercase text-zinc-300" colSpan={2}>
                    Total Net Tax Payable (After S${taxResult.totalAppliedReliefs.toLocaleString()} Deductions)
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-zinc-400">
                    S${taxResult.chargeableIncome.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-black text-emerald-400 text-sm">
                    S${taxResult.netTaxPayable.toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}

      {/* VIEW 2: Personal Reliefs & CPF Tracker */}
      {activeSubView === 'reliefs' && (
        <div className="space-y-6">
          
          {/* Personal Relief Cap Tracker ($80k Cap) */}
          <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs mb-2">
              <span className="font-black uppercase tracking-wider text-zinc-300">
                IRAS Personal Income Tax Relief Cap Tracker
              </span>
              <span className="font-mono font-bold text-zinc-400">
                S${taxResult.totalAppliedReliefs.toLocaleString()} / S${IRAS_PERSONAL_RELIEF_CAP.toLocaleString()} (Cap)
              </span>
            </div>
            
            {/* Progress bar */}
            <div className="w-full bg-zinc-800 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-2.5 transition-all duration-300 ${
                  taxResult.reliefCapHit ? 'bg-amber-400' : 'bg-emerald-400'
                }`}
                style={{
                  width: `${Math.min(100, (taxResult.totalAppliedReliefs / IRAS_PERSONAL_RELIEF_CAP) * 100)}%`,
                }}
              />
            </div>

            {taxResult.reliefCapHit ? (
              <p className="text-xs text-amber-300 font-bold mt-2 flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-400" />
                <span>You have reached the statutory Singapore S$80,000 personal relief ceiling. Excess reliefs are not deductible.</span>
              </p>
            ) : (
              <p className="text-xs text-zinc-400 mt-2 font-medium">
                You have <strong className="text-white font-mono font-bold">S${taxResult.reliefCapRemaining.toLocaleString()}</strong> in available personal tax relief headroom remaining for this Year of Assessment.
              </p>
            )}
          </div>

          {/* Residency Selector */}
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="font-black text-zinc-400 uppercase tracking-widest">
              Residency Status:
            </span>
            <div className="inline-flex rounded-xl border border-zinc-800 p-1 bg-zinc-900">
              <button
                type="button"
                id="btn-residency-citizen"
                onClick={() => setReliefState({ ...reliefState, residencyStatus: 'citizen' })}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                  reliefState.residencyStatus === 'citizen'
                    ? 'bg-emerald-400 text-black shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Singapore Citizen
              </button>
              <button
                type="button"
                id="btn-residency-pr"
                onClick={() => setReliefState({ ...reliefState, residencyStatus: 'pr' })}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                  reliefState.residencyStatus === 'pr'
                    ? 'bg-emerald-400 text-black shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Permanent Resident (PR)
              </button>
              <button
                type="button"
                id="btn-residency-foreigner"
                onClick={() => setReliefState({ ...reliefState, residencyStatus: 'foreigner' })}
                className={`px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                  reliefState.residencyStatus === 'foreigner'
                    ? 'bg-emerald-400 text-black shadow-md'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Foreigner (Resident Rate)
              </button>
            </div>
          </div>

          {/* Grid of Interactive Relief Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Automatic Mandatory CPF Relief */}
            <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-wider">1. Mandatory Employee CPF Relief</p>
                  <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                    Automatic 20% on Ordinary Wages up to $8,000/mo ($96k/yr ceiling).
                  </p>
                </div>
                <span className="text-xs font-mono font-black text-emerald-400 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-700">
                  S${taxResult.cpfEmployeeMandatoryRelief.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Automatic Earned Income Relief */}
            <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-wider">2. Earned Income Relief (Automatic)</p>
                  <p className="text-[11px] text-zinc-400 mt-1 leading-relaxed">
                    Tiered by age: $1k (&lt;55), $6k (55–59), $8k (60+).
                  </p>
                </div>
                <span className="text-xs font-mono font-black text-emerald-400 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-700">
                  S${taxResult.earnedIncomeRelief.toLocaleString()}
                </span>
              </div>
            </div>

            {/* SRS Voluntary Contributions */}
            <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-wider">3. SRS Voluntary Contribution</p>
                  <p className="text-[11px] text-zinc-400">
                    Max: S${srsCap.toLocaleString()} / year.
                  </p>
                </div>
                <span className="text-xs font-mono font-black text-emerald-400 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-700">
                  S${reliefState.srsContribution.toLocaleString()}
                </span>
              </div>
              <input
                id="slider-srs-relief"
                type="range"
                min="0"
                max={srsCap}
                step="500"
                value={reliefState.srsContribution}
                onChange={e =>
                  setReliefState({ ...reliefState, srsContribution: parseInt(e.target.value, 10) || 0 })
                }
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-400"
              />
              <div className="flex justify-between text-[10px] font-mono text-zinc-500 font-bold uppercase">
                <span>$0</span>
                <span>$5,000</span>
                <span>$10,000</span>
                <span>Max S${srsCap.toLocaleString()}</span>
              </div>
            </div>

            {/* CPF Cash Top-Up (Self + Family) */}
            <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-xs font-black text-white uppercase tracking-wider">4. CPF Cash Top-Up (SA/RA Top-Up)</p>
                  <p className="text-[11px] text-zinc-400">
                    Up to $8,000 for self + $8,000 for family (Max $16,000 combined).
                  </p>
                </div>
                <span className="text-xs font-mono font-black text-emerald-400 bg-zinc-900 px-2.5 py-1 rounded-lg border border-zinc-700">
                  S${(reliefState.cpfCashTopupSelf + reliefState.cpfCashTopupFamily).toLocaleString()}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider block mb-1">Self (Max $8k)</label>
                  <input
                    type="number"
                    min="0"
                    max="8000"
                    step="500"
                    value={reliefState.cpfCashTopupSelf || ''}
                    onChange={e =>
                      setReliefState({
                        ...reliefState,
                        cpfCashTopupSelf: Math.min(8000, parseInt(e.target.value, 10) || 0),
                      })
                    }
                    placeholder="0"
                    className="w-full px-2.5 py-1.5 text-xs font-mono font-bold bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black text-zinc-400 uppercase tracking-wider block mb-1">Family (Max $8k)</label>
                  <input
                    type="number"
                    min="0"
                    max="8000"
                    step="500"
                    value={reliefState.cpfCashTopupFamily || ''}
                    onChange={e =>
                      setReliefState({
                        ...reliefState,
                        cpfCashTopupFamily: Math.min(8000, parseInt(e.target.value, 10) || 0),
                      })
                    }
                    placeholder="0"
                    className="w-full px-2.5 py-1.5 text-xs font-mono font-bold bg-zinc-900 border border-zinc-700 rounded-lg text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>
            </div>

            {/* Qualifying Children & Dependants */}
            <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
              <p className="text-xs font-black text-white uppercase tracking-wider">5. Qualifying Child Relief (QCR)</p>
              <p className="text-[11px] text-zinc-400">
                S$4,000 per child (S$7,500 for handicapped child).
              </p>
              <div className="flex items-center gap-3 pt-1">
                <label className="text-xs text-zinc-400 font-bold uppercase tracking-wider">Children:</label>
                <div className="flex items-center gap-1">
                  {[0, 1, 2, 3, 4].map(count => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setReliefState({ ...reliefState, qualifyingChildrenCount: count })}
                      className={`w-7 h-7 rounded-lg text-xs font-black transition-all ${
                        reliefState.qualifyingChildrenCount === count
                          ? 'bg-emerald-400 text-black'
                          : 'bg-zinc-900 border border-zinc-700 text-zinc-300 hover:bg-zinc-800'
                      }`}
                    >
                      {count}
                    </button>
                  ))}
                </div>
                <span className="text-xs font-mono font-bold text-white ml-auto">
                  S${taxResult.childReliefAmount.toLocaleString()}
                </span>
              </div>
            </div>

            {/* Parent & Spouse Reliefs */}
            <div className="p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700 space-y-2">
              <p className="text-xs font-black text-white uppercase tracking-wider">6. Parent & Spouse Reliefs</p>
              <div className="space-y-2 pt-1 text-xs">
                <label className="flex items-center gap-2 cursor-pointer font-bold text-zinc-300">
                  <input
                    type="checkbox"
                    checked={reliefState.spouseRelief}
                    onChange={e => setReliefState({ ...reliefState, spouseRelief: e.target.checked })}
                    className="rounded text-emerald-400 focus:ring-emerald-400 bg-zinc-900 border-zinc-700"
                  />
                  <span>Spouse Relief (S$2,000 / $5.5k handicapped)</span>
                </label>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-zinc-400 font-bold uppercase tracking-wider">Dependent Parents (55+):</span>
                  <select
                    value={reliefState.parentDependentsNonCohabit}
                    onChange={e =>
                      setReliefState({
                        ...reliefState,
                        parentDependentsNonCohabit: parseInt(e.target.value, 10) || 0,
                      })
                    }
                    className="text-xs font-bold bg-zinc-900 border border-zinc-700 text-white rounded-lg px-2.5 py-1 focus:outline-none focus:border-emerald-400"
                  >
                    <option value={0}>0 parents</option>
                    <option value={1}>1 ($5,500)</option>
                    <option value={2}>2 ($11,000)</option>
                  </select>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* VIEW 3: Educational Tax Optimization Ideas */}
      {activeSubView === 'suggestions' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-black uppercase tracking-wider text-xs">
            <Sparkles className="w-4 h-4" />
            <span>Educational Tax Optimization Ideas (Generic Estimates)</span>
          </div>
          
          <div className="space-y-2">
            {taxResult.suggestions.map((sug, idx) => (
              <div key={idx} className="p-3 bg-zinc-900 rounded-xl border border-zinc-800 text-xs">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-white">{sug.title}</span>
                  <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-emerald-950 text-emerald-400 border border-emerald-800 rounded-md">
                    Est. Saving: ~S${sug.potentialSavings.toLocaleString()}
                  </span>
                </div>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  {sug.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-zinc-500 italic">
            * Note: Suggestions are general mathematical illustrations based on IRAS 2026 published guidelines. Always verify with IRAS or a registered tax consultant for personal filing.
          </p>
        </div>
      )}

    </div>
  );
};
