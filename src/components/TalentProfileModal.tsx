import React, { useState } from 'react';
import {
  X,
  ShieldCheck,
  Eye,
  EyeOff,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Sparkles,
} from 'lucide-react';
import { TalentProfile, UserAccount } from '../types';

interface TalentProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: TalentProfile | null;
  onSaveProfile: (profile: TalentProfile) => void;
  onDeleteProfile: () => void;
  userAccount: UserAccount;
  onOpenPricing: () => void;
}

export const TalentProfileModal: React.FC<TalentProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSaveProfile,
  onDeleteProfile,
  userAccount,
  onOpenPricing,
}) => {
  const isPlusOrStudent =
    userAccount.plan === 'plus' ||
    userAccount.plan === 'student' ||
    userAccount.plan.startsWith('recruiter') ||
    userAccount.plan === 'enterprise';

  const [form, setForm] = useState<TalentProfile>(() => {
    if (profile) return profile;
    return {
      id: `cand-${Date.now()}`,
      optInDiscoverable: false, // DEFAULT OFF as mandated
      aliasName: 'Senior Specialist',
      occupationId: 'software-engineer',
      industryId: 'infocomm',
      experienceYears: 6,
      currentAge: 31,
      expectedAnnualMin: 120000,
      expectedAnnualMax: 150000,
      currentPercentile: 70,
      preferredContact: 'linkedin',
      contactValue: 'linkedin.com/in/your-profile',
      headline: 'Experienced specialist open to high-impact roles in Singapore.',
      openToOpportunities: true,
      updatedAt: new Date().toISOString().split('T')[0],
    };
  });

  const [savedSuccess, setSavedSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6">
      <div className="bg-[#121214] rounded-3xl max-w-xl w-full border border-zinc-800 shadow-2xl p-6 sm:p-8 relative animate-in fade-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-zinc-800">
          <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white uppercase tracking-tight">
              Talent Profile & Discoverability
            </h3>
            <p className="text-xs text-zinc-400">
              Control how and when employers can discover you. 100% blinded by default.
            </p>
          </div>
        </div>

        {!isPlusOrStudent ? (
          <div className="p-6 rounded-2xl bg-[#1A1A1E] border border-zinc-800 text-center space-y-3">
            <Lock className="w-8 h-8 text-zinc-500 mx-auto" />
            <h4 className="font-black text-white uppercase tracking-tight text-sm">
              Talent Pool Discoverability is a Plus Feature
            </h4>
            <p className="text-xs text-zinc-400 max-w-sm mx-auto">
              Upgrade to Individual Plus (or verify as a student) to make your blinded profile discoverable to hiring managers and recruiters in Singapore.
            </p>
            <button
              onClick={() => {
                onClose();
                onOpenPricing();
              }}
              className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
            >
              View Plus Plans
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            
            {/* Discoverability Opt-In Toggle (Mandated Default OFF) */}
            <div className="p-4 rounded-2xl bg-[#1A1A1E] border border-zinc-800 space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <label className="text-xs font-black text-white uppercase tracking-wider block">
                    Make Blinded Profile Discoverable to Employers
                  </label>
                  <span className="text-[11px] text-zinc-400">
                    Employers see only role, experience, percentile, and salary expectations.
                  </span>
                </div>

                <button
                  type="button"
                  id="btn-toggle-discoverable"
                  onClick={() => setForm({ ...form, optInDiscoverable: !form.optInDiscoverable })}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                    form.optInDiscoverable ? 'bg-emerald-400' : 'bg-zinc-800 border border-zinc-700'
                  }`}
                >
                  <div
                    className={`w-4 h-4 rounded-full shadow-md transform transition-transform ${
                      form.optInDiscoverable ? 'translate-x-6 bg-black' : 'translate-x-0 bg-zinc-400'
                    }`}
                  />
                </button>
              </div>

              {form.optInDiscoverable ? (
                <p className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Discoverable (Double opt-in active: contact is only revealed when you approve an intro request).</span>
                </p>
              ) : (
                <p className="text-[10px] text-zinc-500 flex items-center gap-1 pt-1">
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Hidden: Your profile is completely invisible to all employers.</span>
                </p>
              )}
            </div>

            {/* Headline / Scope */}
            <div>
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-1.5">
                Professional Headline
              </label>
              <input
                type="text"
                value={form.headline}
                onChange={e => setForm({ ...form, headline: e.target.value })}
                placeholder="e.g. 6 yrs scaling cloud backends & microservices"
                className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-medium text-white focus:border-emerald-400 focus:outline-none"
                required
              />
            </div>

            {/* Expected Salary Range */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-1">
                  Target Min (SGD/yr)
                </label>
                <input
                  type="number"
                  step="5000"
                  value={form.expectedAnnualMin}
                  onChange={e =>
                    setForm({ ...form, expectedAnnualMin: parseInt(e.target.value, 10) || 0 })
                  }
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-black font-mono text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-1">
                  Target Max (SGD/yr)
                </label>
                <input
                  type="number"
                  step="5000"
                  value={form.expectedAnnualMax}
                  onChange={e =>
                    setForm({ ...form, expectedAnnualMax: parseInt(e.target.value, 10) || 0 })
                  }
                  className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-black font-mono text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Contact Channel (Revealed ONLY on accepted introduction) */}
            <div className="p-4 rounded-2xl bg-[#1A1A1E] border border-zinc-800 space-y-2">
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest">
                Introduction Contact Preference (Blinded until approved)
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['linkedin', 'email', 'phone'] as const).map(channel => (
                  <button
                    key={channel}
                    type="button"
                    onClick={() => setForm({ ...form, preferredContact: channel })}
                    className={`py-1.5 text-xs font-black uppercase tracking-wider rounded-lg border transition-all ${
                      form.preferredContact === channel
                        ? 'bg-emerald-400 text-black border-emerald-400 shadow-md'
                        : 'bg-zinc-900 text-zinc-400 border-zinc-700 hover:text-white'
                    }`}
                  >
                    {channel}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={form.contactValue}
                onChange={e => setForm({ ...form, contactValue: e.target.value })}
                placeholder={`Enter your ${form.preferredContact}...`}
                className="w-full px-3 py-2 bg-zinc-900 border border-zinc-700 rounded-xl text-xs font-mono text-white focus:border-emerald-400 focus:outline-none"
                required
              />
              <span className="text-[10px] text-zinc-500 block">
                Never shown publicly. Disclosed only to employers whose introduction you manually accept.
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-zinc-800">
              
              {/* Right to be forgotten (Mandated by Spec) */}
              <button
                type="button"
                id="btn-delete-profile"
                onClick={onDeleteProfile}
                className="text-xs text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1 transition-colors uppercase tracking-wider"
                title="Permanently remove your profile and all associated data"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Profile</span>
              </button>

              <button
                type="submit"
                id="btn-save-talent-profile"
                className="px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all"
              >
                {savedSuccess ? 'Preferences Saved!' : 'Save Preferences'}
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
