import React from 'react'

const Hero = () => {
  const words = ['More Customers.', 'Better Rankings.', 'Real Growth.']

  const trustCards = [
    {
      title: 'Google Ad Partner',
      subtitle: '4.7 Rating',
      type: 'google',
      accent: 'text-[#4285F4]',
    },
    {
      title: 'Meta Ad Partner',
      subtitle: '4.5 Rating',
      image: 'https://www.globalwebify.com/meta-icon.svg',
      type: 'image',
      accent: 'text-[#1877F2]',
    },
    {
      title: 'ISO Certified',
      subtitle: 'ISO 9001:2015',
      image: 'https://www.globalwebify.com/_next/image?url=%2Fiso.png&w=96&q=75',
      type: 'image',
      accent: 'text-[#6D5BD0]',
    },
    {
      title: 'AI Powered',
      subtitle: 'Intelligent Solutions',
      image: 'https://www.globalwebify.com/_next/image?url=%2Fartificial-intelligence.png&w=96&q=75',
      type: 'image',
      accent: 'text-[#16834A]',
    },
    {
      title: 'Toll Free Number',
      subtitle: '1800-890-5489',
      type: 'phone',
      accent: 'text-[#BE185D]',
    },
  ]

  return (
    <section
      aria-label="Hero — Prime Rank SEO services"
      className="relative bg-[#F8FAFC] overflow-hidden"
    >
      {/* Static server-rendered styles for the word cycle animation */}
      <style>{`
        @keyframes heroWordCycle {
          0%, 14%   { content: "More Customers."; }
          16.66%, 30.66% { content: "More Customers."; }
          33.33%, 47.33% { content: "Better Rankings."; }
          50%, 64% { content: "Better Rankings."; }
          66.66%, 80.66% { content: "Real Growth."; }
          83.33%, 97.33% { content: "Real Growth."; }
        }
        .hero-word::after {
          content: "More Customers.";
        }
        @media (prefers-reduced-motion: no-preference) {
          .hero-word::after {
            animation: heroWordCycle 12s steps(1) infinite;
          }
        }
        @keyframes heroCaret {
          0%, 49% { opacity: 1; }
          50%, 100% { opacity: 0; }
        }
        .hero-caret {
          animation: heroCaret 1s steps(1) infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-caret { animation: none; }
        }
      `}</style>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-10 pt-10 sm:pt-16 lg:pt-24 pb-10 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
          {/* ══════════ LEFT CONTENT ══════════ */}
          <div>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-[#E0F5FE] text-[#008FC7] px-3.5 py-1.5 rounded-full text-xs font-semibold mb-4 sm:mb-6 border border-[#00A8E8]/15">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00A8E8] animate-pulse" />
              SEO That Drives Real Growth
            </div>

            {/* Heading */}
            <h1 className="text-[1.75rem] leading-[1.15] sm:text-4xl lg:text-5xl font-extrabold text-[#0F2942] tracking-tight">
              Turn Searches Into
              <span className="text-[#00A8E8]"> Customers.</span>
              <br />

              Grow Your Business

              <span className="block text-[#FF7A00] mt-2 h-[1.4em] overflow-hidden">
                <span className="swipe-words">
                  <span>More Customers.</span>
                  <span>Better Rankings.</span>
                  <span>Real Growth.</span>
                  <span>More Customers.</span>
                </span>
              </span>
            </h1>

            {/* Description */}
            <p className="text-[#64748B] text-sm lg:text-base leading-6 sm:leading-7 mt-4 sm:mt-6 max-w-lg">
              Stop being invisible on Google. We help businesses improve search
              rankings, attract quality traffic and turn visitors into paying
              customers.
            </p>

            {/* ── CTAs ── */}
            <div className="mt-6 sm:mt-8 space-y-3 sm:space-y-0 sm:flex sm:items-center sm:gap-3">
              <a
                href="#contact"
                className="group flex sm:inline-flex justify-center items-center gap-2.5 w-full sm:w-auto bg-[#FF7A00] hover:bg-[#E66E00] active:scale-[0.98] text-white px-7 py-3.5 sm:py-4 rounded-xl text-sm font-bold transition-all duration-300 shadow-lg shadow-[#FF7A00]/25 hover:shadow-[#FF7A00]/40 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7A00]"
              >
                Get Free SEO Audit
                <span className="text-lg group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </a>

              <a
                href="#services"
                className="group inline-flex justify-center items-center gap-1.5 w-full sm:w-auto text-[#0F2942] hover:text-[#00A8E8] text-sm font-semibold py-2 sm:py-4 px-2 sm:px-6 sm:border sm:border-[#E2E8F0] sm:bg-white sm:hover:bg-[#F8FAFC] sm:rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
              >
                Explore Services
                <span className="text-lg group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>

            {/* Trust line */}
            <div className="flex items-center gap-2 mt-5 text-xs text-[#64748B]">
              <div className="flex -space-x-1.5">
                <span className="w-6 h-6 rounded-full bg-[#00A8E8] border-2 border-white" />
                <span className="w-6 h-6 rounded-full bg-[#FF7A00] border-2 border-white" />
                <span className="w-6 h-6 rounded-full bg-[#6D5BD0] border-2 border-white" />
              </div>
              <span>
                <strong className="text-[#0F2942]">120+ businesses</strong> trust us with their SEO
              </span>
            </div>
          </div>

          {/* ══════════ RIGHT SIDE ══════════ */}

          {/* MOBILE: compact stat strip */}
          <div className="lg:hidden">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-xl p-3 border border-[#E2E8F0] text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#008FC7]">
                  Traffic
                </p>
                <h3 className="text-lg font-extrabold text-[#0F2942] mt-0.5">
                  24.8k
                </h3>
                <p className="text-[10px] font-bold text-[#16834A] mt-0.5">
                  ↑ 32.8%
                </p>
              </div>
              <div className="bg-[#FFF0E0] rounded-xl p-3 border border-white/70 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#FF7A00]">
                  Keywords
                </p>
                <h3 className="text-lg font-extrabold text-[#0F2942] mt-0.5">
                  1,240
                </h3>
                <p className="text-[10px] font-bold text-[#FF7A00] mt-0.5">
                  ↑ Improving
                </p>
              </div>
              <div className="bg-[#EDE9FE] rounded-xl p-3 border border-white/70 text-center">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#6D5BD0]">
                  CVR
                </p>
                <h3 className="text-lg font-extrabold text-[#0F2942] mt-0.5">
                  4.8%
                </h3>
                <p className="text-[10px] font-bold text-[#6D5BD0] mt-0.5">
                  Growth
                </p>
              </div>
            </div>
          </div>

          {/* DESKTOP: full stat card stack */}
          <div className="relative hidden lg:block">
            <div className="relative bg-[#E0F5FE] rounded-[2rem] rounded-tl-[4rem] border border-white/70 p-7 sm:p-8 overflow-hidden">
              <div className="absolute -right-14 -top-14 w-44 h-44 rounded-full bg-white/40" />

              <div className="relative flex items-center justify-between mb-6">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#008FC7]">
                    Client Snapshot
                  </p>
                  <h2 className="text-2xl font-extrabold text-[#0F2942] mt-1">
                    Real Results
                  </h2>
                </div>
                <span className="bg-white text-[#008FC7] px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider">
                  SAMPLE
                </span>
              </div>

              <div className="relative bg-white rounded-2xl p-6 border border-[#00A8E8]/10">
                <p className="text-sm text-[#64748B]">Organic Traffic</p>
                <div className="flex items-end justify-between mt-2">
                  <h3 className="text-5xl font-extrabold text-[#0F2942] tracking-tight">
                    24,850
                  </h3>
                  <span className="text-xs font-bold text-[#16834A] bg-[#DCFCE7] px-3 py-1 rounded-full mb-2">
                    ↑ 32.8%
                  </span>
                </div>

                <div className="flex items-end gap-1.5 h-20 mt-6" aria-hidden="true">
                  {['35%', '50%', '42%', '65%', '55%', '75%', '62%', '90%', '78%', '100%', '85%', '95%'].map((height, i) => (
                    <div key={i} className="flex-1 bg-[#00A8E8]/10 rounded-t h-full flex items-end">
                      <div className="w-full bg-[#00A8E8] rounded-t" style={{ height }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="bg-[#FFF0E0] rounded-2xl rounded-tl-[2.5rem] p-5 border border-white/70 relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-white/40" />
                <div className="relative">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF7A00]">
                    Keywords
                  </p>
                  <h3 className="text-2xl font-extrabold text-[#0F2942] mt-2">1,240</h3>
                  <p className="text-[11px] text-[#FF7A00] mt-1 font-semibold">↑ Improving</p>
                </div>
              </div>

              <div className="bg-[#EDE9FE] rounded-2xl rounded-tl-[2.5rem] p-5 border border-white/70 relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-white/40" />
                <div className="relative">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6D5BD0]">
                    Conversions
                  </p>
                  <h3 className="text-2xl font-extrabold text-[#0F2942] mt-2">4.8%</h3>
                  <p className="text-[11px] text-[#6D5BD0] mt-1 font-semibold">Growth Focused</p>
                </div>
              </div>
            </div>

            {/* Floating visibility card */}
            <div className="absolute -right-4 -bottom-6 hidden lg:flex items-center gap-3 bg-white rounded-xl p-3.5 border border-[#E2E8F0] shadow-xl shadow-[#0F2942]/10">
              <div className="w-9 h-9 rounded-lg bg-[#DCFCE7] flex items-center justify-center">
                <svg className="w-5 h-5 text-[#16834A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <div>
                <p className="text-[10px] text-[#64748B] font-medium">Search Visibility</p>
                <p className="font-bold text-[#16834A] text-xs">Growing Upward ↗</p>
              </div>
            </div>
          </div>
        </div>

        {/* ══════════ TRUST CARDS ══════════ */}
        <div className="mt-10 sm:mt-16 lg:mt-24">
          <div className="text-center mb-5 sm:mb-9">
            <p className="text-[10px] sm:text-xs font-bold uppercase tracking-[2px] sm:tracking-[3px] text-[#64748B]">
              Trusted Expertise &amp; Technology
            </p>
          </div>

          {/* Mobile: horizontal swipe carousel — logo left, text right */}
          <div className="sm:hidden -mx-5 px-5 overflow-x-auto flex gap-3 snap-x snap-mandatory scrollbar-hide pb-1">
            {trustCards.map((card, index) => (
              <div
                key={index}
                className="snap-start shrink-0 w-[160px] bg-white border border-[#E2E8F0] rounded-xl p-3.5 flex items-center gap-3 min-h-[80px]"
              >
                {/* Logo — no box */}
                <div className="shrink-0 flex items-center justify-center">
                  {card.type === 'image' && (
                    <img src={card.image} alt={card.title} className="w-7 h-7 object-contain" />
                  )}
                  {card.type === 'google' && (
                    <span className="text-xl font-extrabold text-[#4285F4]">G</span>
                  )}
                  {card.type === 'phone' && (
                    <svg className="w-5 h-5 text-[#BE185D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  )}
                </div>
                {/* Text — heading then small subtitle */}
                <div className="text-left min-w-0">
                  <h3 className="text-xs font-bold text-[#0F2942] leading-tight truncate">{card.title}</h3>
                  <p className="text-[10px] text-[#64748B] mt-0.5 font-medium leading-tight truncate">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* sm+ : grid — logo left, text right, no logo box */}
          <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {trustCards.map((card, index) => (
              <div
                key={index}
                className="group bg-white border border-[#E2E8F0] rounded-2xl px-4 py-4 flex items-center gap-3 min-h-[88px] hover:border-[#0F2942]/15 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#0F2942]/5 transition-all duration-300"
              >
                {/* Logo — no box */}
                <div className="shrink-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  {card.type === 'image' && (
                    <img src={card.image} alt={card.title} className="w-8 h-8 object-contain" />
                  )}
                  {card.type === 'google' && (
                    <span className="text-2xl font-extrabold text-[#4285F4]">G</span>
                  )}
                  {card.type === 'phone' && (
                    <svg className="w-6 h-6 text-[#BE185D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  )}
                </div>
                {/* Text — heading then small subtitle */}
                <div className="text-left min-w-0">
                  <h3 className="text-sm font-bold text-[#0F2942] leading-snug">{card.title}</h3>
                  <p className="text-xs text-[#64748B] mt-0.5 font-medium leading-snug">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero