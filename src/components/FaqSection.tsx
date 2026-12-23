import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-20 lg:py-28 bg-[#101D35] border-t border-white/[0.07]"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-4">
            <p className="text-[13px] font-medium text-[#D6B46A] mb-3">FAQ</p>
            <h2 className="font-display text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-[1.15] tracking-[-0.02em] text-white">
              Straight Answers Before We Start.
            </h2>
            <p className="mt-4 text-[15px] leading-[1.65] text-[#E9EDF3]/72">
              How we approach industries, custom AI research workflows, pilots, and honest
              commercial expectations.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-white/12">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id} className="border-b border-white/12">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${item.id}`}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A] rounded-sm"
                  >
                    <span className="font-display text-[17.5px] sm:text-[18.5px] font-medium text-white group-hover:text-[#F0DDB0] transition-colors">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 text-[#D6B46A] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-answer-${item.id}`}
                      className="pb-6 pr-8 text-[15px] leading-[1.7] text-[#E9EDF3]/80"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
