import React, { useState, useMemo } from 'react';
import {
  Search,
  Briefcase,
  Building,
  DollarSign,
  Calendar,
  Award,
  Sparkles,
  ChevronDown,
  Info,
  Check,
} from 'lucide-react';
import { BenchmarkInput, FramingMode, Occupation, IndustrySector } from '../types';
import { MOM_INDUSTRIES, SSOC_OCCUPATIONS } from '../data/wageTaxConstants';

interface BenchmarkFormProps {
  input: BenchmarkInput;
  onChange: (input: BenchmarkInput) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const BenchmarkForm: React.FC<BenchmarkFormProps> = ({
  input,
  onChange,
  onSubmit,
}) => {
  const [occupationSearch, setOccupationSearch] = useState('');
  const [isOccDropdownOpen, setIsOccDropdownOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Filter occupations: prioritize the selected industry
  const filteredOccupations = useMemo(() => {
    const query = occupationSearch.toLowerCase().trim();
    if (!query) {
      // If industry selected, filter to that industry first
      const industryOccs = SSOC_OCCUPATIONS.filter(o => o.industryId === input.industryId);
      return industryOccs.length > 0 ? industryOccs : SSOC_OCCUPATIONS;
    }
    return SSOC_OCCUPATIONS.filter(
      o =>
        o.title.toLowerCase().includes(query) ||
        o.category.toLowerCase().includes(query) ||
        o.keywords.some(k => k.toLowerCase().includes(query))
    );
  }, [occupationSearch, input.industryId]);

  const selectedOccupation = useMemo(() => {
    return SSOC_OCCUPATIONS.find(o => o.id === input.occupationId) || SSOC_OCCUPATIONS[0];
  }, [input.occupationId]);

  const selectedIndustry = useMemo(() => {
    return MOM_INDUSTRIES.find(i => i.id === input.industryId) || MOM_INDUSTRIES[0];
  }, [input.industryId]);

  // Handle Industry change: auto-select first occupation in that industry if current occupation is in a different industry
  const handleIndustryChange = (newIndustryId: string) => {
    const matchingOccs = SSOC_OCCUPATIONS.filter(o => o.industryId === newIndustryId);
    const isCurrentOccInNewIndustry = matchingOccs.some(o => o.id === input.occupationId);
    
    onChange({
      ...input,
      industryId: newIndustryId,
      occupationId: isCurrentOccInNewIndustry ? input.occupationId : (matchingOccs[0]?.id || input.occupationId),
    });
  };

  // Handle preset quick picks
  const applyPreset = (indId: string, occId: string, age: number, exp: number, comp: number) => {
    onChange({
      ...input,
      industryId: indId,
      occupationId: occId,
      age,
      experienceYears: exp,
      totalAnnualComp: comp,
      hasBreakdown: false,
      baseSalaryMonthly: Math.round((comp * 0.85) / 12),
      bonusAnnual: Math.round(comp * 0.15),
    });
    setErrorMsg(null);
  };

  const handleTotalCompChange = (val: number) => {
    const safeVal = Math.max(0, val);
    onChange({
      ...input,
      totalAnnualComp: safeVal,
      baseSalaryMonthly: Math.round((safeVal * 0.85) / 12),
      bonusAnnual: Math.round(safeVal * 0.15),
    });
  };

  const handleBreakdownBaseChange = (baseMonthly: number) => {
    const safeBase = Math.max(0, baseMonthly);
    const total = safeBase * 12 + input.bonusAnnual;
    onChange({
      ...input,
      baseSalaryMonthly: safeBase,
      totalAnnualComp: total,
    });
  };

  const handleBreakdownBonusChange = (bonus: number) => {
    const safeBonus = Math.max(0, bonus);
    const total = input.baseSalaryMonthly * 12 + safeBonus;
    onChange({
      ...input,
      bonusAnnual: safeBonus,
      totalAnnualComp: total,
    });
  };

  const handleOccupationSelect = (occ: Occupation) => {
    onChange({
      ...input,
      occupationId: occ.id,
      industryId: occ.industryId, // sync matching default industry
    });
    setIsOccDropdownOpen(false);
    setOccupationSearch('');
  };

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.age < 16 || input.age > 75) {
      setErrorMsg('Please enter an age between 16 and 75.');
      return;
    }
    if (input.experienceYears > input.age - 15) {
      setErrorMsg(`Years of experience (${input.experienceYears}) cannot exceed age minus 15.`);
      return;
    }
    if (input.totalAnnualComp <= 0) {
      setErrorMsg('Please enter a valid compensation figure.');
      return;
    }
    setErrorMsg(null);
    onSubmit(e);
  };

