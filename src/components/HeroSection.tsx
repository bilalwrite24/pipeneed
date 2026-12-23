import { useState } from 'react';
import { ArrowRight, ArrowDownRight } from 'lucide-react';
import { HERO_EDGES, HERO_NODES, type HeroNode } from '../data/siteData';
import { SITE_CONFIG } from '../config/site';

interface HeroSectionProps {
  onBookCall: () => void;
}

function getAccentColor(accent: HeroNode['accent']): string {
  switch (accent) {
    case 'cyan':
      return '#13C2F3';
    case 'blue':
      return '#3B9DF5';
    case 'gold':
    default:
      return '#D6B46A';
  }
}

export function HeroSection({ onBookCall }: HeroSectionProps) {
  const [activeNodeId, setActiveNodeId] = useState<string>('target-accounts');
  const activeNode = HERO_NODES.find((node) => node.id === activeNodeId) || HERO_NODES[2];

  const nodeMap = new Map(HERO_NODES.map((node) => [node.id, node]));

  return (
    <section
      id="home"
      className="relative pt-28 pb-20 lg:pt-36 lg:pb-24 overflow-hidden bg-[#091426]"
    >
      {/* Subtle architectural grid & ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-architectural-grid [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-[#1B84E1]/15 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[420px] w-[420px] rounded-full bg-[#D6B46A]/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1240px] px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <div className="lg:col-span-6 xl:col-span-6">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-medium tracking-[0.04em] text-[#D6B46A] mb-5">
              <span className="whitespace-nowrap">{SITE_CONFIG.tagline}</span>
              <span aria-hidden="true" className="hidden sm:inline text-white/30">·</span>
              <span className="text-[#E9EDF3]/75">{SITE_CONFIG.positioning}</span>
            </p>

            <h1 className="font-display text-[clamp(2.35rem,4.4vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-white">
              Turn Market Signals Into Your{' '}
              <span className="text-gold-gradient">Next Growth Engine.</span>
            </h1>

            <p className="mt-6 text-[16px] sm:text-[17px] leading-[1.68] text-[#E9EDF3]/82 max-w-[54ch]">
              We help B2B technology companies find the right prospects, understand buying
              signals and engineer smarter sales pipelines using AI-powered research,
              intelligence and automation.
            </p>

            <p className="mt-4 text-[14px] leading-[1.6] text-[#E9EDF3]/65 max-w-[52ch]">
              We engineer AI-powered growth systems that build your pipeline.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onBookCall}
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-semibold text-[#091426] bg-gradient-to-r from-[#F0DDB0] via-[#D6B46A] to-[#C29B48] hover:brightness-105 rounded-md transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D097] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091426]"
              >
                Book a Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#solutions"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-[14px] font-medium text-white border border-white/20 hover:border-[#D6B46A]/60 hover:bg-white/[0.04] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
              >
                Explore Our Solutions
                <ArrowDownRight className="h-4 w-4 text-[#D6B46A]" aria-hidden="true" />
              </a>
            </div>

            {/* Quiet geographic & audience line */}
            <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-[#E9EDF3]/68">
              <span className="font-medium text-[#E9EDF3]/90">Markets served</span>
              <span aria-hidden="true" className="text-white/25">/</span>
              <span>{SITE_CONFIG.targetMarkets.join(' · ')}</span>
            </div>
          </div>

          {/* Right interactive AI-powered GTM system visualization */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="surface-glass rounded-xl border border-white/12 p-5 sm:p-6 shadow-2xl shadow-black/30">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 pb-4 border-b border-white/[0.08]">
                <span className="font-display text-[15px] font-medium text-white">
                  Connected GTM System Architecture
                </span>
                <span className="text-[12px] text-[#E9EDF3]/60 whitespace-nowrap">
                  Select a node to inspect
                </span>
              </div>

              {/* Animated SVG network graph */}
              <div className="relative mt-4 w-full" data-testid="hero-gtm-network">
                <svg
                  viewBox="0 0 460 390"
                  className="w-full h-auto overflow-visible"
                  role="img"
                  aria-label="Interactive AI-powered GTM system connecting Market Research, AI Intelligence, Target Accounts, Sales Automation, and Pipeline Growth"
                >
                  <defs>
                    <linearGradient id="edgeGoldBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#13C2F3" stopOpacity="0.65" />
                      <stop offset="50%" stopColor="#3B9DF5" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#D6B46A" stopOpacity="0.75" />
                    </linearGradient>
                    <radialGradient id="coreHalo" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#D6B46A" stopOpacity="0.22" />
                      <stop offset="60%" stopColor="#1B84E1" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#091426" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Soft central halo */}
                  <circle cx="228" cy="204" r="148" fill="url(#coreHalo)" />

                  {/* Subtle orbit rings */}
                  <circle
                    cx="228"
                    cy="204"
                    r="116"
                    fill="none"
                    stroke="rgba(233,237,243,0.08)"
                    strokeWidth="1"
                    strokeDasharray="3 6"
                  />
                  <circle
                    cx="228"
                    cy="204"
                    r="168"
                    fill="none"
                    stroke="rgba(214,180,106,0.12)"
                    strokeWidth="1"
                  />

                  {/* Edges */}
                  {HERO_EDGES.map(([fromId, toId]) => {
                    const from = nodeMap.get(fromId);
                    const to = nodeMap.get(toId);
                    if (!from || !to) return null;
                    const isHighlighted = activeNodeId === fromId || activeNodeId === toId;
                    return (
                      <g key={`${fromId}-${toId}`}>
                        <line
                          x1={from.x}
                          y1={from.y}
                          x2={to.x}
                          y2={to.y}
                          stroke={isHighlighted ? 'url(#edgeGoldBlue)' : 'rgba(233,237,243,0.18)'}
                          strokeWidth={isHighlighted ? 2 : 1.25}
                        />
                        {isHighlighted && (
                          <line
                            x1={from.x}
                            y1={from.y}
                            x2={to.x}
                            y2={to.y}
                            stroke="#F0DDB0"
                            strokeWidth={2}
                            strokeDasharray="6 26"
                            strokeLinecap="round"
                            className="animate-dash-flow"
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {HERO_NODES.map((node) => {
                    const isActive = node.id === activeNodeId;
                    const accent = getAccentColor(node.accent);
                    const boxWidth = 148;
                    const boxHeight = 56;
                    return (
                      <g
                        key={node.id}
                        transform={`translate(${node.x}, ${node.y})`}
                        className="cursor-pointer"
                        onClick={() => setActiveNodeId(node.id)}
                        onMouseEnter={() => setActiveNodeId(node.id)}
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${node.label}`}
                        aria-pressed={isActive}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setActiveNodeId(node.id);
                          }
                        }}
                      >
                        {isActive && (
                          <rect
                            x={-boxWidth / 2 - 5}
                            y={-boxHeight / 2 - 5}
                            width={boxWidth + 10}
                            height={boxHeight + 10}
                            rx={12}
                            fill="none"
                            stroke={accent}
                            strokeOpacity={0.55}
                            strokeWidth={1.5}
                            className="animate-node-breath"
                          />
                        )}
                        <rect
                          x={-boxWidth / 2}
                          y={-boxHeight / 2}
                          width={boxWidth}
                          height={boxHeight}
                          rx={9}
                          fill={isActive ? '#162A4D' : '#0E1B33'}
                          stroke={isActive ? accent : 'rgba(233,237,243,0.18)'}
                          strokeWidth={isActive ? 1.5 : 1}
                        />
                        <text
                          x={0}
                          y={-4}
                          textAnchor="middle"
                          fill="#FFFFFF"
                          fontSize="12.5"
                          fontWeight="600"
                          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        >
                          {node.label}
                        </text>
                        <text
                          x={0}
                          y={14}
                          textAnchor="middle"
                          fill={isActive ? '#E9EDF3' : 'rgba(233,237,243,0.62)'}
                          fontSize="10.2"
                          style={{ fontFamily: 'DM Sans, sans-serif' }}
                        >
                          {node.shortDesc}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Active node detail readout */}
              <div
                className="mt-4 rounded-lg border border-white/10 bg-[#091426]/80 p-4 min-h-[108px]"
                aria-live="polite"
                data-testid="hero-node-readout"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 className="font-display text-[16px] font-semibold text-white">
                    {activeNode.label}
                  </h2>
                  <span className="text-[12px] text-[#D6B46A]">
                    Output: {activeNode.deliverable}
                  </span>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-[#E9EDF3]/78">
                  {activeNode.detail}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Focused B2B Sector Strip */}
        <div className="mt-16 pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-4 gap-x-6 text-[13.5px] text-[#E9EDF3]/72">
          {['B2B SaaS', 'AI Companies', 'Cybersecurity', 'IT Services', 'Software & Tech'].map(
            (sector) => (
              <div key={sector} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-px w-4 bg-[#D6B46A]/65 shrink-0" />
                <span className="whitespace-nowrap">{sector}</span>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
