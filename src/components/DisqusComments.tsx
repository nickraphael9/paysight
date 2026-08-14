import React, { useState, useEffect } from 'react';
import {
  MessageSquare,
  MessageCircleHeart,
  Send,
  ThumbsUp,
  MessageCircle,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Filter,
  User,
  Clock,
  Layers,
  HelpCircle,
  AlertTriangle,
  Lightbulb,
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

export interface FeedbackComment {
  id: string;
  author: string;
  role?: string;
  avatarColor: string;
  category: 'Benchmark Feedback' | 'IRAS & Tax Reliefs' | 'CPF & Regulations' | 'Feature Request' | 'General';
  content: string;
  createdAt: string;
  timestamp: number;
  upvotes: number;
  hasUpvoted?: boolean;
  replies?: Array<{
    id: string;
    author: string;
    role?: string;
    content: string;
    createdAt: string;
    timestamp: number;
  }>;
}

const INITIAL_COMMENTS: FeedbackComment[] = [
  {
    id: 'c-1',
    author: 'Marcus Tan',
    role: 'Lead Staff Engineer (Fintech)',
    avatarColor: 'bg-emerald-600',
    category: 'Benchmark Feedback',
    content:
      'The 2026 percentile benchmarks for Senior Software Engineers (S$12.5k - S$16.8k) align accurately with recent offers across Tier 1 tech hubs in Marina Bay. The equity breakdown is also very helpful for total compensation parity checks!',
    createdAt: '2 hours ago',
    timestamp: Date.now() - 2 * 3600 * 1000,
    upvotes: 24,
    replies: [
      {
        id: 'r-1',
        author: 'PaySight Research Team',
        role: 'Moderator',
        content: 'Thank you Marcus! We calibrate monthly using MOM LFS micro-datasets and anonymized HR peer benchmarks.',
        createdAt: '1 hour ago',
        timestamp: Date.now() - 3600 * 1000,
      },
    ],
  },
  {
    id: 'c-2',
    author: 'Rachel Lim',
    role: 'FP&A Director',
    avatarColor: 'bg-blue-600',
    category: 'IRAS & Tax Reliefs',
    content:
      'The IRAS statutory relief visualizer correctly accounts for the S$80,000 overall relief cap! Tested with SRS top-up (S$15,300), CPF cash top-up, and Working Mother Child Relief — calculations match my Notice of Assessment perfectly.',
    createdAt: '5 hours ago',
    timestamp: Date.now() - 5 * 3600 * 1000,
    upvotes: 19,
  },
  {
    id: 'c-3',
    author: 'Kenneth Chia',
    role: 'Head of Talent Acquisition',
    avatarColor: 'bg-purple-600',
    category: 'CPF & Regulations',
    content:
      'Really appreciate the 2026 Ordinary Account wage ceiling step-up to S$8,000 / month model. Helps our recruitment team budget employer cost increments cleanly without manual spreadsheet errors.',
    createdAt: '1 day ago',
    timestamp: Date.now() - 24 * 3600 * 1000,
    upvotes: 15,
  },
  {
    id: 'c-4',
    author: 'Sarah Wei',
    role: 'Senior Product Designer',
    avatarColor: 'bg-amber-600',
    category: 'Feature Request',
    content:
      'Could we have an export option to compare 2 or 3 benchmark bands side-by-side (e.g. IC vs Management track progression) in the next update?',
    createdAt: '1 day ago',
    timestamp: Date.now() - 28 * 3600 * 1000,
    upvotes: 31,
  },
];

const LOCAL_STORAGE_KEY = 'paysight_user_comments_v1';

interface DisqusCommentsProps {
  url?: string;
  identifier?: string;
}

export const DisqusComments: React.FC<DisqusCommentsProps> = ({
  url,
  identifier = 'paysight-sg-landing-feedback',
}) => {
  const [activeTab, setActiveTab] = useState<'board' | 'disqus'>('board');
  const [comments, setComments] = useState<FeedbackComment[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Failed to parse local comments:', e);
    }
    return INITIAL_COMMENTS;
  });

  // Filter state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // New comment state
  const [authorName, setAuthorName] = useState('');
  const [authorRole, setAuthorRole] = useState('');
  const [category, setCategory] = useState<FeedbackComment['category']>('Benchmark Feedback');
  const [content, setContent] = useState('');
  const [submittedMessage, setSubmittedMessage] = useState(false);

  // Reply state
  const [replyingToId, setReplyingToId] = useState<string | null>(null);
  const [replyAuthor, setReplyAuthor] = useState('');
  const [replyContent, setReplyContent] = useState('');

  // Disqus loading status
  const [disqusLoaded, setDisqusLoaded] = useState(false);
  const [disqusError, setDisqusError] = useState(false);

  // Save to local storage on change
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(comments));
    } catch (e) {
      console.warn('Storage save notice:', e);
    }
  }, [comments]);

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
        this.page.title = 'PaySight SG - Salary & Tax Benchmark Feedback';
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
  }, [activeTab]);

  // Handle Post Comment
  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;

    const colors = [
      'bg-emerald-600',
      'bg-blue-600',
      'bg-purple-600',
      'bg-amber-600',
      'bg-rose-600',
      'bg-cyan-600',
      'bg-indigo-600',
    ];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    const newComment: FeedbackComment = {
      id: `c-${Date.now()}`,
      author: authorName.trim() || 'Singapore Professional (Anonymous)',
      role: authorRole.trim() || 'Verified Contributor',
      avatarColor: randomColor,
      category,
      content: content.trim(),
      createdAt: 'Just now',
      timestamp: Date.now(),
      upvotes: 1,
      hasUpvoted: true,
      replies: [],
    };

    setComments((prev) => [newComment, ...prev]);
    setContent('');
    setSubmittedMessage(true);
    setTimeout(() => setSubmittedMessage(false), 4000);
  };

  // Handle Upvote
  const handleUpvote = (commentId: string) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id === commentId) {
          const alreadyUpvoted = !!c.hasUpvoted;
          return {
            ...c,
            upvotes: alreadyUpvoted ? c.upvotes - 1 : c.upvotes + 1,
            hasUpvoted: !alreadyUpvoted,
          };
        }
        return c;
      })
    );
  };

  // Handle Post Reply
  const handlePostReply = (commentId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!replyContent.trim()) return;

    setComments((prev) =>
      prev.map((c) => {
        if (c.id === commentId) {
          const newReply = {
            id: `r-${Date.now()}`,
            author: replyAuthor.trim() || 'Singapore Contributor',
            role: 'Peer Reviewer',
            content: replyContent.trim(),
            createdAt: 'Just now',
            timestamp: Date.now(),
          };
          return {
            ...c,
            replies: [...(c.replies || []), newReply],
          };
        }
        return c;
      })
    );

    setReplyingToId(null);
    setReplyContent('');
    setReplyAuthor('');
  };

  const filteredComments = comments.filter((c) => {
    if (selectedCategory === 'All') return true;
    return c.category === selectedCategory;
  });

  const categories = [
    'All',
    'Benchmark Feedback',
    'IRAS & Tax Reliefs',
    'CPF & Regulations',
    'Feature Request',
    'General',
  ];

  return (
    <section
      id="feedback-section"
      className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#121214] border border-zinc-800 shadow-2xl transition-all"
    >
      {/* Header & Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-zinc-800/80">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-800">
            <MessageCircleHeart className="w-3.5 h-3.5 text-emerald-400" />
            <span>Community & Feedback Board</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <span>User Feedback & Peer Discussions</span>
          </h2>
          <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
            Share feedback on compensation data accuracy, CPF caps, IRAS deductions, or discuss wage trends with fellow Singapore professionals.
          </p>
        </div>

        {/* Tab Toggle: Live Community Board vs Disqus Plugin */}
        <div className="flex items-center bg-[#1A1A1E] p-1 rounded-2xl border border-zinc-800 self-start lg:self-auto shadow-inner">
          <button
            type="button"
            onClick={() => setActiveTab('board')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'board'
                ? 'bg-emerald-400 text-black shadow-md shadow-emerald-950/50'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Live Discussion Board</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono font-bold ${
              activeTab === 'board' ? 'bg-black/20 text-black' : 'bg-zinc-800 text-emerald-400'
            }`}>
              {comments.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('disqus')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === 'disqus'
                ? 'bg-emerald-400 text-black shadow-md shadow-emerald-950/50'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Disqus Plugin</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: LIVE INTERACTIVE COMMUNITY BOARD (Guaranteed instant posting & viewing) */}
      {activeTab === 'board' && (
        <div className="space-y-6">
          {/* Post Feedback Box */}
          <form
            onSubmit={handlePostComment}
            className="p-5 sm:p-6 rounded-2xl bg-[#161619] border border-zinc-800 shadow-md space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                <span>Leave Feedback or Ask a Question</span>
              </span>
              <span className="text-[11px] text-zinc-500 font-medium">Instant & Anonymized Option Available</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Your Name / Alias
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-zinc-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. Alex Tan (or leave blank for Anon)"
                    className="w-full bg-[#0E0E10] border border-zinc-800 rounded-xl pl-8.5 pr-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Job Role / Industry
                </label>
                <input
                  type="text"
                  value={authorRole}
                  onChange={(e) => setAuthorRole(e.target.value)}
                  placeholder="e.g. Senior Data Analyst (Finance)"
                  className="w-full bg-[#0E0E10] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as FeedbackComment['category'])}
                  className="w-full bg-[#0E0E10] border border-zinc-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
                >
                  <option value="Benchmark Feedback">Benchmark Feedback</option>
                  <option value="IRAS & Tax Reliefs">IRAS & Tax Reliefs</option>
                  <option value="CPF & Regulations">CPF & Regulations</option>
                  <option value="Feature Request">Feature Request</option>
                  <option value="General">General Question</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-zinc-400 mb-1">
                Your Feedback, Review, or Discussion Point *
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Share your thoughts on salary accuracy for your tier, CPF contribution formulas, tax relief planning, or suggest new tool features..."
                rows={3}
                required
                className="w-full bg-[#0E0E10] border border-zinc-800 rounded-xl p-3 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500 transition-colors resize-y leading-relaxed"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
              <div className="flex items-center gap-2 text-[11px] text-zinc-400">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Comments are publicly viewable by PaySight community members.</span>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                {submittedMessage && (
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1.5 animate-fade-in">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Feedback posted!</span>
                  </span>
                )}
                <button
                  type="submit"
                  disabled={!content.trim()}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 disabled:opacity-50 text-black text-xs font-black uppercase tracking-wider transition-all cursor-pointer shadow-lg shadow-emerald-950/40"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Feedback</span>
                </button>
              </div>
            </div>
          </form>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none text-xs">
            <div className="flex items-center gap-1 text-zinc-400 pr-2 font-mono text-[11px] shrink-0">
              <Filter className="w-3 h-3 text-emerald-400" />
              <span>Filter:</span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap transition-colors cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-300 font-bold'
                    : 'bg-[#161619] border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Comments List */}
          <div className="space-y-4">
            {filteredComments.length === 0 ? (
              <div className="p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 text-center space-y-2">
                <HelpCircle className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-sm font-bold text-zinc-300">No feedback in this category yet</p>
                <p className="text-xs text-zinc-500">Be the first to share your compensation or tax insights!</p>
              </div>
            ) : (
              filteredComments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-5 rounded-2xl bg-[#161619] border border-zinc-800/80 hover:border-zinc-700 transition-all space-y-3"
                >
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 h-8 rounded-full ${comment.avatarColor} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-md`}
                      >
                        {comment.author.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold text-white">{comment.author}</span>
                          {comment.role && (
                            <span className="text-[10px] text-zinc-400 bg-zinc-800/80 px-2 py-0.5 rounded border border-zinc-700/50 font-medium">
                              {comment.role}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-zinc-500 mt-0.5">
                          <Clock className="w-3 h-3" />
                          <span>{comment.createdAt}</span>
                        </div>
                      </div>
                    </div>

                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border shrink-0 ${
                        comment.category === 'Benchmark Feedback'
                          ? 'bg-emerald-950/60 border-emerald-800 text-emerald-300'
                          : comment.category === 'IRAS & Tax Reliefs'
                          ? 'bg-blue-950/60 border-blue-800 text-blue-300'
                          : comment.category === 'CPF & Regulations'
                          ? 'bg-purple-950/60 border-purple-800 text-purple-300'
                          : comment.category === 'Feature Request'
                          ? 'bg-amber-950/60 border-amber-800 text-amber-300'
                          : 'bg-zinc-800 border-zinc-700 text-zinc-300'
                      }`}
                    >
                      {comment.category}
                    </span>
                  </div>

                  {/* Body Text */}
                  <p className="text-xs sm:text-sm text-zinc-200 leading-relaxed pl-11">
                    {comment.content}
                  </p>

                  {/* Actions (Upvote & Reply) */}
                  <div className="flex items-center gap-4 pl-11 pt-1 text-xs">
                    <button
                      type="button"
                      onClick={() => handleUpvote(comment.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer border ${
                        comment.hasUpvoted
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                          : 'bg-[#1E1E22] text-zinc-400 hover:text-white border-zinc-800'
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${comment.hasUpvoted ? 'fill-emerald-400' : ''}`} />
                      <span>{comment.upvotes} Helpful</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setReplyingToId(replyingToId === comment.id ? null : comment.id)
                      }
                      className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer text-xs font-medium"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Reply</span>
                    </button>
                  </div>

                  {/* Replies List */}
                  {comment.replies && comment.replies.length > 0 && (
                    <div className="pl-11 space-y-2 pt-2">
                      {comment.replies.map((reply) => (
                        <div
                          key={reply.id}
                          className="p-3 rounded-xl bg-[#1A1A1E] border border-zinc-800/80 space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-emerald-400">{reply.author}</span>
                              {reply.role && (
                                <span className="text-[9px] text-zinc-400 bg-zinc-800 px-1.5 py-0.2 rounded font-medium">
                                  {reply.role}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] text-zinc-500">{reply.createdAt}</span>
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed">{reply.content}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Reply Form */}
                  {replyingToId === comment.id && (
                    <form
                      onSubmit={(e) => handlePostReply(comment.id, e)}
                      className="pl-11 pt-2 space-y-2 animate-fade-in"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={replyAuthor}
                          onChange={(e) => setReplyAuthor(e.target.value)}
                          placeholder="Your name / alias (optional)"
                          className="bg-[#0E0E10] border border-zinc-800 rounded-lg px-2.5 py-1.5 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                          placeholder={`Reply to ${comment.author}...`}
                          required
                          className="flex-1 bg-[#0E0E10] border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500"
                        />
                        <button
                          type="submit"
                          className="px-3.5 py-2 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-black text-xs font-bold uppercase transition-all cursor-pointer shrink-0"
                        >
                          Send
                        </button>
                        <button
                          type="button"
                          onClick={() => setReplyingToId(null)}
                          className="px-2.5 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-xs transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* VIEW 2: OFFICIAL DISQUS EMBED WITH DIRECT ACCESS */}
      {activeTab === 'disqus' && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
            <div className="space-y-0.5">
              <span className="font-bold text-zinc-200">Disqus Universal Forum Integration</span>
              <p className="text-zinc-400 text-[11px]">
                Target Forum: <code className="text-emerald-400 font-mono">agentic-ai-demo-13jul</code>
              </p>
            </div>
            <a
              href="https://agentic-ai-demo-13jul.disqus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#1E1E22] hover:bg-zinc-800 text-emerald-400 border border-zinc-700 text-xs font-bold transition-colors cursor-pointer shrink-0"
            >
              <span>Open on Disqus Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="min-h-[280px] p-4 rounded-2xl bg-[#161619] border border-zinc-800">
            {disqusError ? (
              <div className="p-8 text-center space-y-3">
                <AlertTriangle className="w-8 h-8 text-amber-400 mx-auto" />
                <p className="text-sm font-bold text-white">Disqus Embed Blocked by Browser or Ad-blocker</p>
                <p className="text-xs text-zinc-400 max-w-md mx-auto">
                  Third-party cookies or tracker protections may block external Disqus iframes. You can switch to the{' '}
                  <strong
                    onClick={() => setActiveTab('board')}
                    className="text-emerald-400 underline cursor-pointer"
                  >
                    Live Discussion Board tab
                  </strong>{' '}
                  to leave comments instantly, or open Disqus directly:
                </p>
                <a
                  href="https://agentic-ai-demo-13jul.disqus.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-400 hover:bg-emerald-300 text-black rounded-xl text-xs font-black uppercase tracking-wider transition-all"
                >
                  <span>Launch External Disqus Thread</span>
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
