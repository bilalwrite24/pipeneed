import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { INSIGHT_ARTICLES, type InsightArticle } from '../data/siteData';

export function InsightsSection() {
  const [activeArticle, setActiveArticle] = useState<InsightArticle | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeArticle) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeArticle]);

  return (
    <section
      id="insights"
      className="py-20 lg:py-28 bg-[#091426] border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#D6B46A] mb-3">Insights</p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
              Practical Notes on GTM Engineering.
            </h2>
          </div>
          <p className="text-[15px] leading-[1.65] text-[#E9EDF3]/72 max-w-[44ch]">
            Perspectives on signal-driven prospecting, human-reviewed AI workflows, and cleaner
            pipeline operations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSIGHT_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="flex flex-col rounded-xl border border-white/10 bg-[#101D35]/65 p-7 transition-colors duration-200 hover:border-[#D6B46A]/45"
            >
              <div className="flex items-center gap-2 text-[12.5px] text-[#E9EDF3]/60">
                <span className="text-[#D6B46A] font-medium">{article.category}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>

              <h3 className="mt-4 font-display text-[20px] font-semibold leading-snug text-white">
                {article.title}
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#E9EDF3]/74 flex-1">
                {article.summary}
              </p>

              <div className="mt-6 pt-4 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#D6B46A] hover:text-[#F0DDB0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-sm"
                  aria-label={`Read briefing: ${article.title}`}
                >
                  Read Briefing
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setActiveArticle(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveArticle(null);
        }}
        aria-labelledby="insight-modal-title"
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-white/15 bg-[#0E1B33] p-0 text-white shadow-2xl"
      >
        {activeArticle && (
          <div className="p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-[12.5px] text-[#E9EDF3]/60">
                  <span className="text-[#D6B46A] font-medium">{activeArticle.category}</span>
                  <span aria-hidden="true" className="mx-2">·</span>
                  <span>{activeArticle.readTime}</span>
                </p>
                <h3
                  id="insight-modal-title"
                  className="mt-2 font-display text-[23px] sm:text-[26px] font-semibold leading-snug text-white"
                >
                  {activeArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close briefing"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#E9EDF3]/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-4 text-[15.5px] leading-[1.72] text-[#E9EDF3]/84">
              {activeArticle.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-7 pt-5 border-t border-white/10">
              <h4 className="font-display text-[15px] font-semibold text-white mb-3">
                Key Takeaways
              </h4>
              <ul className="space-y-2.5">
                {activeArticle.keyTakeaways.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-[14px] text-[#E9EDF3]/82"
                  >
                    <Check
                      className="h-4 w-4 text-[#D6B46A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2.5 text-[14px] font-medium text-white border border-white/15 hover:bg-white/10 rounded-md transition-colors cursor-pointer"
              >
                Close Briefing
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
