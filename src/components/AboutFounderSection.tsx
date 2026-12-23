import { useState } from 'react';
import { ArrowUpRight, Linkedin, User } from 'lucide-react';
import { CO_FOUNDER_PROFILE } from '../data/siteData';
import { SITE_CONFIG } from '../config/site';

export function AboutFounderSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-[#101D35] border-t border-white/[0.07] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-16 h-[440px] w-[440px] rounded-full bg-[#1B84E1]/12 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[360px] w-[360px] rounded-full bg-[#13C2F3]/8 blur-[110px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        {/* About PIPENEED Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5">
            <p className="text-[13px] font-medium text-[#D6B46A] mb-3">About PIPENEED</p>
            <h2 className="font-display text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.14] tracking-[-0.02em] text-white">
              Built for Thoughtful, Research-Led Growth.
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-[18px] sm:text-[19px] leading-[1.65] text-white font-normal">
              &ldquo;We combine B2B research, AI intelligence and thoughtful automation to help
              technology businesses build more effective and scalable sales pipelines.&rdquo;
            </p>
            <p className="mt-5 text-[15px] leading-[1.68] text-[#E9EDF3]/75 max-w-[62ch]">
              Operating across the USA, UK, Canada, Australia, and international B2B markets,
              PIPENEED approaches growth as an engineering discipline: clear target criteria,
              human-reviewed account intelligence, and systems designed for lasting relevance.
            </p>
          </div>
        </div>

        {/* Meet Our Co-Founder — Bilal Iqbal */}
        <div className="mt-16">
          <div className="mb-8">
            <p className="text-[13px] font-medium text-[#13C2F3] mb-2">Leadership</p>
            <h3 className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-white">
              Meet Our Co-Founder
            </h3>
          </div>

          <div className="rounded-2xl border border-[#1B84E1]/30 bg-gradient-to-br from-[#0B1830] via-[#0E1E3A] to-[#091426] p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Crisp proportional portrait frame suited to native resolution */}
              <div className="lg:col-span-4 flex flex-col items-center justify-center rounded-xl border border-[#1B84E1]/20 bg-[#091426]/65 px-6 py-8">
                <div className="relative w-full max-w-[232px] aspect-square overflow-hidden rounded-xl border-2 border-[#13C2F3]/35 bg-white shadow-xl shadow-black/35">
                  {!imgError ? (
                    <img
                      src={SITE_CONFIG.assets.founderPortrait}
                      alt="Bilal Iqbal, Co-Founder of PIPENEED"
                      className="h-full w-full object-cover object-top"
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-[#101D35] text-[#E9EDF3]/70 p-6">
                      <User className="h-12 w-12 text-[#13C2F3] mb-3" aria-hidden="true" />
                      <span className="font-display text-[15px] text-white text-center">
                        {CO_FOUNDER_PROFILE.name}
                      </span>
                    </div>
                  )}
                </div>
                <div className="mt-5 text-center">
                  <p className="text-[12.5px] font-medium text-[#E9EDF3]/75">
                    B2B Research · Sales Intelligence · GTM Strategy
                  </p>
                  <p className="mt-1 text-[12px] text-[#E9EDF3]/50">
                    Serving USA, UK, Canada, Australia &amp; global markets
                  </p>
                </div>
              </div>

              {/* Profile content */}
              <div className="lg:col-span-8 flex flex-col justify-between">
                <div>
                  <p className="text-[13.5px] font-medium text-[#13C2F3]">
                    {CO_FOUNDER_PROFILE.designation}
                  </p>
                  <h4 className="mt-2 font-display text-[32px] sm:text-[38px] font-semibold leading-tight tracking-[-0.02em] text-white">
                    {CO_FOUNDER_PROFILE.name}
                  </h4>

                  <p className="mt-5 text-[16px] leading-[1.72] text-[#E9EDF3]/84 max-w-[60ch]">
                    {CO_FOUNDER_PROFILE.bio}
                  </p>

                  <div className="mt-8 pt-6 border-t border-white/10">
                    <p className="text-[12.5px] font-medium text-[#E9EDF3]/58 mb-4">
                      Core Expertise
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                      {CO_FOUNDER_PROFILE.expertise.map((area) => (
                        <li
                          key={area}
                          className="flex items-center gap-2.5 text-[14.5px] text-white"
                        >
                          <span
                            aria-hidden="true"
                            className="h-px w-4 bg-gradient-to-r from-[#1B84E1] to-[#13C2F3] shrink-0"
                          />
                          <span>{area}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={CO_FOUNDER_PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-md bg-[#1B84E1] hover:bg-[#1674C9] text-white text-[14px] font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#13C2F3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091426]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    Connect on LinkedIn
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <span className="text-[13px] text-[#E9EDF3]/60">
                    {CO_FOUNDER_PROFILE.linkedinLabel}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
