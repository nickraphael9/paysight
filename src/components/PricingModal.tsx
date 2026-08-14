import React, { useState } from 'react';
import {
  X,
  Check,
  Sparkles,
  GraduationCap,
  Building2,
  ShieldCheck,
  Zap,
  ArrowRight,
  CreditCard,
} from 'lucide-react';
import { PlanType, UserAccount } from '../types';
import { SG_GST_RATE } from '../data/wageTaxConstants';

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
  userAccount: UserAccount;
  onSelectPlan: (plan: PlanType) => void;
  onOpenStudentVerification: () => void;
}

export const PricingModal: React.FC<PricingModalProps> = ({
  isOpen,
  onClose,
  userAccount,
  onSelectPlan,
  onOpenStudentVerification,
}) => {
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('annual');
  const [isCheckingOut, setIsCheckingOut] = useState<PlanType | null>(null);

  if (!isOpen) return null;

  const handleSimulateCheckout = (plan: PlanType) => {
    setIsCheckingOut(plan);
    setTimeout(() => {
      onSelectPlan(plan);
      setIsCheckingOut(null);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="bg-[#121214] rounded-3xl max-w-5xl w-full border border-zinc-800 shadow-2xl overflow-hidden relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors z-10 border border-zinc-800"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="p-6 sm:p-8 text-center bg-[#0A0A0B] border-b border-zinc-800">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-black uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Honest, Transparent Pricing • All Prices SGD (9% GST Inclusive)</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight uppercase">
            Transparent Plans for Individuals & Employers
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm max-w-xl mx-auto mt-2 font-medium">
            The core salary benchmark stays free forever. Upgrade for multi-year tracking, appraisal reports, and the two-sided talent marketplace.
          </p>

          {/* Billing Switcher */}
          <div className="inline-flex items-center p-1 bg-zinc-900 rounded-xl border border-zinc-800 mt-6">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-4 py-1.5 text-xs font-black uppercase tracking-wider rounded-lg transition-all ${
                billingPeriod === 'monthly'
                  ? 'bg-emerald-400 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingPeriod('annual')}
              className={`px-4 py-1.5 text-xs font-black uppercase tracking-wider rounded-lg transition-all flex items-center gap-1.5 ${
                billingPeriod === 'annual'
                  ? 'bg-emerald-400 text-black shadow-md'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded font-black ${
                billingPeriod === 'annual' ? 'bg-black text-emerald-300' : 'bg-emerald-950 text-emerald-400 border border-emerald-800'
              }`}>
                Save 34%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-4 gap-4 bg-[#121214]">
          
          {/* Plan 1: Free Forever Core */}
          <div className="p-5 rounded-2xl border border-zinc-800 bg-[#1A1A1E] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-black text-white text-sm uppercase tracking-tight">Free Core</h3>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-zinc-900 text-zinc-400 rounded-md border border-zinc-800">
                  Everyone
                </span>
              </div>
              <p className="text-xs text-zinc-400 mb-4">
                Transparent public good for one-off personal salary checks.
              </p>
              <div className="mb-4">
                <span className="text-3xl font-black font-mono text-white">S$0</span>
                <span className="text-xs text-zinc-500 block">Forever free, no signup</span>
              </div>

              <ul className="space-y-2 text-xs text-zinc-300 mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Instant Percentile Rank (P10–P90)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Full Peer Distribution Curve</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>2026 IRAS Tax & Marginal Rate</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Single Target Increment Calc</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                onSelectPlan('free');
                onClose();
              }}
              className="w-full py-2.5 rounded-xl border border-zinc-700 text-xs font-black uppercase tracking-wider text-zinc-300 hover:bg-zinc-800 transition-colors"
            >
              {userAccount.plan === 'free' ? 'Current Plan' : 'Use Free Core'}
            </button>
          </div>

          {/* Plan 2: Student Plus (Free for verified students) */}
          <div className="p-5 rounded-2xl border-2 border-indigo-500/60 bg-indigo-950/20 flex flex-col justify-between relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest">
              Singapore Students
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-black text-white text-sm flex items-center gap-1 uppercase tracking-tight">
                  <GraduationCap className="w-4 h-4 text-indigo-400" />
                  <span>Student Plus</span>
                </h3>
              </div>
              <p className="text-xs text-zinc-400 mb-4">
                Full Plus experience free for verified SG poly/university students.
              </p>
              <div className="mb-4">
                <span className="text-3xl font-black font-mono text-white">S$0</span>
                <span className="text-xs text-indigo-400 block font-bold">
                  With .edu.sg verification
                </span>
              </div>

              <ul className="space-y-2 text-xs text-zinc-300 mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0 stroke-[2.5]" />
                  <span>All Plus Features Included</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0 stroke-[2.5]" />
                  <span>Graduate Salary Benchmarks</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0 stroke-[2.5]" />
                  <span>Downloadable PDF Dossier</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0 stroke-[2.5]" />
                  <span>Talent Pool Discoverability</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => {
                onClose();
                onOpenStudentVerification();
              }}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-wider shadow-md transition-colors"
            >
              {userAccount.isStudentVerified ? 'Verified Student' : 'Verify School Email'}
            </button>
          </div>

          {/* Plan 3: Individual Plus */}
          <div className="p-5 rounded-2xl border-2 border-emerald-400 bg-[#1A1A1E] flex flex-col justify-between relative shadow-xl">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-400 text-black text-[10px] font-black px-3 py-0.5 rounded-full uppercase tracking-widest">
              Most Popular
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-black text-white text-sm flex items-center gap-1 uppercase tracking-tight">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Individual Plus</span>
                </h3>
              </div>
              <p className="text-xs text-zinc-400 mb-4">
                For professionals actively managing compensation & tax reliefs.
              </p>
              <div className="mb-4">
                <span className="text-3xl font-black font-mono text-emerald-400">
                  {billingPeriod === 'annual' ? 'S$39' : 'S$4.90'}
                </span>
                <span className="text-xs text-zinc-400 block font-medium">
                  {billingPeriod === 'annual' ? '/ year (S$3.25/mo)' : '/ month (GST incl.)'}
                </span>
              </div>

              <ul className="space-y-2 text-xs text-zinc-300 mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Save Benchmark History & Trends</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Multi-Scenario Tax Relief Planner</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Appraisal PDF Review Dossier</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Opt-in to Blinded Employer Matching</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handleSimulateCheckout('plus')}
              disabled={isCheckingOut === 'plus'}
              className="w-full py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-1.5"
            >
              {isCheckingOut === 'plus' ? (
                <span>Redirecting to Stripe...</span>
              ) : (
                <>
                  <CreditCard className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{userAccount.plan === 'plus' ? 'Active Member' : 'Upgrade to Plus'}</span>
                </>
              )}
            </button>
          </div>

          {/* Plan 4: Recruiter / Employer Starter */}
          <div className="p-5 rounded-2xl border border-zinc-800 bg-[#1A1A1E] flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-black text-white text-sm flex items-center gap-1 uppercase tracking-tight">
                  <Building2 className="w-4 h-4 text-emerald-400" />
                  <span>Employer Starter</span>
                </h3>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-emerald-950 text-emerald-300 rounded-md border border-emerald-800">
                  Hiring
                </span>
              </div>
              <p className="text-xs text-zinc-400 mb-4">
                Post transparent roles & match with pre-benchmarked talent.
              </p>
              <div className="mb-4">
                <span className="text-3xl font-black font-mono text-white">S$299</span>
                <span className="text-xs text-zinc-400 block">/ month (GST incl.)</span>
              </div>

              <ul className="space-y-2 text-xs text-zinc-300 mb-6">
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>5 Concurrent Active Listings</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>10 Candidate Unlocks / month</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Automatic Shortlist Match Engine</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 stroke-[2.5]" />
                  <span>Bulk Benchmark Access</span>
                </li>
              </ul>
            </div>

            <button
              onClick={() => handleSimulateCheckout('recruiter_starter')}
              disabled={isCheckingOut === 'recruiter_starter'}
              className="w-full py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-black uppercase tracking-wider border border-zinc-700 transition-colors"
            >
              {isCheckingOut === 'recruiter_starter' ? 'Connecting...' : 'Select Recruiter Plan'}
            </button>
          </div>

        </div>

        {/* Footer Guarantee */}
        <div className="p-4 bg-[#0A0A0B] border-t border-zinc-800 text-center text-xs text-zinc-400 flex items-center justify-center gap-4">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>PCI-DSS Compliant via Stripe Checkout</span>
          </span>
          <span>•</span>
          <span>Cancel anytime in 1-click</span>
          <span>•</span>
          <span>Singapore GST (9%) inclusive</span>
        </div>

      </div>
    </div>
  );
};
