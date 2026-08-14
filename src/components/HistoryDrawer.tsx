import React from 'react';
import {
  X,
  History,
  TrendingUp,
  Trash2,
  Lock,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { SavedBenchmarkRecord, UserAccount } from '../types';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedBenchmarks: SavedBenchmarkRecord[];
  onDeleteRecord: (id: string) => void;
  userAccount: UserAccount;
  onOpenPricing: () => void;
}

export const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  savedBenchmarks,
  onDeleteRecord,
  userAccount,
  onOpenPricing,
}) => {
  if (!isOpen) return null;

  const isPlusOrStudent =
    userAccount.plan === 'plus' ||
    userAccount.plan === 'student' ||
    userAccount.plan.startsWith('recruiter') ||
    userAccount.plan === 'enterprise';

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="bg-[#121214] w-full max-w-md h-full shadow-2xl flex flex-col border-l border-zinc-800 animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-800 flex items-center justify-between bg-[#0A0A0B]">
          <div className="flex items-center gap-2">
            <History className="w-5 h-5 text-emerald-400 stroke-[2.5]" />
            <h3 className="font-black text-white text-base uppercase tracking-tight">
              Saved Benchmarks ({savedBenchmarks.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3 bg-[#121214]">
          {!isPlusOrStudent ? (
            <div className="p-6 text-center space-y-3 bg-[#1A1A1E] rounded-2xl border border-zinc-800 my-4">
              <Lock className="w-8 h-8 text-zinc-500 mx-auto" />
              <h4 className="font-black text-white uppercase tracking-tight text-sm">
                Save & Track Benchmarks Over Time
              </h4>
              <p className="text-xs text-zinc-400 font-medium">
                Unlock multi-year salary tracking, progression curves, and peer comparisons with Plus or free student verification.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenPricing();
                }}
                className="px-5 py-2.5 bg-emerald-400 hover:bg-emerald-300 text-black rounded-xl text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
              >
                Upgrade to Plus
              </button>
            </div>
          ) : savedBenchmarks.length === 0 ? (
            <div className="py-16 text-center text-zinc-500 text-xs">
              <History className="w-8 h-8 mx-auto mb-2 text-zinc-600" />
              <p className="font-bold uppercase tracking-wider">No saved benchmarks yet.</p>
              <p className="text-[11px] text-zinc-500 mt-1">
                Click &ldquo;Save Benchmark&rdquo; on any result to track your progression.
              </p>
            </div>
          ) : (
            savedBenchmarks.map(item => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[#1A1A1E] border border-zinc-800 hover:border-zinc-700 transition-all space-y-2 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      {item.createdAt} • {item.framing === 'candidate' ? 'Candidate' : 'Self'}
                    </span>
                    <h5 className="font-black text-white text-xs uppercase tracking-tight">
                      {item.occupationTitle}
                    </h5>
                    <p className="text-[11px] text-zinc-400">
                      {item.industryName} • Age {item.age}
                    </p>
                  </div>

                  <button
                    onClick={() => onDeleteRecord(item.id)}
                    className="p-1 text-zinc-500 hover:text-rose-400 transition-colors"
                    title="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-zinc-500 block uppercase font-bold">Annual Pay:</span>
                    <span className="font-mono font-black text-white">
                      S${item.annualComp.toLocaleString()}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-zinc-500 block uppercase font-bold">Rank:</span>
                    <span className="font-mono font-black text-emerald-400">
                      P{item.percentile}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
