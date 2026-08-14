/**
 * PaySight SG — Master Application Component
 * Singapore Salary Benchmark, Tax Relief Planner & Transparent Talent Marketplace
 */

import React, { useState, useMemo } from 'react';
import {
  FramingMode,
  BenchmarkInput,
  BenchmarkResult,
  UserAccount,
  PlanType,
  TalentProfile,
  EmployerJobListing,
  SavedBenchmarkRecord,
  NotificationItem,
} from './types';
import { defaultWageProvider } from './data/WageDataProvider';
import {
  getAgeBand,
  calculatePercentile,
  calculateSalaryAtPercentile,
  calculateIncrementPlan,
} from './lib/calculations';
import { INITIAL_TALENT_POOL, INITIAL_EMPLOYER_JOBS } from './data/mockTalentAndJobs';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BenchmarkForm } from './components/BenchmarkForm';
import { PercentileVisualizer } from './components/PercentileVisualizer';
import { IncrementPlannerCard } from './components/IncrementPlannerCard';
import { TaxReliefCalculator } from './components/TaxReliefCalculator';
import { EmployerPortal } from './components/EmployerPortal';
import { PricingModal } from './components/PricingModal';
import { StudentVerificationModal } from './components/StudentVerificationModal';
import { MethodologyModal } from './components/MethodologyModal';
import { PdfReportModal } from './components/PdfReportModal';
import { TalentProfileModal } from './components/TalentProfileModal';
import { NotificationDrawer } from './components/NotificationDrawer';
import { HistoryDrawer } from './components/HistoryDrawer';
import { DisqusComments } from './components/DisqusComments';
import { Footer } from './components/Footer';

