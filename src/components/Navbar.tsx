import React from 'react';
import {
  TrendingUp,
  Building2,
  GraduationCap,
  Sparkles,
  Bell,
  History,
  FileText,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { UserAccount } from '../types';

interface NavbarProps {
  activeTab: 'benchmark' | 'tax' | 'employer';
  onTabChange: (tab: 'benchmark' | 'tax' | 'employer') => void;
  userAccount: UserAccount;
  onOpenPricing: () => void;
  onOpenStudentModal: () => void;
  onOpenMethodology: () => void;
  onOpenHistory: () => void;
  onOpenNotifications: () => void;
  unreadNotificationCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onTabChange,
  userAccount,
  onOpenPricing,
  onOpenStudentModal,
  onOpenMethodology,
  onOpenHistory,
  onOpenNotifications,
  unreadNotificationCount,
}) => {
  const getPlanBadge = () => {
    if (userAccount.plan === 'student') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider rounded-md bg-indigo-950/80 text-indigo-300 border border-indigo-700/60">
          <GraduationCap className="w-3.5 h-3.5" />
          Student Plus
        </span>
      );
    }
    if (userAccount.plan === 'plus') {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider rounded-md bg-emerald-950/80 text-emerald-300 border border-emerald-700/60">
          <Sparkles className="w-3.5 h-3.5" />
          Plus Member
        </span>
      );
    }
    if (userAccount.plan.startsWith('recruiter')) {
      return (
        <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-extrabold uppercase tracking-wider rounded-md bg-purple-950/80 text-purple-300 border border-purple-700/60">
          <Building2 className="w-3.5 h-3.5" />
          Recruiter Tier
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800">
        Free Core
      </span>
    );
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0A0A0B]/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Product Name */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => onTabChange('benchmark')}
              className="flex items-center gap-2.5 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-lg bg-emerald-500 flex items-center justify-center text-black shadow-md shadow-emerald-500/20 group-hover:bg-emerald-400 transition-colors">
                <TrendingUp className="w-5 h-5 stroke-[2.5]" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-black text-xl text-white tracking-tight">PaySight</span>
                  <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-zinc-800 text-emerald-400 border border-zinc-700 tracking-wider">SG</span>
                </div>
                <p className="text-[10px] text-zinc-400 font-semibold tracking-wider uppercase hidden sm:block">
                  Singapore Wage Intelligence
                </p>
              </div>
            </button>

            {/* Top-Level Tabs (Benchmark, IRAS Tax, Employers) */}
            <nav className="hidden md:flex items-center p-1 bg-zinc-900 rounded-xl border border-zinc-800">
              <button
                id="nav-tab-benchmark"
                onClick={() => onTabChange('benchmark')}
                className={`px-4 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all ${
                  activeTab === 'benchmark'
                    ? 'bg-zinc-800 text-white shadow-xs border border-zinc-700'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Benchmark my salary
              </button>
              <button
                id="nav-tab-tax"
                onClick={() => onTabChange('tax')}
                className={`px-4 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all ${
                  activeTab === 'tax'
                    ? 'bg-zinc-800 text-white shadow-xs border border-zinc-700'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                IRAS Tax & Reliefs
              </button>
              <button
                id="nav-tab-employer"
                onClick={() => onTabChange('employer')}
                className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all ${
                  activeTab === 'employer'
                    ? 'bg-zinc-800 text-white shadow-xs border border-zinc-700'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                For Employers
                <span className="text-[9px] font-black px-1.5 py-0.2 rounded bg-emerald-950 text-emerald-300 border border-emerald-800 ml-0.5">
                  Talent Hub
                </span>
              </button>
            </nav>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Student Free Tier trigger if still free */}
            {userAccount.plan === 'free' && (
              <button
                id="btn-student-verify-nav"
                onClick={onOpenStudentModal}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-indigo-300 bg-indigo-950/60 hover:bg-indigo-900/80 rounded-lg border border-indigo-800/80 transition-colors uppercase tracking-wider"
                title="Verified Singapore students get full Plus features free"
              >
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                <span>Student? Free Plus</span>
              </button>
            )}

            {/* Methodology & Data source info */}
            <button
              onClick={onOpenMethodology}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors uppercase tracking-wider"
              title="Official MOM & SingStat Data Methodology"
            >
              <FileText className="w-3.5 h-3.5 text-zinc-500" />
              <span className="hidden sm:inline">Data & Methods</span>
            </button>

            {/* History drawer trigger for Plus/Students */}
            <button
              onClick={onOpenHistory}
              className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors uppercase tracking-wider"
              title="View saved benchmark history and comparisons"
            >
              <History className="w-3.5 h-3.5 text-zinc-500" />
              <span className="hidden sm:inline">History</span>
            </button>

            {/* Notifications drawer */}
            <button
              onClick={onOpenNotifications}
              className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-lg transition-colors"
              aria-label="View notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationCount > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-400 rounded-full ring-2 ring-[#0A0A0B]" />
              )}
            </button>

            {/* Plan Badge & Pricing button */}
            <div className="flex items-center gap-2 pl-1 border-l border-zinc-800">
              <button
                onClick={onOpenPricing}
                className="hover:opacity-90 transition-opacity focus:outline-none"
              >
                {getPlanBadge()}
              </button>

              {userAccount.plan === 'free' && (
                <button
                  id="btn-upgrade-nav"
                  onClick={onOpenPricing}
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold text-black bg-emerald-400 hover:bg-emerald-300 rounded-lg shadow-sm transition-colors uppercase tracking-wider"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Upgrade
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Tab switcher */}
        <div className="grid grid-cols-3 md:hidden py-2 border-t border-zinc-800 gap-1.5">
          <button
            onClick={() => onTabChange('benchmark')}
            className={`py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-center rounded-lg ${
              activeTab === 'benchmark'
                ? 'bg-zinc-800 text-white border border-zinc-700'
                : 'bg-zinc-900 text-zinc-400'
            }`}
          >
            Benchmark
          </button>
          <button
            onClick={() => onTabChange('tax')}
            className={`py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-center rounded-lg ${
              activeTab === 'tax'
                ? 'bg-zinc-800 text-white border border-zinc-700'
                : 'bg-zinc-900 text-zinc-400'
            }`}
          >
            Tax Planner
          </button>
          <button
            onClick={() => onTabChange('employer')}
            className={`py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-center rounded-lg flex items-center justify-center gap-1 ${
              activeTab === 'employer'
                ? 'bg-emerald-600 text-white'
                : 'bg-zinc-900 text-zinc-400'
            }`}
          >
            <Building2 className="w-3 h-3" />
            Employers
          </button>
        </div>

      </div>
    </header>
  );
};
