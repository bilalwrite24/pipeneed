import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { WORKFLOW_STAGES } from '../data/siteData';

export function SolutionsWorkflow() {
  const [selectedId, setSelectedId] = useState<string>(WORKFLOW_STAGES[0].id);
  const activeStage = WORKFLOW_STAGES.find((s) => s.id === selectedId) || WORKFLOW_STAGES[0];
  const activeIndex = WORKFLOW_STAGES.findIndex((s) => s.id === selectedId);

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % WORKFLOW_STAGES.length;
    setSelectedId(WORKFLOW_STAGES[nextIdx].id);
  };

  return (
    <section id="solutions" className="py-20 lg:py-28 bg-[#091426] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[540px] w-[780px] rounded-full bg-[#1B84E1]/8 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#D6B46A] mb-3">Connected GTM System</p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
              One Connected System. Smarter B2B Growth.
            </h2>
          </div>
          <p className="text-[15.5px] leading-[1.65] text-[#E9EDF3]/75 max-w-[44ch]">
            Every stage feeds clean structured context into the next — pairing AI speed with
            human review before prospects ever enter active outreach.
          </p>
        </div>

        {/* Interactive horizontal pipeline selector */}
        <div
          role="tablist"
          aria-label="GTM engineering workflow stages"
          className="mt-12 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
        >
          {WORKFLOW_STAGES.map((stage, idx) => {
            const isActive = stage.id === selectedId;
            return (
              <button
                key={stage.id}
                type="button"
                role="tab"
                id={`tab-${stage.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${stage.id}`}
                onClick={() => setSelectedId(stage.id)}
                className={`relative text-left rounded-lg border px-3.5 py-3.5 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] ${
                  isActive
                    ? 'bg-[#142544] border-[#D6B46A] text-white'
                    : 'bg-[#101D35]/70 border-white/10 text-[#E9EDF3]/72 hover:border-white/25 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[11.5px] tabular-nums ${
                      isActive ? 'text-[#D6B46A]' : 'text-[#E9EDF3]/45'
                    }`}
                  >
                    {stage.step}
                  </span>
                  {idx < WORKFLOW_STAGES.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className={`hidden lg:block h-3.5 w-3.5 ${
                        isActive ? 'text-[#D6B46A]' : 'text-white/20'
                      }`}
                    />
                  )}
                </div>
                <span className="mt-2 block font-display text-[13.5px] font-semibold leading-tight">
                  {stage.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active stage detail panel */}
        <div
          id={`panel-${activeStage.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeStage.id}`}
          className="mt-6 rounded-xl border border-white/12 bg-[#101D35]/90 p-6 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 text-[13px] text-[#D6B46A]">
                <span className="font-mono tabular-nums">Stage {activeStage.step} of 07</span>
                <span aria-hidden="true" className="text-white/25">·</span>
                <span className="text-[#E9EDF3]/70">PIPENEED Architecture</span>
              </div>
              <h3 className="mt-3 font-display text-[26px] sm:text-[30px] font-semibold text-white leading-tight">
                {activeStage.title}
              </h3>
              <p className="mt-4 text-[15.5px] leading-[1.68] text-[#E9EDF3]/80">
                {activeStage.description}
              </p>

              <button
                type="button"
                onClick={handleNext}
                className="mt-7 inline-flex items-center gap-2 text-[14px] font-medium text-[#D6B46A] hover:text-[#F0DDB0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-sm"
              >
                Next stage:{' '}
                {WORKFLOW_STAGES[(activeIndex + 1) % WORKFLOW_STAGES.length].shortLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 lg:border-l lg:border-white/10 lg:pl-10">
              <div className="pb-5 border-b border-white/[0.08]">
                <p className="text-[12.5px] font-medium text-[#E9EDF3]/55">Inputs</p>
                <p className="mt-2 text-[15px] leading-[1.55] text-white">
                  {activeStage.inputs}
                </p>
              </div>
              <div className="pb-5 border-b border-white/[0.08]">
                <p className="text-[12.5px] font-medium text-[#13C2F3]/90">AI-Assisted Layer</p>
                <p className="mt-2 text-[15px] leading-[1.55] text-white">
                  {activeStage.aiRole}
                </p>
              </div>
              <div className="pb-5 border-b border-white/[0.08] sm:pb-0 sm:border-b-0">
                <p className="text-[12.5px] font-medium text-[#D6B46A]">Human Review Gate</p>
                <p className="mt-2 text-[15px] leading-[1.55] text-white flex items-start gap-2">
                  <Check className="h-4 w-4 text-[#D6B46A] shrink-0 mt-1" aria-hidden="true" />
                  <span>{activeStage.humanCheck}</span>
                </p>
              </div>
              <div>
                <p className="text-[12.5px] font-medium text-[#E9EDF3]/55">Operational Output</p>
                <p className="mt-2 text-[15px] leading-[1.55] text-white font-medium">
                  {activeStage.output}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
