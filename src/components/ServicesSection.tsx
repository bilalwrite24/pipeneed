import { useEffect, useRef, useState } from 'react';
import {
  Users,
  BrainCircuit,
  Cpu,
  Send,
  SlidersHorizontal,
  BarChart3,
  ArrowUpRight,
  Check,
  X,
  ArrowRight,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';

interface ServicesSectionProps {
  onSelectServiceForInquiry: (serviceTitle: string) => void;
}

function renderServiceIcon(iconKey: ServiceItem['iconKey']) {
  const cls = 'h-5 w-5 text-[#D6B46A]';
  switch (iconKey) {
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'send':
      return <Send className={cls} aria-hidden="true" />;
    case 'sliders':
      return <SlidersHorizontal className={cls} aria-hidden="true" />;
    case 'barChart':
    default:
      return <BarChart3 className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection({ onSelectServiceForInquiry }: ServicesSectionProps) {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeService) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeService]);

  const handleInquire = (serviceTitle: string) => {
    setActiveService(null);
    onSelectServiceForInquiry(serviceTitle);
  };

  return (
    <section
      id="services"
      className="py-20 lg:py-28 bg-[#101D35] border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium text-[#D6B46A] mb-3">Core Services</p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
              Engineered Capabilities for Modern B2B Teams.
            </h2>
          </div>
          <p className="text-[15.5px] leading-[1.65] text-[#E9EDF3]/75 max-w-[44ch]">
            Select any capability below to inspect deliverables, ideal engagement scope, and how
            it connects into your existing sales operations.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col rounded-xl border border-white/10 bg-[#091426]/75 p-7 transition-all duration-200 hover:border-[#D6B46A]/50 hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-[#142544] border border-white/10">
                  {renderServiceIcon(service.iconKey)}
                </span>
                <span className="font-mono text-[12.5px] tabular-nums text-[#E9EDF3]/45">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-6 font-display text-[20px] font-semibold leading-snug text-white">
                {service.title}
              </h3>

              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#E9EDF3]/74">
                {service.shortDescription}
              </p>

              <ul className="mt-6 pt-5 border-t border-white/[0.08] space-y-2.5 flex-1">
                {service.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-[#E9EDF3]/82"
                  >
                    <Check
                      className="h-4 w-4 text-[#D6B46A]/85 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#D6B46A] hover:text-[#F0DDB0] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-sm"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onSelectServiceForInquiry(service.title)}
                  className="text-[13px] font-medium text-[#E9EDF3]/65 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-sm"
                >
                  Inquire
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible native modal dialog for service details */}
      <dialog
        ref={dialogRef}
        onClose={() => setActiveService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveService(null);
        }}
        aria-labelledby="service-modal-title"
        className="m-auto w-[calc(100%-2rem)] max-w-2xl rounded-xl border border-white/15 bg-[#0E1B33] p-0 text-white shadow-2xl"
      >
        {activeService && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div>
                <p className="text-[12.5px] font-medium text-[#D6B46A]">
                  Service {activeService.number}
                  <span aria-hidden="true" className="mx-2 text-white/25">·</span>
                  <span className="text-[#E9EDF3]/65">PIPENEED Capability</span>
                </p>
                <h3
                  id="service-modal-title"
                  className="mt-2 font-display text-[24px] sm:text-[26px] font-semibold text-white"
                >
                  {activeService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-[#E9EDF3]/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-5 text-[15.5px] leading-[1.68] text-[#E9EDF3]/82">
              {activeService.fullDescription}
            </p>

            <div className="mt-6">
              <h4 className="font-display text-[15px] font-semibold text-white">
                Key Deliverables
              </h4>
              <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {activeService.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-[14px] text-[#E9EDF3]/82"
                  >
                    <Check
                      className="h-4 w-4 text-[#D6B46A] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-5 text-[13.5px]">
              <div>
                <p className="text-[#E9EDF3]/55 font-medium">Ideal For</p>
                <p className="mt-1.5 text-[#E9EDF3]/88 leading-[1.55]">
                  {activeService.idealFor}
                </p>
              </div>
              <div>
                <p className="text-[#E9EDF3]/55 font-medium">Engagement Note</p>
                <p className="mt-1.5 text-[#E9EDF3]/88 leading-[1.55]">
                  {activeService.engagementNote}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className="px-4 py-2.5 text-[14px] font-medium text-[#E9EDF3]/80 hover:text-white border border-white/15 rounded-md transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleInquire(activeService.title)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-semibold text-[#091426] bg-gradient-to-r from-[#F0DDB0] via-[#D6B46A] to-[#C29B48] hover:brightness-105 rounded-md transition-all cursor-pointer"
              >
                Inquire About This Service
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
