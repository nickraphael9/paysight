import React from 'react';
import {
  User,
  Users,
  ShieldCheck,
  Database,
  Calculator,
  ArrowDown,
  Sparkles,
} from 'lucide-react';
import { FramingMode } from '../types';

interface HeroSectionProps {
  framing: FramingMode;
  onFramingChange: (framing: FramingMode) => void;
  onScrollToForm: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  framing,
  onFramingChange,
  onScrollToForm,
}) => {
  return (
    <section className="relative pt-10 pb-12 sm:pt-16 sm:pb-18 border-b border-zinc-800 bg-[#0A0A0B]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        
        {/* Trust pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900 border border-zinc-700/80 text-emerald-400 text-xs font-black uppercase tracking-wider mb-6 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Singapore Wage Data • SingStat & MOM 2025/2026 Model</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] mb-5 uppercase">
          Know where you stand.
          <br />
          <span className="text-emerald-400">Know what to ask for next.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-zinc-400 max-w-2xl mx-auto mb-8 font-medium leading-relaxed">
          Singapore compensation is notoriously opaque. Compare your salary against official Ministry of Manpower peer distributions, calculate realistic inflation-adjusted targets, and optimize your IRAS tax reliefs.
        </p>

        {/* Framing Toggle: "For myself" vs "For a candidate" */}
        <div className="inline-flex items-center p-1.5 bg-zinc-900 rounded-2xl border border-zinc-800 shadow-md mb-8">
          <button
            id="toggle-framing-myself"
            onClick={() => onFramingChange('myself')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all ${
              framing === 'myself'
                ? 'bg-zinc-800 text-white shadow-xs border border-zinc-700'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <User className="w-4 h-4 text-emerald-400" />
            <span>For myself (Employee)</span>
          </button>
          <button
            id="toggle-framing-candidate"
            onClick={() => onFramingChange('candidate')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider transition-all ${
              framing === 'candidate'
                ? 'bg-zinc-800 text-white shadow-xs border border-zinc-700'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4 text-emerald-400" />
            <span>For a candidate (Recruiter)</span>
          </button>
        </div>

        {/* Quick CTA button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            id="btn-hero-start"
            onClick={onScrollToForm}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-black uppercase tracking-wider text-black bg-emerald-400 hover:bg-emerald-300 shadow-lg shadow-emerald-500/20 transition-all focus:ring-2 focus:ring-emerald-400 focus:ring-offset-2 focus:ring-offset-black"
          >
            <span>{framing === 'myself' ? 'Benchmark My Salary' : 'Benchmark Candidate'}</span>
            <ArrowDown className="w-4 h-4 stroke-[3]" />
          </button>
        </div>

        {/* Micro Trust Indicators */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 pt-8 border-t border-zinc-800/80 text-left">
          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#121214] border border-zinc-800">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-emerald-400">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">SingStat / MOM Benchmarks</p>
              <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">Piecewise linear interpolation on SSOC percentile distributions.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#121214] border border-zinc-800">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-indigo-400">
              <Calculator className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">2026 IRAS & CPF Rules</p>
              <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">Resident tax brackets with $80k personal relief cap & $8k OW ceiling.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-xl bg-[#121214] border border-zinc-800">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-amber-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-black uppercase tracking-wider text-white">100% Private by Design</p>
              <p className="text-[11px] text-zinc-400 mt-0.5 leading-relaxed">Calculations run in-memory on your browser. Zero tracking or NRIC required.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
