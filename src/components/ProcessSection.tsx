import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteData';

export function ProcessSection() {
  const [activeStep, setActiveStep] = useState<string>(PROCESS_STEPS[0].step);
  const selected = PROCESS_STEPS.find((item) => item.step === activeStep) || PROCESS_STEPS[0];

  return (
    <section
      id="process"
      className="py-20 lg:py-28 bg-[#101D35] border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-[13px] font-medium text-[#D6B46A] mb-3">How We Work</p>
          <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
            A Clear Four-Step Engineering Process.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.65] text-[#E9EDF3]/75">
            From initial discovery through ongoing optimization, every phase produces documented
            assets your team owns and understands.
          </p>
        </div>

        {/* Visual process timeline */}
        <div className="mt-14 relative">
          {/* Desktop horizontal connector hairline */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[26px] left-6 right-6 h-px bg-gradient-to-r from-[#D6B46A]/60 via-white/20 to-[#13C2F3]/50"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => {
              const isActive = item.step === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(item.step)}
                  aria-pressed={isActive}
                  className="relative text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`relative z-10 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border font-mono text-[14px] font-medium tabular-nums transition-colors duration-200 ${
                        isActive
                          ? 'bg-[#D6B46A] border-[#D6B46A] text-[#091426]'
                          : 'bg-[#091426] border-white/20 text-[#E9EDF3] group-hover:border-[#D6B46A]/70'
                      }`}
                    >
                      {item.step}
                    </span>
                  </div>

                  <div
                    className={`mt-5 rounded-lg border p-6 transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#091426] border-[#D6B46A]/55'
                        : 'bg-[#091426]/45 border-white/10 group-hover:border-white/25'
                    }`}
                  >
                    <h3 className="font-display text-[20px] font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#E9EDF3]/75">
                      {item.summary}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused phase breakdown */}
        <div
          className="mt-8 rounded-xl border border-white/10 bg-[#091426]/80 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          aria-live="polite"
        >
          <div className="lg:max-w-sm">
            <p className="font-mono text-[12.5px] tabular-nums text-[#D6B46A]">
              Phase {selected.step} — {selected.title}
            </p>
            <p className="mt-2 font-display text-[20px] font-semibold text-white leading-snug">
              What happens during {selected.title}
            </p>
          </div>
          <ul className="flex-1 grid grid-cols-1 md:grid-cols-3 gap-5">
            {selected.details.map((detail, idx) => (
              <li
                key={detail}
                className="text-[14px] leading-[1.6] text-[#E9EDF3]/82 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-white/10 md:pl-5"
              >
                <span className="font-mono text-[11.5px] text-[#E9EDF3]/45 block mb-1.5">
                  0{idx + 1}
                </span>
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
