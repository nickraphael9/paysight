import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  Send,
  ThumbsUp,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  User,
  Clock,
  Layers,
  Lightbulb,
  AlertTriangle,
} from 'lucide-react';

declare global {
  interface Window {
    DISQUS?: {
      reset: (options: {
        reload: boolean;
        config?: () => void;
      }) => void;
    };
    disqus_config?: () => void;
  }
}

export interface ProductFeedbackItem {
  id: string;
  name: string;
  avatarColor: string;
  feedback: string;
  createdAt: string;
  timestamp: number;
  upvotes: number;
  hasUpvoted?: boolean;
}

const LOCAL_STORAGE_KEY = 'paysight_product_feedback_v2';

interface DisqusCommentsProps {
  url?: string;
  identifier?: string;
}

export const DisqusComments: React.FC<DisqusCommentsProps> = ({
  url,
  identifier = 'paysight-sg-landing-feedback',
}) => {
  const [activeTab, setActiveTab] = useState<'board' | 'disqus'>('board');
  const [feedbackList, setFeedbackList] = useState<ProductFeedbackItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse feedback:', e);
    }
    return [];
  });

  // Form state - just Name and Feedback for product improvement
  const [name, setName] = useState('');
  const [feedback, setFeedback] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  // Disqus state
  const [disqusLoaded, setDisqusLoaded] = useState(false);
  const [disqusError, setDisqusError] = useState(false);

  // Save to local storage on change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(feedbackList));
    } catch (e) {
      console.warn('Storage save notice:', e);
    }
  }, [feedbackList]);

  // Handle Disqus Initialization when Disqus tab is active
  useEffect(() => {
    if (activeTab !== 'disqus') return;

    try {
      const canonicalUrl = url || (window.location.origin + window.location.pathname);
      const pageId = identifier || 'paysight-sg-landing-feedback';

      window.disqus_config = function () {
        // @ts-ignore
        this.page.url = canonicalUrl;
        // @ts-ignore
        this.page.identifier = pageId;
        // @ts-ignore
        this.page.title = 'PaySight SG - Product Improvement Feedback';
      };

      if (window.DISQUS) {
        window.DISQUS.reset({
          reload: true,
          config: window.disqus_config,
        });
        setDisqusLoaded(true);
        return;
      }

      const scriptId = 'disqus-embed-script';
      if (!document.getElementById(scriptId)) {
        const script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://agentic-ai-demo-13jul.disqus.com/embed.js';
        script.setAttribute('data-timestamp', String(+new Date()));
        script.async = true;
        script.onload = () => {
          setDisqusLoaded(true);
        };
        script.onerror = () => {
          setDisqusError(true);
        };
        (document.head || document.body).appendChild(script);
      } else {
        setDisqusLoaded(true);
      }
    } catch (err) {
      console.warn('Disqus load notice:', err);
      setDisqusError(true);
    }
  }, [activeTab, url, identifier]);

  // Submit Feedback
  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;

    const colors = [
      'bg-emerald-600',
      'bg-blue-600',
      'bg-purple-600',
      'bg-amber-600',
      'bg-rose-600',
      'bg-teal-600',
      'bg-indigo-600',
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newItem: ProductFeedbackItem = {
      id: `fb-${Date.now()}`,
      name: name.trim() || 'Anonymous User',
      avatarColor: randomColor,
      feedback: feedback.trim(),
      createdAt: 'Just now',
      timestamp: Date.now(),
      upvotes: 1,
      hasUpvoted: true,
    };

    setFeedbackList((prev) => [newItem, ...prev]);
    setFeedback('');
    setName('');
    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 4000);
  };

  // Upvote Feedback
  const handleUpvote = (id: string) => {
    setFeedbackList((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const alreadyUpvoted = !!item.hasUpvoted;
          return {
            ...item,
            upvotes: alreadyUpvoted ? item.upvotes - 1 : item.upvotes + 1,
            hasUpvoted: !alreadyUpvoted,
          };
        }
        return item;
      })
    );
  };

  return (
    <section
      id="feedback-section"
      className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#121214] border border-zinc-800 shadow-2xl transition-all"
    >
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-800/80">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-800">
            <Lightbulb className="w-3.5 h-3.5 text-emerald-400" />
            <span>Product Improvement</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <span>Product Feedback & Feature Suggestions</span>
          </h2>
          <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
            Help us improve PaySight SG. Share your ideas, report calculation feedback, or suggest new features you would like to see.
          </p>
        </div>

        {/* Tab Toggle: Live Feedback vs Disqus */}
        <div className="flex items-center bg-[#1A1A1E] p-1 rounded-2xl border border-zinc-800 self-start sm:self-auto shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab('board')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'board'
                ? 'bg-emerald-400 text-black shadow-md shadow-emerald-950/50'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Feedback Board</span>
            <span
              className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
                activeTab === 'board' ? 'bg-black/20 text-black' : 'bg-zinc-800 text-emerald-400'
              }`}
            >
              {feedbackList.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('disqus')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'disqus'
                ? 'bg-emerald-400 text-black shadow-md shadow-emerald-950/50'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Disqus</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: PRODUCT IMPROVEMENT FEEDBOARD */}
      {activeTab === 'board' && (
        <div className="space-y-6">
          {/* Submission Form: Name & Feedback */}
          <form
            onSubmit={handleSubmitFeedback}
            className="p-5 sm:p-6 rounded-2xl bg-[#161619] border border-zinc-800 shadow-md space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Submit Product Improvement Suggestion</span>
              </span>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Name (optional)
              </label>
              <div className="relative">
                <User className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name (or leave blank to post anonymously)"
                  className="w-full bg-[#0E0E10] border border-zinc-800 rounded-xl pl-8.5 pr-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Feedback for Product Improvement *
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="What can we improve on PaySight SG? (e.g. data accuracy, new tax relief calculators, mobile UX improvements, export features...)"
                rows={3}
                required
                className="w-full bg-[#0E0E10] border border-zinc-800 rounded-xl p-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors resize-y leading-relaxed"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Your suggestions directly shape future releases of PaySight SG.</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                {submittedMessage && (
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 animate-fade-in">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Feedback submitted!</span>
                  </span>
                )}
                <button
                  type="submit"
                  disabled={!feedback.trim()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-black text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-emerald-950/40"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Feedback</span>
                </button>
              </div>
            </div>
          </form>

          {/* Feedback Items List */}
          <div className="space-y-4">
            {feedbackList.length === 0 ? (
              <div className="p-8 rounded-2xl bg-zinc-900/40 border border-zinc-800 text-center space-y-2">
                <Lightbulb className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-sm font-bold text-zinc-300">No product feedback submitted yet</p>
                <p className="text-xs text-zinc-500 max-w-sm mx-auto">
                  Be the first to share an idea or suggestion to help improve PaySight SG!
                </p>
              </div>
            ) : (
              feedbackList.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 hover:border-zinc-700 transition-all space-y-3"
                >
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full ${item.avatarColor} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md`}
                      >
                        {item.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block">{item.name}</span>
                        <div className="flex items-center gap-1.5 text-[10px] text-zinc-500 mt-0.5">
                          <Clock className="w-3 h-3" />
                          <span>{item.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleUpvote(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                        item.hasUpvoted
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-[#1E1E22] text-zinc-400 hover:text-white border-zinc-800'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${item.hasUpvoted ? 'fill-emerald-400' : ''}`} />
                      <span>{item.upvotes}</span>
                    </button>
                  </div>

                  {/* Feedback Text */}
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed pl-11">
                    {item.feedback}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: DISQUS EMBED */}
      {activeTab === 'disqus' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5">
              <span className="font-bold text-zinc-200">Disqus Forum Integration</span>
              <p className="text-zinc-400 text-[11px]">
                Forum ID: <code className="text-emerald-400 font-mono">agentic-ai-demo-13jul</code>
              </p>
            </div>
            <a
              href="https://agentic-ai-demo-13jul.disqus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1E22] hover:bg-zinc-800 text-emerald-400 border border-zinc-700 text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <span>Open Disqus Thread</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="min-h-[260px] p-4 rounded-2xl bg-[#161619] border border-zinc-800">
            {disqusError ? (
              <div className="p-8 text-center space-y-3">
                <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto" />
                <p className="text-sm font-bold text-white">Disqus Embed Blocked by Browser</p>
                <p className="text-xs text-zinc-400 max-w-md mx-auto">
                  Browser cookie restrictions may prevent Disqus from embedding. You can switch to the{' '}
                  <strong
                    onClick={() => setActiveTab('board')}
                    className="text-emerald-400 underline cursor-pointer"
                  >
                    Feedback Board tab
                  </strong>{' '}
                  or open Disqus directly:
                </p>
                <a
                  href="https://agentic-ai-demo-13jul.disqus.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-black rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                >
                  <span>Open on Disqus.com</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : (
              <div id="disqus_thread" className="disqus-container text-zinc-300 min-h-[220px]" />
            )}
          </div>
        </div>
      )}
    </section>
  );
};