export default function App() {
  // Top-Level Tabs: "Benchmark my salary", "IRAS Tax & Reliefs", "For Employers"
  const [activeTab, setActiveTab] = useState<'benchmark' | 'tax' | 'employer'>('benchmark');

  // User Account & Subscription Plan State
  const [userAccount, setUserAccount] = useState<UserAccount>({
    plan: 'free',
    recruiterCredits: 5,
    activeListingsCount: 3,
  });

  // Benchmark Form Input State
  const [benchmarkInput, setBenchmarkInput] = useState<BenchmarkInput>({
    framing: 'myself',
    age: 31,
    experienceYears: 6,
    industryId: 'infocomm',
    occupationId: 'software-engineer',
    hasBreakdown: false,
    baseSalaryMonthly: 8500,
    bonusAnnual: 18000,
    totalAnnualComp: 120000,
  });

  // Benchmark Computed Result State
  const [benchmarkResult, setBenchmarkResult] = useState<BenchmarkResult | null>(() => {
    // Initial default calculation so results are demo-ready immediately
    const ageBand = getAgeBand(31);
    const band = defaultWageProvider.getPercentiles('software-engineer', 'infocomm', ageBand);
    const userPercentile = calculatePercentile(120000, band);
    const targetPercentile = 75;
    const targetSalary = calculateSalaryAtPercentile(targetPercentile, band);
    const plan = calculateIncrementPlan(120000, targetSalary, 3);

    return {
      input: {
        framing: 'myself',
        age: 31,
        experienceYears: 6,
        industryId: 'infocomm',
        occupationId: 'software-engineer',
        hasBreakdown: false,
        baseSalaryMonthly: 8500,
        bonusAnnual: 18000,
        totalAnnualComp: 120000,
      },
      ageBand,
      band,
      userPercentile,
      monthlyGross: 10000,
      annualGross: 120000,
      targetPercentile,
      targetAnnualSalary: plan.targetAnnualSalary,
      targetMonthlySalary: plan.targetMonthlySalary,
      gapAnnualAmount: plan.gapAnnualAmount,
      gapPercent: plan.gapPercent,
      horizonYears: plan.horizonYears,
      inflationRate: plan.inflationRate,
      marketGapCagr: plan.marketGapCagr,
      totalSuggestedIncrementPercent: plan.totalSuggestedIncrementPercent,
    };
  });

  // Saved Benchmarks Array
  const [savedBenchmarks, setSavedBenchmarks] = useState<SavedBenchmarkRecord[]>([
    {
      id: 'bench-001',
      createdAt: '2026-07-28',
      framing: 'myself',
      occupationTitle: 'Software Engineer / Full-Stack Developer',
      industryName: 'Information & Communications',
      age: 30,
      experienceYears: 5,
      annualComp: 105000,
      percentile: 62,
      targetPercentile: 75,
      targetSalary: 135000,
      suggestedIncrement: 0.082,
    },
  ]);

  // Employer Jobs & Talent Pool State
  const [employerJobs, setEmployerJobs] = useState<EmployerJobListing[]>(INITIAL_EMPLOYER_JOBS);
  const [talentPool, setTalentPool] = useState<TalentProfile[]>(INITIAL_TALENT_POOL);

  // Candidate Profile of Current User
  const [myCandidateProfile, setMyCandidateProfile] = useState<TalentProfile | null>({
    id: 'cand-my-profile',
    optInDiscoverable: false, // Default OFF
    aliasName: 'Senior Software Engineer (Go/TS)',
    occupationId: 'software-engineer',
    industryId: 'infocomm',
    experienceYears: 6,
    currentAge: 31,
    expectedAnnualMin: 130000,
    expectedAnnualMax: 160000,
    currentPercentile: 68,
    preferredContact: 'linkedin',
    contactValue: 'linkedin.com/in/sg-fullstack-builder',
    headline: 'Senior full-stack engineer experienced in TypeScript, Go, distributed microservices, and Postgres.',
    openToOpportunities: true,
    updatedAt: '2026-08-13',
  });

  // Unlocked candidates map & introduction status map
  const [unlockedCandidateMap, setUnlockedCandidateMap] = useState<Record<string, boolean>>({
    'job-101:cand-001': true,
  });

  const [introStatusMap, setIntroStatusMap] = useState<Record<string, 'requested' | 'accepted' | 'declined'>>({
    'job-101:cand-001': 'accepted',
  });

  // Notifications
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'notif-001',
      type: 'intro_request',
      title: 'Helios Financial Technologies requested an introduction',
      message: 'Helios Financial Technologies is hiring for "Senior Full-Stack Engineer" ($9.5k–$13.5k/mo) and would like to connect with your profile.',
      timestamp: '2 hours ago',
      read: false,
      meta: {
        companyName: 'Helios Financial Technologies',
        roleTitle: 'Senior Full-Stack Engineer',
        jobId: 'job-101',
        candidateId: 'cand-my-profile',
      },
    },
    {
      id: 'notif-002',
      type: 'system',
      title: 'SingStat Wage Data Model Updated',
      message: 'Ministry of Manpower Occupational Wage Survey 2025/2026 benchmarks are now live with 2026 CPF OW ceilings.',
      timestamp: '1 day ago',
      read: true,
    },
  ]);

  // Modal Visibility States
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [isMethodologyModalOpen, setIsMethodologyModalOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isTalentProfileModalOpen, setIsTalentProfileModalOpen] = useState(false);
  const [isNotificationDrawerOpen, setIsNotificationDrawerOpen] = useState(false);
  const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);

  // Unread notification count
  const unreadCount = useMemo(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  // Handler: Compute Benchmark on Form Submit
  const handleCalculateBenchmark = (e: React.FormEvent) => {
    e.preventDefault();
    const ageBand = getAgeBand(benchmarkInput.age);
    const band = defaultWageProvider.getPercentiles(
      benchmarkInput.occupationId,
      benchmarkInput.industryId,
      ageBand
    );
    const userPercentile = calculatePercentile(benchmarkInput.totalAnnualComp, band);
    const targetPercentile = Math.min(90, Math.max(userPercentile + 15, 60));
    const targetSalary = calculateSalaryAtPercentile(targetPercentile, band);
    const plan = calculateIncrementPlan(benchmarkInput.totalAnnualComp, targetSalary, 3);

    const res: BenchmarkResult = {
      input: { ...benchmarkInput },
      ageBand,
      band,
      userPercentile,
      monthlyGross: Math.round(benchmarkInput.totalAnnualComp / 12),
      annualGross: benchmarkInput.totalAnnualComp,
      targetPercentile,
      targetAnnualSalary: plan.targetAnnualSalary,
      targetMonthlySalary: plan.targetMonthlySalary,
      gapAnnualAmount: plan.gapAnnualAmount,
      gapPercent: plan.gapPercent,
      horizonYears: plan.horizonYears,
      inflationRate: plan.inflationRate,
      marketGapCagr: plan.marketGapCagr,
      totalSuggestedIncrementPercent: plan.totalSuggestedIncrementPercent,
    };

    setBenchmarkResult(res);

    // Scroll smoothly to results
    const resultsEl = document.getElementById('benchmark-results-section');
    if (resultsEl) {
      resultsEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Handler: Update Target Percentile & Horizon
  const handleUpdateTarget = (newTargetPercentile: number, newHorizonYears: number = 3) => {
    if (!benchmarkResult) return;
    const targetSalary = calculateSalaryAtPercentile(newTargetPercentile, benchmarkResult.band);
    const plan = calculateIncrementPlan(benchmarkResult.annualGross, targetSalary, newHorizonYears);

    setBenchmarkResult({
      ...benchmarkResult,
      targetPercentile: newTargetPercentile,
      targetAnnualSalary: plan.targetAnnualSalary,
      targetMonthlySalary: plan.targetMonthlySalary,
      gapAnnualAmount: plan.gapAnnualAmount,
      gapPercent: plan.gapPercent,
      horizonYears: newHorizonYears,
      marketGapCagr: plan.marketGapCagr,
      totalSuggestedIncrementPercent: plan.totalSuggestedIncrementPercent,
    });
  };

  // Handler: Save Benchmark
  const handleSaveBenchmark = () => {
    if (!benchmarkResult) return;
    if (userAccount.plan === 'free') {
      setIsPricingModalOpen(true);
      return;
    }

    const newRecord: SavedBenchmarkRecord = {
      id: `bench-${Date.now()}`,
      createdAt: new Date().toISOString().split('T')[0],
      framing: benchmarkResult.input.framing,
      occupationTitle: benchmarkResult.band.occupationTitle,
      industryName: benchmarkResult.band.industryName,
      age: benchmarkResult.input.age,
      experienceYears: benchmarkResult.input.experienceYears,
      annualComp: benchmarkResult.annualGross,
      percentile: benchmarkResult.userPercentile,
      targetPercentile: benchmarkResult.targetPercentile,
      targetSalary: benchmarkResult.targetAnnualSalary,
      suggestedIncrement: benchmarkResult.totalSuggestedIncrementPercent,
    };

    setSavedBenchmarks([newRecord, ...savedBenchmarks]);
    setIsHistoryDrawerOpen(true);
  };

  // Handler: PDF Export
  const handleExportPdf = () => {
    if (userAccount.plan === 'free') {
      setIsPricingModalOpen(true);
      return;
    }
    setIsPdfModalOpen(true);
  };

  // Handler: Student Verified
  const handleStudentVerified = (email: string, institution: string) => {
    setUserAccount({
      ...userAccount,
      plan: 'student',
      email,
      isStudentVerified: true,
      studentInstitution: institution,
      studentExpiryDate: '2027-08-31',
    });
  };

  // Handler: Unlock Candidate (Employer side)
  const handleUnlockCandidate = (jobId: string, candidateId: string) => {
    if (userAccount.recruiterCredits <= 0) {
      setIsPricingModalOpen(true);
      return;
    }

    const key = `${jobId}:${candidateId}`;
    setUnlockedCandidateMap(prev => ({ ...prev, [key]: true }));
    setIntroStatusMap(prev => ({ ...prev, [key]: 'requested' }));
    setUserAccount(prev => ({ ...prev, recruiterCredits: Math.max(0, prev.recruiterCredits - 1) }));

    // Send notification to candidate simulator
    setNotifications(prev => [
      {
        id: `notif-${Date.now()}`,
        type: 'intro_request',
        title: 'New Introduction Request from Employer',
        message: `An employer unlocked your profile for an active role and requested an introduction.`,
        timestamp: 'Just now',
        read: false,
        meta: { jobId, candidateId },
      },
      ...prev,
    ]);
  };

  // Candidate Accept Intro Handler
  const handleAcceptIntro = (notificationId: string, candidateId?: string, jobId?: string) => {
    if (jobId && candidateId) {
      const key = `${jobId}:${candidateId}`;
      setIntroStatusMap(prev => ({ ...prev, [key]: 'accepted' }));
    }
    setNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  // Candidate Decline Intro Handler
  const handleDeclineIntro = (notificationId: string, candidateId?: string, jobId?: string) => {
    if (jobId && candidateId) {
      const key = `${jobId}:${candidateId}`;
      setIntroStatusMap(prev => ({ ...prev, [key]: 'declined' }));
    }
    setNotifications(prev =>
      prev.map(n => (n.id === notificationId ? { ...n, read: true } : n))
    );
  };

  const handleScrollToForm = () => {
    const el = document.getElementById('benchmark-form-section');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F0F0F0] flex flex-col selection:bg-emerald-500 selection:text-black font-sans">
      
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        userAccount={userAccount}
        onOpenPricing={() => setIsPricingModalOpen(true)}
        onOpenStudentModal={() => setIsStudentModalOpen(true)}
        onOpenMethodology={() => setIsMethodologyModalOpen(true)}
        onOpenHistory={() => setIsHistoryDrawerOpen(true)}
        onOpenNotifications={() => setIsNotificationDrawerOpen(true)}
        unreadNotificationCount={unreadCount}
      />

      {/* Main Tab 1: "Benchmark my salary" (Default Individual & Recruiter One-Off Flow) */}
      {activeTab === 'benchmark' && (
        <main className="flex-1">
          
          {/* Landing / Hero Section */}
          <HeroSection
            framing={benchmarkInput.framing}
            onFramingChange={f => setBenchmarkInput({ ...benchmarkInput, framing: f })}
            onScrollToForm={handleScrollToForm}
          />

          {/* Input Form Section */}
          <BenchmarkForm
            input={benchmarkInput}
            onChange={setBenchmarkInput}
            onSubmit={handleCalculateBenchmark}
          />

          {/* Results Dashboard (Shown immediately on submit / pre-rendered for live feedback) */}
          {benchmarkResult && (
            <div id="benchmark-results-section" className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8 pb-12">
              
              {/* 1. Percentile Gauge & Peer Distribution Band */}
              <PercentileVisualizer
                result={benchmarkResult}
                onSaveBenchmark={handleSaveBenchmark}
                onExportPdf={handleExportPdf}
                isSaved={savedBenchmarks.some(
                  b =>
                    b.occupationTitle === benchmarkResult.band.occupationTitle &&
                    b.annualComp === benchmarkResult.annualGross
                )}
              />

              {/* 2. Realistic Target Percentile & Separated Inflation/Market Gap Calculator */}
              <IncrementPlannerCard
                result={benchmarkResult}
                onUpdateTarget={handleUpdateTarget}
              />

              {/* 3. IRAS Tax Bracket Teaser Card with one-click navigation to the Tax Tab */}
              <div className="p-6 rounded-2xl bg-[#121214] border border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                    <span>YA 2026 IRAS Tax Schedule</span>
                  </div>
                  <h3 className="text-base font-extrabold text-white">
                    Need IRAS Tax Bracket & CPF Relief Planning?
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed max-w-xl">
                    Calculate your effective vs marginal tax bracket, simulate CPF top-ups, SRS contributions, and qualifying dependant reliefs.
                  </p>
                </div>
                <button
                  id="btn-goto-tax-tab"
                  onClick={() => {
                    setActiveTab('tax');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="px-4 py-2.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-extrabold border border-zinc-700 whitespace-nowrap transition-all uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <span>Open Tax & Brackets Tab</span>
                  <span className="text-emerald-400 font-bold">→</span>
                </button>
              </div>

              {/* Candidate Talent Profile Discoverability Banner (Opt-in) */}
              <div className="p-6 rounded-2xl bg-[#121214] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-zinc-800 shadow-lg">
                <div>
                  <span className="text-[10px] font-extrabold text-emerald-400 uppercase tracking-widest block mb-1">
                    Two-Sided Talent Marketplace
                  </span>
                  <h3 className="text-lg font-extrabold text-white tracking-tight">
                    Want to be anonymously discovered by hiring employers?
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1 max-w-lg leading-relaxed">
                    Opt into our double-blind talent pool. Employers see only your percentile and expected compensation. Your identity is only revealed when you approve an introduction.
                  </p>
                </div>

                <button
                  id="btn-open-talent-settings"
                  onClick={() => setIsTalentProfileModalOpen(true)}
                  className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-extrabold shadow-sm whitespace-nowrap transition-all uppercase tracking-wider"
                >
                  Talent Profile Settings
                </button>
              </div>

            </div>
          )}

          {/* User Feedback & Discussions (Disqus) right below landing page */}
          <DisqusComments identifier="paysight-sg-main-feedback" />

        </main>
      )}

      {/* Main Tab 2: "IRAS Tax & Reliefs" (Dedicated Tax Bracket & CPF Deductions Planner) */}
      {activeTab === 'tax' && (
        <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
          <div className="text-center sm:text-left space-y-2 mb-2">
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400 bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-800">
              Singapore Tax Engine
            </span>
            <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              IRAS Resident Income Tax & Reliefs Planner
            </h1>
            <p className="text-xs sm:text-sm text-zinc-400 max-w-2xl leading-relaxed">
              Explore Singapore's progressive income tax brackets, simulate employee CPF mandatory deductions, SRS contributions, and statutory personal relief ceilings (Year of Assessment 2026).
            </p>
          </div>

          <TaxReliefCalculator
            grossAnnualIncome={benchmarkResult ? benchmarkResult.annualGross : benchmarkInput.totalAnnualComp}
            userAge={benchmarkInput.age}
            onOpenUpgradeModal={() => setIsPricingModalOpen(true)}
            onExportPdf={() => {
              if (!benchmarkResult) {
                const ageBand = getAgeBand(benchmarkInput.age);
                const band = defaultWageProvider.getPercentiles(
                  benchmarkInput.occupationId,
                  benchmarkInput.industryId,
                  ageBand
                );
                const userPercentile = calculatePercentile(benchmarkInput.totalAnnualComp, band);
                const targetPercentile = Math.min(90, Math.max(userPercentile + 15, 60));
                const targetSalary = calculateSalaryAtPercentile(targetPercentile, band);
                const plan = calculateIncrementPlan(benchmarkInput.totalAnnualComp, targetSalary, 3);
                setBenchmarkResult({
                  input: { ...benchmarkInput },
                  ageBand,
                  band,
                  userPercentile,
                  monthlyGross: Math.round(benchmarkInput.totalAnnualComp / 12),
                  annualGross: benchmarkInput.totalAnnualComp,
                  targetPercentile,
                  targetAnnualSalary: plan.targetAnnualSalary,
                  targetMonthlySalary: plan.targetMonthlySalary,
                  gapAnnualAmount: plan.gapAnnualAmount,
                  gapPercent: plan.gapPercent,
                  horizonYears: plan.horizonYears,
                  inflationRate: plan.inflationRate,
                  marketGapCagr: plan.marketGapCagr,
                  totalSuggestedIncrementPercent: plan.totalSuggestedIncrementPercent,
                });
              }
              setIsPdfModalOpen(true);
            }}
            onIncomeChange={newIncome => {
              setBenchmarkInput(prev => ({
                ...prev,
                totalAnnualComp: newIncome,
                baseSalaryMonthly: Math.round(newIncome / 12),
              }));
            }}
          />
        </main>
      )}

      {/* Main Tab 3: "For Employers" (Employer Job Postings, Offer Calibration & Blinded Shortlists) */}
      {activeTab === 'employer' && (
        <main className="flex-1">
          <EmployerPortal
            userAccount={userAccount}
            jobs={employerJobs}
            talentPool={talentPool}
            onAddJob={newJob => setEmployerJobs([newJob, ...employerJobs])}
            onUnlockCandidate={handleUnlockCandidate}
            onOpenPricing={() => setIsPricingModalOpen(true)}
            unlockedCandidateMap={unlockedCandidateMap}
            introStatusMap={introStatusMap}
          />
        </main>
      )}

      {/* Global Modals & Drawers */}
      <PricingModal
        isOpen={isPricingModalOpen}
        onClose={() => setIsPricingModalOpen(false)}
        userAccount={userAccount}
        onSelectPlan={plan => setUserAccount({ ...userAccount, plan })}
        onOpenStudentVerification={() => {
          setIsPricingModalOpen(false);
          setIsStudentModalOpen(true);
        }}
      />

      <StudentVerificationModal
        isOpen={isStudentModalOpen}
        onClose={() => setIsStudentModalOpen(false)}
        onSuccess={handleStudentVerified}
      />

      <MethodologyModal
        isOpen={isMethodologyModalOpen}
        onClose={() => setIsMethodologyModalOpen(false)}
      />

      {benchmarkResult && (
        <PdfReportModal
          isOpen={isPdfModalOpen}
          onClose={() => setIsPdfModalOpen(false)}
          result={benchmarkResult}
        />
      )}

      <TalentProfileModal
        isOpen={isTalentProfileModalOpen}
        onClose={() => setIsTalentProfileModalOpen(false)}
        profile={myCandidateProfile}
        onSaveProfile={prof => {
          setMyCandidateProfile(prof);
          // If discoverable, update talent pool
          if (prof.optInDiscoverable) {
            setTalentPool(prev => [
              prof,
              ...prev.filter(p => p.id !== prof.id),
            ]);
          } else {
            setTalentPool(prev => prev.filter(p => p.id !== prof.id));
          }
        }}
        onDeleteProfile={() => {
          setMyCandidateProfile(null);
          setTalentPool(prev => prev.filter(p => p.id !== 'cand-my-profile'));
          setIsTalentProfileModalOpen(false);
        }}
        userAccount={userAccount}
        onOpenPricing={() => {
          setIsTalentProfileModalOpen(false);
          setIsPricingModalOpen(true);
        }}
      />

      <NotificationDrawer
        isOpen={isNotificationDrawerOpen}
        onClose={() => setIsNotificationDrawerOpen(false)}
        notifications={notifications}
        onAcceptIntro={handleAcceptIntro}
        onDeclineIntro={handleDeclineIntro}
        onMarkAllRead={() =>
          setNotifications(prev => prev.map(n => ({ ...n, read: true })))
        }
      />

      <HistoryDrawer
        isOpen={isHistoryDrawerOpen}
        onClose={() => setIsHistoryDrawerOpen(false)}
        savedBenchmarks={savedBenchmarks}
        onDeleteRecord={id =>
          setSavedBenchmarks(prev => prev.filter(b => b.id !== id))
        }
        userAccount={userAccount}
        onOpenPricing={() => {
          setIsHistoryDrawerOpen(false);
          setIsPricingModalOpen(true);
        }}
      />

      {/* Mandatory Prominent Legal & Guardrail Footer */}
      <Footer
        onOpenMethodology={() => setIsMethodologyModalOpen(true)}
        onOpenPricing={() => setIsPricingModalOpen(true)}
        onOpenStudentModal={() => setIsStudentModalOpen(true)}
      />

    </div>
  );
}
