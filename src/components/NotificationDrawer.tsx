import React from 'react';
import {
  X,
  Bell,
  Check,
  CheckCircle2,
  XCircle,
  Building2,
  Sparkles,
  Clock,
} from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onAcceptIntro: (notificationId: string, candidateId?: string, jobId?: string) => void;
  onDeclineIntro: (notificationId: string, candidateId?: string, jobId?: string) => void;
  onMarkAllRead: () => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onAcceptIntro,
  onDeclineIntro,
  onMarkAllRead,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm flex justify-end">
      <div className="bg-[#121214] w-full max-w-md h-full shadow-2xl flex flex-col border-l border-zinc-800 animate-in slide-in-from-right duration-200">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-800 flex items-center justify-between bg-[#0A0A0B]">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-emerald-400 stroke-[2.5]" />
            <h3 className="font-black text-white text-base uppercase tracking-tight">
              Notifications & Intros
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onMarkAllRead}
              className="text-xs font-black uppercase tracking-wider text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              Mark read
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors border border-zinc-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Notifications List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3 bg-[#121214]">
          {notifications.length === 0 ? (
            <div className="py-16 text-center text-zinc-500 text-xs">
              <Bell className="w-8 h-8 mx-auto mb-2 text-zinc-600" />
              <p className="font-bold uppercase tracking-wider">No new notifications right now.</p>
            </div>
          ) : (
            notifications.map(item => {
              return (
                <div
                  key={item.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    item.read
                      ? 'bg-[#1A1A1E] border-zinc-800 text-zinc-300'
                      : 'bg-emerald-950/30 border-emerald-700/60 shadow-lg text-white'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="text-xs font-black text-white uppercase tracking-wider">
                      {item.title}
                    </span>
                    <span className="text-[10px] text-zinc-500 font-mono">
                      {item.timestamp}
                    </span>
                  </div>

                  <p className="text-xs text-zinc-300 mb-3 leading-relaxed font-medium">
                    {item.message}
                  </p>

                  {/* 1-Tap Accept / Decline for introduction requests */}
                  {item.type === 'intro_request' && (
                    <div className="flex items-center gap-2 pt-3 border-t border-zinc-800">
                      <button
                        onClick={() =>
                          onAcceptIntro(item.id, item.meta?.candidateId, item.meta?.jobId)
                        }
                        className="flex-1 py-2 px-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-black uppercase tracking-wider shadow-md shadow-emerald-500/20 transition-all flex items-center justify-center gap-1"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>Accept Intro</span>
                      </button>
                      <button
                        onClick={() =>
                          onDeclineIntro(item.id, item.meta?.candidateId, item.meta?.jobId)
                        }
                        className="py-2 px-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white text-xs font-black uppercase tracking-wider border border-zinc-700 transition-colors"
                      >
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

      </div>
    </div>
  );
};