  const isCandidate = input.framing === 'candidate';

  return (
    <div id="benchmark-form-section" className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      
      {/* Quick Presets Bar */}
      <div className="mb-6">
        <p className="text-xs font-black text-zinc-400 uppercase tracking-widest mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>Quick Benchmark Presets</span>
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => applyPreset('infocomm', 'software-engineer', 30, 6, 110000)}
            className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/50 text-zinc-300 hover:text-white transition-all font-bold uppercase tracking-wider"
          >
            Infocomm • Software Engineer • 30yo • $110k
          </button>
          <button
            type="button"
            onClick={() => applyPreset('finance', 'product-manager', 34, 8, 145000)}
            className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/50 text-zinc-300 hover:text-white transition-all font-bold uppercase tracking-wider"
          >
            Finance • Fintech PM • 34yo • $145k
          </button>
          <button
            type="button"
            onClick={() => applyPreset('finance', 'investment-analyst', 28, 5, 130000)}
            className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/50 text-zinc-300 hover:text-white transition-all font-bold uppercase tracking-wider"
          >
            Finance • Investment Analyst • 28yo • $130k
          </button>
          <button
            type="button"
            onClick={() => applyPreset('professional', 'corporate-lawyer', 33, 7, 160000)}
            className="text-xs px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-emerald-500/50 text-zinc-300 hover:text-white transition-all font-bold uppercase tracking-wider"
          >
            Prof Services • Counsel • 33yo • $160k
          </button>
        </div>
      </div>

      {/* Main Benchmark Card Form */}
      <div className="bg-[#121214] rounded-2xl border border-zinc-800 shadow-xl p-6 sm:p-8">
        
        <div className="flex items-center justify-between pb-6 mb-6 border-b border-zinc-800">
          <div>
            <h2 className="text-xl font-black text-white uppercase tracking-tight">
              {isCandidate ? 'Candidate Compensation Profile' : 'Your Professional Profile'}
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Select Industry first, then your Role, to determine your market percentile standing and the exact target amount to request.
            </p>
          </div>
          <span className="hidden sm:inline-flex text-[10px] font-black text-emerald-300 bg-emerald-950/80 px-3 py-1 rounded-md border border-emerald-700/60 uppercase tracking-widest">
            MOM SSOC Taxonomy
          </span>
        </div>

