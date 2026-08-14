import React, { useState, useMemo } from 'react';
import {
  Building2,
  PlusCircle,
  Users,
  Search,
  CheckCircle2,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  Sparkles,
  TrendingUp,
  Briefcase,
  Clock,
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Send,
  AlertCircle,
} from 'lucide-react';
import {
  EmployerJobListing,
  TalentProfile,
  CandidateBlindedCard,
  UserAccount,
} from '../types';
import { MOM_INDUSTRIES, SSOC_OCCUPATIONS } from '../data/wageTaxConstants';
import { defaultWageProvider } from '../data/WageDataProvider';
import { calculatePercentile, matchCandidateToJob } from '../lib/calculations';

interface EmployerPortalProps {
  userAccount: UserAccount;
  jobs: EmployerJobListing[];
  talentPool: TalentProfile[];
  onAddJob: (job: EmployerJobListing) => void;
  onUnlockCandidate: (jobId: string, candidateId: string) => void;
  onOpenPricing: () => void;
  unlockedCandidateMap: Record<string, boolean>; // `${jobId}:${candidateId}` -> boolean
  introStatusMap: Record<string, 'requested' | 'accepted' | 'declined'>;
}

export const EmployerPortal: React.FC<EmployerPortalProps> = ({
  userAccount,
  jobs,
  talentPool,
  onAddJob,
  onUnlockCandidate,
  onOpenPricing,
  unlockedCandidateMap,
  introStatusMap,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'listings' | 'post_job' | 'candidates'>('listings');
  const [selectedJobId, setSelectedJobId] = useState<string>(jobs[0]?.id || '');
  const [showSuccessToast, setShowSuccessToast] = useState<string | null>(null);

  // New Job Form state (Exact same taxonomy as individual tool)
  const [newJob, setNewJob] = useState<{
    title: string;
    companyName: string;
    companyIndustry: string;
    industryId: string;
    occupationId: string;
    experienceMin: number;
    experienceMax: number;
    salaryMinMonthly: number;
    salaryMaxMonthly: number;
    isSalaryTransparent: boolean;
    employmentType: 'Full-time' | 'Contract' | 'Hybrid' | 'Remote';
    location: string;
    description: string;
  }>({
    title: 'Senior Software Engineer (Backend / Cloud)',
    companyName: 'Apex Financial Technologies',
    companyIndustry: 'Financial & Insurance Services',
    industryId: 'infocomm',
    occupationId: 'software-engineer',
    experienceMin: 5,
    experienceMax: 8,
    salaryMinMonthly: 8500,
    salaryMaxMonthly: 12000,
    isSalaryTransparent: true,
    employmentType: 'Full-time',
    location: 'Marina Bay Financial Centre / Hybrid',
    description: 'We are seeking an experienced software engineer to scale our transaction processing engine.',
  });

  // Calculate live offer percentile preview for the new job
  const offerPercentilePreview = useMemo(() => {
    const band = defaultWageProvider.getPercentiles(
      newJob.occupationId,
      newJob.industryId,
      '30–34'
    );
    const avgMonthly = (newJob.salaryMinMonthly + newJob.salaryMaxMonthly) / 2;
    const avgAnnual = avgMonthly * 12;
    const pct = calculatePercentile(avgAnnual, band);
    return { pct, band, avgMonthly };
  }, [newJob.occupationId, newJob.industryId, newJob.salaryMinMonthly, newJob.salaryMaxMonthly]);

  // Selected job for candidate shortlist view
  const currentSelectedJob = useMemo(() => {
    return jobs.find(j => j.id === selectedJobId) || jobs[0];
  }, [jobs, selectedJobId]);

  // Match and rank candidates for selected job
  const candidateMatches: CandidateBlindedCard[] = useMemo(() => {
    if (!currentSelectedJob) return [];
    
    // Only opted-in candidates in talent pool
    const activeCandidates = talentPool.filter(c => c.optInDiscoverable);

    return activeCandidates
      .map(cand => {
        const match = matchCandidateToJob(cand, currentSelectedJob);
        const unlockKey = `${currentSelectedJob.id}:${cand.id}`;
        const isUnlocked = !!unlockedCandidateMap[unlockKey];
        const introStatus = (introStatusMap[unlockKey] || 'none') as CandidateBlindedCard['introStatus'];

        return {
          ...match,
          isUnlocked,
          introStatus,
          revealedContact:
            isUnlocked && introStatus === 'accepted'
              ? {
                  name: cand.aliasName,
                  contactChannel: cand.preferredContact,
                  contactValue: cand.contactValue,
                }
              : undefined,
        };
      })
      .sort((a, b) => b.matchScore - a.matchScore);
  }, [currentSelectedJob, talentPool, unlockedCandidateMap, introStatusMap]);

  const handleCreateJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const created: EmployerJobListing = {
      id: `job-${Date.now()}`,
      title: newJob.title,
      companyName: newJob.companyName,
      companyIndustry: newJob.companyIndustry,
      industryId: newJob.industryId,
      occupationId: newJob.occupationId,
      experienceMin: newJob.experienceMin,
      experienceMax: newJob.experienceMax,
      salaryMinMonthly: newJob.salaryMinMonthly,
      salaryMaxMonthly: newJob.salaryMaxMonthly,
      isSalaryTransparent: newJob.isSalaryTransparent,
      employmentType: newJob.employmentType,
      location: newJob.location,
      description: newJob.description,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
    };
    onAddJob(created);
    setSelectedJobId(created.id);
    setActiveSubTab('listings');
    setShowSuccessToast(`Role "${created.title}" published! Automatic candidate matching active.`);
    setTimeout(() => setShowSuccessToast(null), 4000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Toast */}
      {showSuccessToast && (
        <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-700 text-emerald-200 text-sm font-bold flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            <span>{showSuccessToast}</span>
          </div>
        </div>
      )}

      {/* Employer Landing Pitch Banner */}
      <div className="bg-[#121214] text-white rounded-3xl p-6 sm:p-10 relative overflow-hidden border border-zinc-800 shadow-2xl">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 opacity-5 pointer-events-none">
          <Building2 className="w-96 h-96" />
        </div>

        <div className="max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-[10px] font-black uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>PaySight SG • Two-Sided Talent Marketplace</span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-3 uppercase">
            Post transparent roles.
            <br />
            <span className="text-emerald-400">Match with pre-benchmarked talent.</span>
          </h1>

          <p className="text-zinc-300 text-sm sm:text-base leading-relaxed mb-6 font-medium">
            No endless resume spam. Source pre-qualified Singapore professionals who have explicitly opted into new opportunities, evaluated against official Ministry of Manpower salary percentiles.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <button
              id="btn-employer-post-role"
              onClick={() => setActiveSubTab('post_job')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs sm:text-sm font-black uppercase tracking-wider shadow-md shadow-emerald-500/20 transition-all"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              <span>Post a Benchmarked Role</span>
            </button>

            <button
              onClick={onOpenPricing}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs sm:text-sm font-bold uppercase tracking-wider border border-zinc-700 transition-colors"
            >
              <CreditCard className="w-4 h-4 text-emerald-400" />
              <span>
                Plan: <strong className="text-white">{userAccount.plan.toUpperCase()}</strong> (
                {userAccount.recruiterCredits} Credits)
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pillars for Employers */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-zinc-800 text-xs">
          <div className="flex items-start gap-2.5 text-zinc-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong className="text-white">Double Opt-In:</strong> Blinded candidate cards until candidate actively accepts introduction.</span>
          </div>
          <div className="flex items-start gap-2.5 text-zinc-300">
            <TrendingUp className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong className="text-white">MOM Calibration:</strong> See exactly where your offer sits on Singapore wage curves before publishing.</span>
          </div>
          <div className="flex items-start gap-2.5 text-zinc-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span><strong className="text-white">Transparent Matching:</strong> Weighted 4-factor scoring (Occupation 40%, Experience 25%, Salary 25%, Industry 10%).</span>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center justify-between border-b border-zinc-800">
        <div className="flex gap-2">
          <button
            id="tab-employer-listings"
            onClick={() => setActiveSubTab('listings')}
            className={`pb-3 px-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
              activeSubTab === 'listings'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>Active Roles & Shortlists ({jobs.length})</span>
          </button>

          <button
            id="tab-employer-post"
            onClick={() => setActiveSubTab('post_job')}
            className={`pb-3 px-3 text-xs sm:text-sm font-black uppercase tracking-wider border-b-2 transition-all flex items-center gap-2 ${
              activeSubTab === 'post_job'
                ? 'border-emerald-400 text-emerald-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <PlusCircle className="w-4 h-4" />
            <span>Create New Role Listing</span>
          </button>
        </div>

        <div className="text-xs font-bold text-zinc-400 hidden sm:block uppercase tracking-wider">
          Pool: <strong className="text-white font-mono">{talentPool.length} verified SG profiles</strong>
        </div>
      </div>

      {/* View 1: Active Listings & Shortlists */}
      {activeSubTab === 'listings' && (
        <div className="space-y-6">
          
          {/* Job Selector Chips */}
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <span className="text-xs font-black text-zinc-400 uppercase tracking-widest shrink-0">
              Select Role:
            </span>
            {jobs.map(j => {
              const isSelected = j.id === currentSelectedJob?.id;
              return (
                <button
                  key={j.id}
                  onClick={() => setSelectedJobId(j.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all shrink-0 border flex items-center gap-2 ${
                    isSelected
                      ? 'bg-emerald-400 text-black border-emerald-400 shadow-md shadow-emerald-500/20'
                      : 'bg-[#121214] hover:bg-zinc-900 text-zinc-300 border-zinc-800'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>{j.title}</span>
                  <span className="text-[10px] font-mono opacity-80">
                    (S${(j.salaryMinMonthly / 1000).toFixed(0)}k–S${(j.salaryMaxMonthly / 1000).toFixed(0)}k/mo)
                  </span>
                </button>
              );
            })}
          </div>

          {/* Current Job Overview Card with Live Percentile Standing */}
          {currentSelectedJob && (
            <div className="p-5 rounded-2xl bg-[#121214] border border-zinc-800 shadow-lg">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
                      {currentSelectedJob.employmentType}
                    </span>
                    <span className="text-xs text-zinc-400 font-medium">
                      {currentSelectedJob.location}
                    </span>
                    {currentSelectedJob.isSalaryTransparent ? (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-blue-950 text-blue-300 border border-blue-800 flex items-center gap-1">
                        <Eye className="w-3 h-3" /> Public Range
                      </span>
                    ) : (
                      <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800 flex items-center gap-1">
                        <EyeOff className="w-3 h-3" /> Private Internal Range
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-black text-white mt-1 uppercase tracking-tight">
                    {currentSelectedJob.title}
                  </h3>
                  <p className="text-xs text-zinc-400 mt-0.5">
                    {currentSelectedJob.companyName} • {currentSelectedJob.companyIndustry} • Target Experience: {currentSelectedJob.experienceMin}–{currentSelectedJob.experienceMax} years
                  </p>
                </div>

                {/* Offer Salary & Market Calibration */}
                <div className="bg-[#1A1A1E] p-4 rounded-xl border border-zinc-700 text-xs">
                  <span className="text-zinc-400 block text-[10px] font-black uppercase tracking-widest">Budget Range:</span>
                  <p className="text-sm font-black font-mono text-white mt-0.5">
                    S${currentSelectedJob.salaryMinMonthly.toLocaleString()} – S${currentSelectedJob.salaryMaxMonthly.toLocaleString()} / mo
                  </p>
                  <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1 mt-1">
                    <TrendingUp className="w-3 h-3" />
                    <span>Offers competitive ~P62 mark for Singapore peers</span>
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Blinded Candidate Shortlist Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-base font-black text-white uppercase tracking-tight flex items-center gap-2">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>Blinded Candidate Shortlist ({candidateMatches.length} Matches)</span>
                </h4>
                <p className="text-xs text-zinc-400">
                  Double opt-in protection: Unlock a candidate to request an introduction. Name and contact details reveal only upon candidate acceptance.
                </p>
              </div>

              <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                Credits: <strong className="text-white font-mono">{userAccount.recruiterCredits}</strong>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {candidateMatches.map(cand => {
                return (
                  <div
                    key={cand.id}
                    className="p-5 rounded-2xl bg-[#121214] border border-zinc-800 shadow-md space-y-4 hover:border-zinc-700 transition-all"
                  >
                    
                    {/* Header: Blinded Title & Match Score Badge */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800">
                            Candidate: {cand.id}
                          </span>
                          <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-300 border border-emerald-800">
                            P{cand.percentileRank} Rank
                          </span>
                        </div>
                        <h5 className="font-black text-white text-sm mt-1.5 uppercase">
                          {cand.occupationTitle}
                        </h5>
                        <p className="text-xs text-zinc-400">
                          {cand.experienceYears} Years Exp • {cand.industryName}
                        </p>
                      </div>

                      {/* Match Score Badge */}
                      <div className="text-right shrink-0">
                        <div className="inline-flex flex-col items-end">
                          <span className="text-2xl font-black font-mono text-emerald-400">
                            {cand.matchScore}%
                          </span>
                          <span className="text-[9px] font-black uppercase tracking-widest text-zinc-500">
                            Match Score
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Transparent Match Breakdown Bar */}
                    <div className="space-y-1.5 p-3.5 rounded-xl bg-[#1A1A1E] border border-zinc-700 text-[11px]">
                      <div className="flex justify-between font-bold text-zinc-300">
                        <span>Expected Salary:</span>
                        <span className="font-mono text-white">{cand.expectedMonthlyRange}</span>
                      </div>
                      
                      <div className="pt-2 border-t border-zinc-700">
                        <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400 block mb-1.5">
                          Match Factors (4-Factor Algorithm):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {cand.reasons.map((r, i) => (
                            <span
                              key={i}
                              className="text-[10px] px-2 py-0.5 rounded-md bg-zinc-900 text-zinc-300 border border-zinc-800 font-bold"
                            >
                              • {r}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Unlocked Contact Details OR Unlock Action */}
                    {cand.isUnlocked && cand.introStatus === 'accepted' && cand.revealedContact ? (
                      <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-700 text-xs space-y-1">
                        <div className="flex items-center gap-1.5 font-black text-emerald-300 uppercase tracking-wider">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                          <span>Introduction Accepted by Candidate!</span>
                        </div>
                        <p className="text-zinc-200">
                          <strong>Name / Alias:</strong> {cand.revealedContact.name}
                        </p>
                        <p className="text-zinc-200">
                          <strong>Direct Channel ({cand.revealedContact.contactChannel}):</strong>{' '}
                          <span className="font-mono font-bold text-emerald-400">{cand.revealedContact.contactValue}</span>
                        </p>
                      </div>
                    ) : cand.isUnlocked && cand.introStatus === 'requested' ? (
                      <div className="p-3.5 rounded-xl bg-amber-950/60 border border-amber-700 text-xs flex items-center justify-between">
                        <div className="flex items-center gap-2 text-amber-200 font-bold">
                          <Clock className="w-4 h-4 text-amber-400 animate-spin" />
                          <span>Introduction Request Sent to Candidate</span>
                        </div>
                        <span className="text-[10px] text-amber-400 font-black uppercase tracking-wider">Pending Accept</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                        <span className="text-xs text-zinc-400 font-bold uppercase tracking-wider flex items-center gap-1">
                          <Lock className="w-3.5 h-3.5 text-zinc-500" />
                          <span>Identity Blinded</span>
                        </span>

                        <button
                          type="button"
                          id={`btn-unlock-${cand.id}`}
                          onClick={() => onUnlockCandidate(currentSelectedJob.id, cand.id)}
                          className="px-3.5 py-1.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider shadow-md shadow-emerald-500/20 transition-all flex items-center gap-1.5"
                        >
                          <Send className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>Request Intro (1 Credit)</span>
                        </button>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* View 2: Create New Job Form with Live Percentile Preview */}
      {activeSubTab === 'post_job' && (
        <div className="bg-[#121214] rounded-2xl border border-zinc-800 p-6 sm:p-8 shadow-xl max-w-4xl mx-auto">
          
          <div className="pb-6 mb-6 border-b border-zinc-800">
            <h2 className="text-xl font-black text-white uppercase tracking-tight">
              Post a Benchmarked Job Listing
            </h2>
            <p className="text-xs text-zinc-400 mt-1">
              Reuses the standard Singapore MOM/SSOC taxonomy so your job instantly connects to matched candidate profiles.
            </p>
          </div>

          <form onSubmit={handleCreateJobSubmit} className="space-y-6">
            
            {/* Title & Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Job Role Title
                </label>
                <input
                  type="text"
                  value={newJob.title}
                  onChange={e => setNewJob({ ...newJob, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm font-bold text-white focus:border-emerald-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Company / Agency Name
                </label>
                <input
                  type="text"
                  value={newJob.companyName}
                  onChange={e => setNewJob({ ...newJob, companyName: e.target.value })}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm font-bold text-white focus:border-emerald-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* SSOC Occupation & Industry */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Occupation (SSOC Taxonomy)
                </label>
                <select
                  value={newJob.occupationId}
                  onChange={e => setNewJob({ ...newJob, occupationId: e.target.value })}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-bold text-white focus:border-emerald-400 focus:outline-none"
                >
                  {SSOC_OCCUPATIONS.map(occ => (
                    <option key={occ.id} value={occ.id} className="bg-zinc-900 text-white">
                      {occ.title} ({occ.ssocCode})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Industry (MOM 14 Classification)
                </label>
                <select
                  value={newJob.industryId}
                  onChange={e => setNewJob({ ...newJob, industryId: e.target.value })}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-bold text-white focus:border-emerald-400 focus:outline-none"
                >
                  {MOM_INDUSTRIES.map(ind => (
                    <option key={ind.id} value={ind.id} className="bg-zinc-900 text-white">
                      {ind.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Experience Range */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Min Experience (Years)
                </label>
                <input
                  type="number"
                  min="0"
                  max="30"
                  value={newJob.experienceMin}
                  onChange={e => setNewJob({ ...newJob, experienceMin: parseInt(e.target.value, 10) || 0 })}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm font-bold text-white focus:border-emerald-400 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Max Experience (Years)
                </label>
                <input
                  type="number"
                  min="0"
                  max="40"
                  value={newJob.experienceMax}
                  onChange={e => setNewJob({ ...newJob, experienceMax: parseInt(e.target.value, 10) || 0 })}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-sm font-bold text-white focus:border-emerald-400 focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Monthly Salary Range & Live Market Percentile Calibration */}
            <div className="p-5 rounded-xl bg-[#1A1A1E] border border-zinc-700 space-y-4">
              <div className="flex items-center justify-between">
                <label className="text-xs font-black text-zinc-200 uppercase tracking-widest">
                  Monthly Gross Salary Range (SGD)
                </label>
                
                {/* Transparency Nudge */}
                <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-zinc-300">
                  <input
                    type="checkbox"
                    checked={newJob.isSalaryTransparent}
                    onChange={e => setNewJob({ ...newJob, isSalaryTransparent: e.target.checked })}
                    className="rounded text-emerald-400 focus:ring-emerald-400 bg-zinc-900 border-zinc-700"
                  />
                  <span>Display Transparent Range Publicly</span>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1 font-black uppercase tracking-wider">Min Monthly (SGD)</label>
                  <input
                    type="number"
                    step="500"
                    value={newJob.salaryMinMonthly}
                    onChange={e => setNewJob({ ...newJob, salaryMinMonthly: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm font-bold font-mono text-white focus:border-emerald-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-zinc-400 block mb-1 font-black uppercase tracking-wider">Max Monthly (SGD)</label>
                  <input
                    type="number"
                    step="500"
                    value={newJob.salaryMaxMonthly}
                    onChange={e => setNewJob({ ...newJob, salaryMaxMonthly: parseInt(e.target.value, 10) || 0 })}
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-lg text-sm font-bold font-mono text-white focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Real-time offer percentile preview badge (Mandated by Spec) */}
              <div className="p-3 bg-emerald-950/60 rounded-xl border border-emerald-800 text-xs flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" />
                  <span className="text-zinc-200 font-medium">
                    Your average budget offer of <strong className="font-mono text-white">S${offerPercentilePreview.avgMonthly.toLocaleString()}/mo</strong> sits at the <strong className="font-mono text-emerald-400 font-bold">P{offerPercentilePreview.pct} percentile</strong> for Singapore {offerPercentilePreview.band.occupationTitle} peers.
                  </span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 bg-emerald-400 text-black rounded-md">
                  Competitive
                </span>
              </div>
            </div>

            {/* Location & Employment Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Employment Type
                </label>
                <select
                  value={newJob.employmentType}
                  onChange={e => setNewJob({ ...newJob, employmentType: e.target.value as any })}
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-bold text-white focus:border-emerald-400 focus:outline-none"
                >
                  <option value="Full-time" className="bg-zinc-900 text-white">Full-time Permanent</option>
                  <option value="Hybrid" className="bg-zinc-900 text-white">Hybrid (SG Office + Remote)</option>
                  <option value="Contract" className="bg-zinc-900 text-white">Contract / Project-Based</option>
                  <option value="Remote" className="bg-zinc-900 text-white">Remote (Singapore Base)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                  Office / Hub Location
                </label>
                <input
                  type="text"
                  value={newJob.location}
                  onChange={e => setNewJob({ ...newJob, location: e.target.value })}
                  placeholder="e.g. Marina Bay / One-North"
                  className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-bold text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-2">
                Role Summary & Core Scope
              </label>
              <textarea
                rows={3}
                value={newJob.description}
                onChange={e => setNewJob({ ...newJob, description: e.target.value })}
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>

            {/* Submit */}
            <button
              id="btn-submit-create-job"
              type="submit"
              className="w-full py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs sm:text-sm font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2"
            >
              <span>Publish Benchmarked Role & Activate Shortlisting</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

          </form>
        </div>
      )}

    </div>
  );
};
