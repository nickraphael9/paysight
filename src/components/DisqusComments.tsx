import React, { useEffect, useState } from 'react';
import { MessageSquare, MessageCircleHeart, AlertCircle, ExternalLink } from 'lucide-react';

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

interface DisqusCommentsProps {
  url?: string;
  identifier?: string;
}

export const DisqusComments: React.FC<DisqusCommentsProps> = ({
  url,
  identifier = 'paysight-sg-landing',
}) => {
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    try {
      // Configure Disqus parameters safely
      window.disqus_config = function () {
        try {
          if (url) {
            // @ts-ignore
            this.page.url = url;
          }
          if (identifier) {
            // @ts-ignore
            this.page.identifier = identifier;
          }
        } catch (e) {
          // Ignore config assignment errors in sandbox
        }
      };

      // If DISQUS is already present on the page, reload it for the current container
      if (window.DISQUS) {
        try {
          window.DISQUS.reset({
            reload: true,
            config: window.disqus_config,
          });
        } catch (err) {
          console.warn('Disqus reset notice:', err);
        }
        return;
      }

      // Otherwise, dynamically inject the Disqus embed script
      const scriptId = 'disqus-embed-script';
      if (!document.getElementById(scriptId)) {
        const script = document.createElement('script');
        script.id = scriptId;
        script.src = 'https://agentic-ai-demo-13jul.disqus.com/embed.js';
        script.setAttribute('data-timestamp', String(+new Date()));
        script.async = true;
        script.onerror = () => {
          setLoadError(true);
        };
        (document.head || document.body).appendChild(script);
      }

      // Also inject count script if not present
      const countScriptId = 'dsq-count-scr';
      if (!document.getElementById(countScriptId)) {
        const countScript = document.createElement('script');
        countScript.id = countScriptId;
        countScript.src = '//agentic-ai-demo-13jul.disqus.com/count.js';
        countScript.async = true;
        countScript.onerror = () => {
          // Non-critical, fail silently
        };
        (document.head || document.body).appendChild(countScript);
      }
    } catch (e) {
      console.warn('Disqus initialization caught:', e);
      setLoadError(true);
    }
  }, [url, identifier]);

  return (
    <section
      id="feedback-section"
      className="mt-12 p-6 sm:p-8 rounded-3xl bg-[#121214] border border-zinc-800 shadow-xl"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-zinc-800/80">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-2.5 py-0.5 rounded border border-emerald-800">
            <MessageCircleHeart className="w-3.5 h-3.5 text-emerald-400" />
            <span>Community & Feedback</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight flex items-center gap-2">
            <span>User Feedback & Discussions</span>
          </h2>
          <p className="text-xs text-zinc-400 max-w-xl leading-relaxed">
            Have questions about benchmark methodologies, CPF caps, IRAS deductions, or suggestions for new features? Share your thoughts below.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-[#1A1A1E] px-3 py-2 rounded-xl border border-zinc-800 self-start sm:self-auto">
          <MessageSquare className="w-4 h-4 text-emerald-400" />
          <span>Powered by Disqus</span>
        </div>
      </div>

      {/* Disqus Embed Container */}
      <div className="min-h-[200px]">
        {loadError ? (
          <div className="p-6 rounded-2xl bg-zinc-900 border border-zinc-800 text-center space-y-3">
            <AlertCircle className="w-8 h-8 text-zinc-500 mx-auto" />
            <p className="text-sm font-bold text-zinc-300">Disqus Feedback Module</p>
            <p className="text-xs text-zinc-500 max-w-md mx-auto">
              If comments are blocked by browser privacy or ad-block settings, you can open the community thread directly.
            </p>
            <a
              href="https://agentic-ai-demo-13jul.disqus.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A1A1E] hover:bg-zinc-800 border border-zinc-700 text-white rounded-xl text-xs font-bold transition-all"
            >
              <span>Open Disqus Thread</span>
              <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
            </a>
          </div>
        ) : (
          <>
            <div id="disqus_thread" className="disqus-container text-zinc-300" />
            <noscript>
              <p className="text-xs text-zinc-400 p-4 rounded-xl bg-zinc-900 border border-zinc-800">
                Please enable JavaScript to view the{' '}
                <a
                  href="https://disqus.com/?ref_noscript"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-400 underline font-bold"
                >
                  comments powered by Disqus.
                </a>
              </p>
            </noscript>
          </>
        )}
      </div>
    </section>
  );
};
