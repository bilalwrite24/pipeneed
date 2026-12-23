import { useState } from 'react';
import {
  EXPERIENCE_FILTERS,
  PROJECT_EXPERIENCES,
  type ExperienceFilter,
} from '../data/siteData';
import { filterByCategory } from '../utils/contactValidation';

export function ExperienceSection() {
  const [activeFilter, setActiveFilter] = useState<ExperienceFilter>('All');
  const visibleExperiences = filterByCategory(PROJECT_EXPERIENCES, activeFilter);

  return (
    <section
      id="experience"
      className="py-20 lg:py-28 bg-[#091426] border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#D6B46A] mb-3">
              Our Clients &amp; Project Experience
            </p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
              Experience Built Through Real Business Partnerships.
            </h2>
          </div>
          <p className="text-[15.5px] leading-[1.65] text-[#E9EDF3]/75 max-w-[46ch]">
            From B2B technology companies to business service providers, our experience spans lead
            generation, sales intelligence, AI solutions and digital growth support.
          </p>
        </div>

        {/* Interactive filter segmented buttons */}
        <div
          role="group"
          aria-label="Filter project experience by sector"
          className="mt-10 flex flex-wrap items-center gap-2"
        >
          {EXPERIENCE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                aria-pressed={isActive}
                className={`px-4 py-2 text-[13px] font-medium rounded-md border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] ${
                  isActive
                    ? 'bg-[#D6B46A] text-[#091426] border-[#D6B46A]'
                    : 'bg-[#101D35]/70 text-[#E9EDF3]/78 border-white/12 hover:border-white/30 hover:text-white'
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Text-based project experience cards (no invented logos or fake metrics) */}
        <div
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          data-testid="experience-grid"
        >
          {visibleExperiences.map((exp, index) => (
            <article
              key={exp.id}
              className="flex flex-col rounded-xl border border-white/10 bg-[#101D35]/65 p-7 transition-all duration-200 hover:border-[#D6B46A]/45"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-white/[0.08]">
                <span className="text-[12.5px] text-[#D6B46A] font-medium">
                  {exp.engagementLabel}
                </span>
                <span className="font-mono text-[12px] tabular-nums text-[#E9EDF3]/45">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>

              <h3 className="mt-5 font-display text-[23px] font-semibold tracking-[-0.015em] text-white">
                {exp.name}
              </h3>

              <p className="mt-1.5 text-[13.5px] text-[#E9EDF3]/65">
                {exp.industry}
              </p>

              <p className="mt-4 text-[14.5px] leading-[1.62] text-[#E9EDF3]/78">
                {exp.summary}
              </p>

              <div className="mt-6 pt-5 border-t border-white/[0.08] flex-1">
                <p className="text-[12px] font-medium text-[#E9EDF3]/55 mb-3">
                  {exp.id === 'bypasslines' ? 'Project experience' : 'Work supported'}
                </p>
                <ul className="space-y-2">
                  {exp.scope.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#E9EDF3]/84"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-3 bg-[#D6B46A]/75 shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Clear editorial disclaimer */}
        <p className="mt-8 pt-6 border-t border-white/[0.07] text-[13px] leading-[1.6] text-[#E9EDF3]/58 max-w-[78ch]">
          Note: Entries above reflect selected project experiences shown as text-based identities
          only. They are distinct from verified client testimonials, do not imply official
          partnerships or endorsements, and exclude unpublished commercial metrics.
        </p>
      </div>
    </section>
  );
}
