import React from 'react';
import {
  ShieldCheck,
  TrendingUp,
  FileText,
  Lock,
  ExternalLink,
  GraduationCap,
  Sparkles,
} from 'lucide-react';

interface FooterProps {
  onOpenMethodology: () => void;
  onOpenPricing: () => void;
  onOpenStudentModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenMethodology,
  onOpenPricing,
  onOpenStudentModal,
}) => {
  return (
    <footer className="mt-16 bg-[#0A0A0B] text-zinc-400 text-xs border-t border-zinc-800">
      
      {/* Mandatory Prominent Guardrail Disclaimer Banner */}
      <div className="bg-[#121214] border-b border-zinc-800 py-4 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-start gap-3 text-[11px] leading-relaxed text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
          <p>
            <strong className="text-white uppercase tracking-wider">Legal & Advisory Notice:</strong> PaySight SG provides statistical peer benchmarks and general educational illustrations based on published Ministry of Manpower (MOM) and SingStat datasets. This platform does not provide legal, financial, tax, or employment advice, and does not guarantee outcomes in compensation negotiations or recruitment. Tax computations are simplified mathematical estimates under IRAS resident rules; please consult the Inland Revenue Authority of Singapore (IRAS) or an accredited tax advisor for official filing.
          </p>
        </div>
      </div>

      {/* Main Footer Links & Info */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          {/* Col 1: Brand & Mission */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-400 flex items-center justify-center text-black font-black">
                <TrendingUp className="w-5 h-5 stroke-[2.5]" />
              </div>
              <span className="font-black text-lg text-white tracking-tight uppercase">PaySight SG</span>
            </div>
            <p className="text-zinc-400 text-xs leading-relaxed font-medium">
              Transparent, data-grounded salary intelligence and candidate matching for the Singapore market.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#1A1A1E] border border-zinc-700 text-zinc-300 text-[10px] font-mono">
              <Lock className="w-3 h-3 text-emerald-400" />
              <span>100% IN-MEMORY PRIVACY</span>
            </div>
          </div>

          {/* Col 2: Product & Tools */}
          <div className="space-y-2">
            <h4 className="font-black text-white uppercase tracking-widest text-[11px]">
              Platform Capabilities
            </h4>
            <ul className="space-y-1.5 text-xs font-semibold">
              <li>
                <button
                  onClick={onOpenMethodology}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-zinc-400"
                >
                  <FileText className="w-3.5 h-3.5 text-emerald-400" />
                  <span>SingStat / MOM Wage Model</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenMethodology}
                  className="hover:text-emerald-400 transition-colors text-zinc-400"
                >
                  2026 IRAS Tax & Relief Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenMethodology}
                  className="hover:text-emerald-400 transition-colors text-zinc-400"
                >
                  MAS CPI Inflation & Increment Math
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenStudentModal}
                  className="hover:text-emerald-400 transition-colors flex items-center gap-1 text-zinc-300 font-bold"
                >
                  <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Singapore Student Verification</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Two-Sided Marketplace */}
          <div className="space-y-2">
            <h4 className="font-black text-white uppercase tracking-widest text-[11px]">
              For Employers & Recruiters
            </h4>
            <ul className="space-y-1.5 text-xs font-semibold">
              <li>
                <span className="text-zinc-400">Transparent Benchmarked Roles</span>
              </li>
              <li>
                <span className="text-zinc-400">Blinded Candidate Shortlists</span>
              </li>
              <li>
                <span className="text-zinc-400">Double Opt-In Introduction Protocol</span>
              </li>
              <li>
                <button
                  onClick={onOpenPricing}
                  className="hover:text-emerald-300 text-emerald-400 font-black uppercase tracking-wider transition-colors flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Recruiter Plans & Credits</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Data Sources & Standards */}
          <div className="space-y-2">
            <h4 className="font-black text-white uppercase tracking-widest text-[11px]">
              Official Data References
            </h4>
            <p className="text-[11px] text-zinc-400">
              Taxonomy: Singapore Standard Occupational Classification (SSOC 2020) & MOM 14 Sector Divisions.
            </p>
            <p className="text-[11px] text-zinc-400">
              Tax: IRAS Resident Individual Income Tax Rates (YA 2026/2027).
            </p>
            <p className="text-[11px] text-zinc-400">
              CPF: 2026 Ordinary Wage Monthly Ceiling (S$8,000 / mo).
            </p>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-zinc-500 gap-2">
          <p>© 2026 PaySight SG. Built for the Singapore workforce & transparent hiring.</p>
          <div className="flex items-center gap-4 uppercase font-bold text-[10px] tracking-wider">
            <button onClick={onOpenMethodology} className="hover:text-zinc-300">
              Methodology
            </button>
            <button onClick={onOpenPricing} className="hover:text-zinc-300">
              Pricing
            </button>
            <button onClick={onOpenStudentModal} className="hover:text-zinc-300">
              Students
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
