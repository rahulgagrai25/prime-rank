import React from 'react'

type Tool = {
  name: string
  category: 'SEO' | 'Marketing' | 'Sales' | 'Analytics'
  monogram: string
  bg: string
  accent: string
}

const Technology = () => {
  // ── Only 8 main tools (2 per category) ──
  const tools: Tool[] = [
    // SEO
    { name: 'Ahrefs',               category: 'SEO',       monogram: 'Ah', bg: 'bg-[#E0F5FE]', accent: 'text-[#0077A8]' },
    { name: 'Google Search Console',category: 'SEO',       monogram: 'GS', bg: 'bg-[#E0F5FE]', accent: 'text-[#0077A8]' },
    // Marketing
    { name: 'Google Ads',           category: 'Marketing', monogram: 'GA', bg: 'bg-[#FFF0E0]', accent: 'text-[#C25E00]' },
    { name: 'HubSpot',              category: 'Marketing', monogram: 'HS', bg: 'bg-[#FFF0E0]', accent: 'text-[#C25E00]' },
    // Sales
    { name: 'Salesforce',           category: 'Sales',     monogram: 'SF', bg: 'bg-[#EDE9FE]', accent: 'text-[#5847B8]' },
    { name: 'Calendly',             category: 'Sales',     monogram: 'Ca', bg: 'bg-[#EDE9FE]', accent: 'text-[#5847B8]' },
    // Analytics
    { name: 'Google Analytics 4',   category: 'Analytics', monogram: 'GA4',bg: 'bg-[#DCFCE7]', accent: 'text-[#126B3C]' },
    { name: 'Looker Studio',        category: 'Analytics', monogram: 'LS', bg: 'bg-[#DCFCE7]', accent: 'text-[#126B3C]' },
  ]

  return (
    <section
      aria-labelledby="tech-heading"
      className="bg-[#F8FAFC] py-12 sm:py-20 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Heading ── */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 bg-[#EDE9FE] text-[#6D5BD0] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#6D5BD0]" />
            Our Stack
          </span>

          <h2
            id="tech-heading"
            className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-5 leading-tight break-words"
          >
            Technologies We Use
            <span className="block text-[#6D5BD0]">To Grow Your Business.</span>
          </h2>

          <p className="text-[#475569] mt-4 text-sm md:text-base leading-7">
            Industry-leading tools across SEO, marketing, sales, and analytics —
            chosen for accuracy, speed, and measurable impact.
          </p>
        </div>

        {/* ── Tools Grid ── */}
        <ul
          role="list"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {tools.map((tool) => (
            <li key={tool.name}>
              <div
                className={`group relative ${tool.bg} border border-black/5 rounded-2xl rounded-tl-[1.75rem] px-5 py-6 sm:px-6 sm:py-7 flex items-center gap-4 overflow-hidden transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98]`}
              >
                {/* decorative circle */}
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-white/40 group-hover:scale-125 transition-transform duration-500"
                />

                {/* Monogram tile */}
                <div
                  aria-hidden="true"
                  className="relative shrink-0 w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-white flex items-center justify-center text-sm sm:text-base font-black text-[#0F2942] shadow-sm group-hover:rotate-6 group-hover:scale-110 transition-all duration-300"
                >
                  {tool.monogram}
                </div>

                {/* Text */}
                <div className="relative min-w-0 leading-tight">
                  <h3 className="text-base sm:text-lg font-extrabold text-[#0F2942] leading-snug truncate">
                    {tool.name}
                  </h3>
                  <p className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-1.5 truncate ${tool.accent}`}>
                    {tool.category}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* ── CTA ── */}
        <div className="text-center mt-10 sm:mt-12">
          <a
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#00A8E8] hover:bg-[#008FC7] text-white px-8 py-4 rounded-xl text-sm font-bold transition-colors duration-300 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
          >
            Talk to Our Team
            <span aria-hidden="true" className="text-lg group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
          <p className="mt-3 text-xs text-[#475569]">
            Don&apos;t see your tool?{' '}
            <a href="/contact" className="font-semibold text-[#0F2942] underline underline-offset-2 hover:text-[#00A8E8] transition-colors">
              We integrate with your stack
            </a>
          </p>
        </div>

      </div>
    </section>
  )
}

export default Technology