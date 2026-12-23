import { Target, Search, Workflow } from 'lucide-react';
import { PROBLEM_ITEMS, type ProblemItem } from '../data/siteData';

function renderProblemIcon(iconKey: ProblemItem['iconKey']) {
  const cls = 'h-5 w-5 text-[#D6B46A]';
  switch (iconKey) {
    case 'target':
      return <Target className={cls} aria-hidden="true" />;
    case 'search':
      return <Search className={cls} aria-hidden="true" />;
    case 'workflow':
    default:
      return <Workflow className={cls} aria-hidden="true" />;
  }
}

export function ProblemSection() {
  return (
    <section className="py-20 lg:py-24 bg-[#101D35] border-y border-white/[0.07]">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium text-[#D6B46A] mb-3">The Challenge</p>
          <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
            Traditional Prospecting Is Costing Your Business Growth.
          </h2>
          <p className="mt-4 text-[16px] leading-[1.68] text-[#E9EDF3]/76 max-w-[62ch]">
            High-performing B2B revenue teams rarely lose deals because they lack message volume.
            Pipeline stalls when targeting, account intelligence, and workflow execution operate in silos.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROBLEM_ITEMS.map((item) => (
            <article
              key={item.number}
              className="group rounded-lg border border-white/10 bg-[#091426]/65 p-7 transition-colors duration-200 hover:border-[#D6B46A]/45"
            >
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/[0.08]">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#142544] border border-white/10">
                  {renderProblemIcon(item.iconKey)}
                </span>
                <span className="font-mono text-[13px] tabular-nums text-[#E9EDF3]/50">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-6 font-display text-[20px] font-semibold text-white">
                {item.title}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.65] text-[#E9EDF3]/75">
                {item.summary}
              </p>

              <p className="mt-6 pt-4 border-t border-white/[0.06] text-[13px] text-[#D6B46A]">
                {item.impact}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