        {errorMsg && (
          <div className="mb-6 p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs font-bold flex items-center gap-2">
            <Info className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={validateAndSubmit} className="space-y-6">
          
          {/* STEP 1: Industry Sector FIRST */}
          <div>
            <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
              1. Industry Sector (14 MOM Classification Sectors)
            </label>
            <div className="relative">
              <select
                id="select-industry"
                value={input.industryId}
                onChange={e => handleIndustryChange(e.target.value)}
                className="w-full px-4 py-3 bg-[#1A1A1E] border border-zinc-700 rounded-xl text-sm font-bold text-white focus:ring-2 focus:ring-emerald-400 focus:outline-none appearance-none cursor-pointer"
              >
                {MOM_INDUSTRIES.map(ind => (
                  <option key={ind.id} value={ind.id} className="bg-[#1A1A1E] text-white">
                    {ind.name} ({ind.shortCode})
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-zinc-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
            <p className="text-[11px] text-zinc-400 mt-1.5 flex items-center gap-1 font-medium">
              <Building className="w-3 h-3 text-zinc-500" />
              <span>{selectedIndustry.description}</span>
            </p>
          </div>

          {/* STEP 2: Occupation / Role SECOND (Filtered by Selected Industry) */}
          <div className="relative">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest">
                2. Occupation / Role (SSOC Classification in {selectedIndustry.shortCode})
              </label>
              <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">
                {filteredOccupations.length} roles in {selectedIndustry.shortCode}
              </span>
            </div>
            
            <div className="relative">
              <button
                type="button"
                id="btn-select-occupation"
                onClick={() => setIsOccDropdownOpen(!isOccDropdownOpen)}
                className="w-full flex items-center justify-between px-4 py-3 bg-[#1A1A1E] hover:bg-[#222228] border border-zinc-700 rounded-xl text-left transition-colors focus:ring-2 focus:ring-emerald-400 focus:outline-none"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-center text-emerald-400 shrink-0">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-bold text-white truncate">
                      {selectedOccupation.title}
                    </p>
                    <p className="text-xs text-zinc-400 truncate">
                      SSOC {selectedOccupation.ssocCode} • {selectedOccupation.category}
                    </p>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-zinc-400 shrink-0 ml-2" />
              </button>

              {/* Occupation Search Dropdown Popover */}
              {isOccDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-2 z-50 bg-[#1A1A1E] rounded-xl border border-zinc-700 shadow-2xl p-3 max-h-80 overflow-y-auto">
                  <div className="relative mb-3">
                    <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      placeholder={`Search roles in ${selectedIndustry.name} or type any keyword...`}
                      value={occupationSearch}
                      onChange={e => setOccupationSearch(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-xs bg-zinc-900 border border-zinc-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      autoFocus
                    />
                  </div>

                  <div className="space-y-1">
                    {filteredOccupations.map(occ => {
                      const isSelected = occ.id === input.occupationId;
                      return (
                        <button
                          key={occ.id}
                          type="button"
                          onClick={() => handleOccupationSelect(occ)}
                          className={`w-full flex items-start justify-between p-2.5 rounded-lg text-left text-xs transition-colors ${
                            isSelected
                              ? 'bg-emerald-950/70 text-emerald-300 border border-emerald-700/60 font-bold'
                              : 'hover:bg-zinc-800/80 text-zinc-200'
                          }`}
                        >
                          <div>
                            <p className="font-bold">{occ.title}</p>
                            <p className="text-[11px] text-zinc-400 mt-0.5">
                              {occ.category} • SSOC {occ.ssocCode}
                            </p>
                          </div>
                          {isSelected && <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Row 3: Age & Experience Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Age */}
            <div>
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                3. {isCandidate ? "Candidate's Age" : 'Your Age'}
              </label>
              <div className="relative">
                <input
                  id="input-age"
                  type="number"
                  min="16"
                  max="75"
                  value={input.age || ''}
                  onChange={e => onChange({ ...input, age: parseInt(e.target.value, 10) || 0 })}
                  className="w-full pl-10 pr-4 py-3 bg-[#1A1A1E] border border-zinc-700 rounded-xl text-sm font-bold text-white focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  placeholder="e.g. 31"
                  required
                />
                <Calendar className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
              <p className="text-[11px] text-zinc-400 mt-1 font-medium">
                Mapped to standard 5-yr MOM age cohorts (<span className="font-bold text-zinc-300">25–29, 30–34, 35–39, etc.</span>)
              </p>
            </div>

            {/* Experience */}
            <div>
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                4. Total Experience (Years)
              </label>
              <div className="relative">
                <input
                  id="input-experience"
                  type="number"
                  min="0"
                  max="50"
                  value={input.experienceYears}
                  onChange={e =>
                    onChange({
                      ...input,
                      experienceYears: parseInt(e.target.value, 10) || 0,
                    })
                  }
                  className="w-full pl-10 pr-4 py-3 bg-[#1A1A1E] border border-zinc-700 rounded-xl text-sm font-bold text-white focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                  placeholder="e.g. 6"
                  required
                />
                <Award className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
              <p className="text-[11px] text-zinc-400 mt-1 font-medium">
                Relevant professional domain experience in Singapore/globally.
              </p>
            </div>

          </div>

          {/* Row 4: Total Compensation & Optional Breakdown */}
          <div className="pt-2 border-t border-zinc-800">
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest">
                5. Total Annual Compensation (Base + AWS/Bonus)
              </label>
              
              <button
                type="button"
                id="btn-toggle-breakdown"
                onClick={() => onChange({ ...input, hasBreakdown: !input.hasBreakdown })}
                className="text-xs font-extrabold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 uppercase tracking-wider"
              >
                {input.hasBreakdown ? 'Switch to Single Annual Total' : 'Optional: Split Base & Bonus'}
              </button>
            </div>

            {!input.hasBreakdown ? (
              <div>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-black text-zinc-500">
                    S$
                  </span>
                  <input
                    id="input-total-comp"
                    type="number"
                    step="1000"
                    min="10000"
                    value={input.totalAnnualComp || ''}
                    onChange={e => handleTotalCompChange(parseInt(e.target.value, 10) || 0)}
                    className="w-full pl-12 pr-4 py-3.5 bg-[#1A1A1E] border border-zinc-700 rounded-xl text-lg font-black text-white font-mono focus:ring-2 focus:ring-emerald-400 focus:outline-none"
                    placeholder="e.g. 120000"
                    required
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-300 bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-700">
                    ~S${Math.round((input.totalAnnualComp || 0) / 12).toLocaleString()} / mo gross
                  </div>
                </div>
                <p className="text-[11px] text-zinc-400 mt-1.5 font-medium">
                  Gross annual package in SGD including 13th month / AWS and performance bonus before tax & CPF deductions.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#1A1A1E] border border-zinc-700">
                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">
                    Monthly Base Salary (SGD)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-500">
                      S$
                    </span>
                    <input
                      id="input-base-salary"
                      type="number"
                      step="100"
                      value={input.baseSalaryMonthly || ''}
                      onChange={e => handleBreakdownBaseChange(parseInt(e.target.value, 10) || 0)}
                      className="w-full pl-9 pr-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm font-bold text-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      placeholder="e.g. 8500"
                    />
                  </div>
                  <span className="text-[10px] text-zinc-400 mt-0.5 block">
                    Base: S${((input.baseSalaryMonthly || 0) * 12).toLocaleString()} / yr
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-zinc-300 mb-1">
                    Annual Bonus & AWS (SGD)
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-zinc-500">
                      S$
                    </span>
                    <input
                      id="input-bonus-annual"
                      type="number"
                      step="500"
                      value={input.bonusAnnual || ''}
                      onChange={e => handleBreakdownBonusChange(parseInt(e.target.value, 10) || 0)}
                      className="w-full pl-9 pr-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm font-bold text-white font-mono focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      placeholder="e.g. 18000"
                    />
                  </div>
                  <span className="text-[10px] text-zinc-400 mt-0.5 block">
                    Total: <strong className="text-white">S${(input.totalAnnualComp || 0).toLocaleString()}</strong> / yr
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4 space-y-2">
            <button
              id="btn-calculate-benchmark"
              type="submit"
              className="w-full py-4 px-6 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-sm sm:text-base font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-black"
            >
              <span>{isCandidate ? 'Analyze Candidate Benchmark & Target' : 'Calculate My Benchmark & Target Ask Amount'}</span>
              <Sparkles className="w-4 h-4" />
            </button>
            <p className="text-center text-[11px] text-zinc-500 font-medium">
              Calculates your percentile standing against official MOM records and outputs the calibrated amount to request for.
            </p>
          </div>

        </form>
      </div>

    </div>
  );
};
