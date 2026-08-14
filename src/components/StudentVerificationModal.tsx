import React, { useState } from 'react';
import {
  X,
  GraduationCap,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { verifyStudentEmailDomain } from '../lib/entitlements';

interface StudentVerificationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (email: string, institution: string) => void;
}

export const StudentVerificationModal: React.FC<StudentVerificationModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [email, setEmail] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifiedInstitution, setVerifiedInstitution] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsVerifying(true);

    setTimeout(() => {
      const check = verifyStudentEmailDomain(email);
      setIsVerifying(false);

      if (check.valid && check.institution) {
        setVerifiedInstitution(check.institution);
        setTimeout(() => {
          onSuccess(email, check.institution!);
          onClose();
        }, 1200);
      } else {
        setErrorMsg(
          'Please enter a recognized Singapore student email address (e.g. @u.nus.edu, @e.ntu.edu.sg, @students.smu.edu.sg, or any @*.edu.sg domain).'
        );
      }
    }, 600);
  };

  const handleTestEmail = (domain: string) => {
    setEmail(`student.demo@${domain}`);
    setErrorMsg(null);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#121214] rounded-3xl max-w-lg w-full border border-zinc-800 shadow-2xl p-6 sm:p-8 relative animate-in fade-in zoom-in-95 duration-200">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-950/80 border border-indigo-700 text-indigo-400 flex items-center justify-center mx-auto mb-3">
            <GraduationCap className="w-6 h-6 stroke-[2.5]" />
          </div>
          <h3 className="text-xl font-black text-white uppercase tracking-tight">
            Singapore Student Verification
          </h3>
          <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto font-medium">
            Students at recognized Singapore IHLs, Universities, and Polytechnics get 100% free access to all Plus features.
          </p>
        </div>

        {verifiedInstitution ? (
          <div className="p-5 rounded-2xl bg-emerald-950/80 border border-emerald-700 text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
            <p className="text-sm font-black text-white uppercase tracking-wider">
              Verified: {verifiedInstitution}
            </p>
            <p className="text-xs text-emerald-300 font-bold">
              Student Plus features unlocked! Redirecting...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-black text-zinc-300 uppercase tracking-widest mb-1.5">
                School Email Address (.edu.sg)
              </label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="e.g. yourname@u.nus.edu or @e.ntu.edu.sg"
                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-xl text-sm font-bold text-white focus:border-indigo-400 focus:outline-none font-mono"
                required
                autoFocus
              />
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-rose-950/70 border border-rose-800 text-rose-300 text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Quick Test Domains */}
            <div>
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-1.5">
                Quick Test University Domains:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['u.nus.edu', 'e.ntu.edu.sg', 'students.smu.edu.sg', 'sp.edu.sg', 'np.edu.sg'].map(d => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => handleTestEmail(d)}
                    className="text-[11px] px-2.5 py-1 rounded-lg bg-[#1A1A1E] hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-700 transition-colors font-mono font-bold"
                  >
                    @{d}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isVerifying}
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
            >
              <span>{isVerifying ? 'Checking institution domain...' : 'Verify Student Email'}</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>

            <div className="pt-2 text-center">
              <span className="text-[11px] text-zinc-500 flex items-center justify-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-zinc-500" />
                <span>Zero documents or NRIC required. Minimum viable domain check.</span>
              </span>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
