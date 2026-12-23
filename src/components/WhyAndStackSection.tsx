import {
  Compass,
  ShieldCheck,
  Zap,
  Layers,
  Eye,
  TrendingUp,
} from 'lucide-react';
import {
  CASE_STUDY_PLACEHOLDERS,
  TECH_STACK_CATEGORIES,
  WHY_PILLARS,
  type WhyPillar,
} from '../data/siteData';

function renderPillarIcon(iconKey: WhyPillar['iconKey']) {
  const cls = 'h-5 w-5 text-[#D6B46A]';
  switch (iconKey) {
    case 'compass':
      return <Compass className={cls} aria-hidden="true" />;
    case 'shieldCheck':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'zap':
      return <Zap className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'eye':
      return <Eye className={cls} aria-hidden="true" />;
    case 'trendingUp':
    default:
      return <TrendingUp className={cls} aria-hidden="true" />;
  }
}

export function WhyAndStackSection() {
  return (
    <>
      {/* Why PIPENEED */}
      <section className="py-20 lg:py-28 bg-[#091426] border-t border-white/[0.07]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-medium text-[#D6B46A] mb-3">Why PIPENEED</p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
              Not Just More Leads. Better Growth Infrastructure.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-white/10">
            {WHY_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="py-8 pr-6 md:px-6 first:md:pl-0 lg:nth-[3n+1]:pl-0 border-b border-white/10"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#101D35] border border-white/10">
                  {renderPillarIcon(pillar.iconKey)}
                </span>
                <h3 className="mt-5 font-display text-[19px] font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.65] text-[#E9EDF3]/75">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-20 lg:py-24 bg-[#101D35] border-t border-white/[0.07]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#D6B46A] mb-3">Technology Ecosystem</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                Tool-Agnostic Systems Built Around Your Stack.
              </h2>
            </div>
            <p className="text-[14px] leading-[1.6] text-[#E9EDF3]/68 max-w-[46ch]">
              Categories we design workflows across. We do not claim official vendor partnerships
              or certified integrations where none exist.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TECH_STACK_CATEGORIES.map((tech) => (
              <div
                key={tech.category}
                className="rounded-lg border border-white/10 bg-[#091426]/65 p-6"
              >
                <h3 className="font-display text-[18px] font-semibold text-white">
                  {tech.category}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#E9EDF3]/72">
                  {tech.description}
                </p>
                <p className="mt-5 pt-4 border-t border-white/[0.08] text-[13px] leading-[1.65] text-[#E9EDF3]/82">
                  {tech.examples.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies — Honest Placeholder Layouts */}
      <section className="py-20 lg:py-24 bg-[#091426] border-t border-white/[0.07]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="text-[13px] font-medium text-[#D6B46A] mb-3">Case Studies</p>
              <h2 className="font-display text-[clamp(1.85rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
                Verified Case Studies Publishing Soon.
              </h2>
            </div>
            <p className="text-[14.5px] leading-[1.65] text-[#E9EDF3]/70 max-w-[46ch]">
              We never publish fabricated clients, revenue numbers, or conversion claims. These
              structured slots remain clearly marked until verified project evidence is approved
              for public release.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CASE_STUDY_PLACEHOLDERS.map((slot) => (
              <article
                key={slot.id}
                className="flex flex-col rounded-xl border border-dashed border-white/18 bg-[#101D35]/40 p-6"
              >
                <p className="text-[12px] font-medium text-[#D6B46A]">
                  {slot.slotLabel}
                  <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                  <span className="text-[#E9EDF3]/60">{slot.sector}</span>
                </p>
                <h3 className="mt-4 font-display text-[19px] font-semibold text-white">
                  {slot.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#E9EDF3]/58">{slot.statusNote}</p>

                <dl className="mt-6 pt-4 border-t border-white/[0.08] space-y-4 text-[13.5px]">
                  <div>
                    <dt className="text-[#E9EDF3]/55 font-medium">Context</dt>
                    <dd className="mt-1 text-[#E9EDF3]/78 leading-[1.55]">
                      {slot.sections.context}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#E9EDF3]/55 font-medium">System Architecture</dt>
                    <dd className="mt-1 text-[#E9EDF3]/78 leading-[1.55]">
                      {slot.sections.systemBuilt}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#E9EDF3]/55 font-medium">Evidence Status</dt>
                    <dd className="mt-1 text-[#E9EDF3]/78 leading-[1.55]">
                      {slot.sections.evidenceStatus}
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
