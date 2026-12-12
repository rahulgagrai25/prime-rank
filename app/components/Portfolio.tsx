import React from 'react'

const icons = {
  growth: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  ),
  design: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
  local: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  rocket: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  content: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  cart: (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  ),
}

const Portfolio = () => {
  const filters = ['All', 'SEO', 'Web Design', 'PPC', 'Content']

  const projects = [
    {
      title: 'E-Commerce Growth Engine',
      category: 'SEO',
      client: 'Nova Retail',
      industry: 'E-Commerce',
      resultValue: '+312%',
      resultLabel: 'Organic Traffic',
      whatWeDid: 'Technical SEO fixes + content overhaul that tripled organic traffic in 6 months.',
      href: '/case-studies/ecommerce-growth',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80&auto=format&fit=crop',
      alt: 'E-commerce dashboard showing traffic growth for Nova Retail',
      bg: 'bg-[#E0F5FE]',
      accent: 'text-[#008FC7]',
      accentBg: 'bg-[#00A8E8]',
      icon: icons.growth,
    },
    {
      title: 'SaaS Landing Revamp',
      category: 'Web Design',
      client: 'CloudPilot',
      industry: 'SaaS',
      resultValue: '2.4x',
      resultLabel: 'Conversion Rate',
      whatWeDid: 'Full landing page redesign with clearer value prop and stronger CTAs.',
      href: '/case-studies/saas-revamp',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format&fit=crop',
      alt: 'SaaS landing page redesign for CloudPilot',
      bg: 'bg-[#FFF0E0]',
      accent: 'text-[#FF7A00]',
      accentBg: 'bg-[#FF7A00]',
      icon: icons.design,
    },
    {
      title: 'Local Business Visibility',
      category: 'SEO',
      client: 'Brew & Co.',
      industry: 'Local Retail',
      resultValue: 'Top 3',
      resultLabel: 'Google Maps',
      whatWeDid: 'Local SEO + Google Business optimization to dominate nearby searches.',
      href: '/case-studies/local-visibility',
      image: 'https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&q=80&auto=format&fit=crop',
      alt: 'Local coffee shop storefront — Brew & Co local SEO case study',
      bg: 'bg-[#DCFCE7]',
      accent: 'text-[#16834A]',
      accentBg: 'bg-[#16834A]',
      icon: icons.local,
    },
    {
      title: 'Paid Ads Scale-Up',
      category: 'PPC',
      client: 'Peak Fitness',
      industry: 'Fitness',
      resultValue: '5.8x',
      resultLabel: 'ROAS',
      whatWeDid: 'Restructured Google & Meta ads to cut CPA and scale spend profitably.',
      href: '/case-studies/paid-ads',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format&fit=crop',
      alt: 'Analytics dashboard showing 5.8x ROAS for Peak Fitness',
      bg: 'bg-[#EDE9FE]',
      accent: 'text-[#6D5BD0]',
      accentBg: 'bg-[#6D5BD0]',
      icon: icons.rocket,
    },
    {
      title: 'Content Authority Build',
      category: 'Content',
      client: 'FinLearn',
      industry: 'Finance',
      resultValue: '120K',
      resultLabel: 'Monthly Readers',
      whatWeDid: 'Content strategy + SEO editorial calendar that built a 120K/mo audience.',
      href: '/case-studies/content-authority',
      image: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&q=80&auto=format&fit=crop',
      alt: 'Editorial desk with laptop — FinLearn content authority case study',
      bg: 'bg-[#FCE7F3]',
      accent: 'text-[#BE185D]',
      accentBg: 'bg-[#BE185D]',
      icon: icons.content,
    },
    {
      title: 'Marketplace SEO Overhaul',
      category: 'SEO',
      client: 'CartHub',
      industry: 'Marketplace',
      resultValue: '−48%',
      resultLabel: 'Bounce Rate',
      whatWeDid: 'Site architecture + category SEO that made browsing intuitive and sticky.',
      href: '/case-studies/marketplace-seo',
      image: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&q=80&auto=format&fit=crop',
      alt: 'Marketplace product grid — CartHub SEO overhaul case study',
      bg: 'bg-[#FEF3C7]',
      accent: 'text-[#B7791F]',
      accentBg: 'bg-[#B7791F]',
      icon: icons.cart,
    },
  ]

  const countFor = (f: string) =>
    f === 'All' ? projects.length : projects.filter((p) => p.category === f).length

  return (
    <section
      id="work"
      aria-label="Prime Rank case studies and portfolio"
      className="bg-[#F8FAFC] py-12 md:py-20 px-4 sm:px-6 lg:px-10"
    >
      {/*
        CSS-only filtering: hidden radio group drives which cards are visible
        and which tab is styled active. Fully server-rendered, no JS.
        Requires :has() support (all modern browsers) — Tailwind arbitrary
        variants handle this below.
      */}
      <style>{`
        #work:has(#pf-all:checked)    .pf-card { display: flex; }
        #work:has(#pf-SEO:checked)     .pf-card:not(.cat-seo) { display: none; }
        #work:has(#pf-WebDesign:checked) .pf-card:not(.cat-webdesign) { display: none; }
        #work:has(#pf-PPC:checked)     .pf-card:not(.cat-ppc) { display: none; }
        #work:has(#pf-Content:checked) .pf-card:not(.cat-content) { display: none; }

        /* Active tab styling via :has() */
        #work:has(#pf-all:checked)        label[for="pf-all"],
        #work:has(#pf-SEO:checked)        label[for="pf-SEO"],
        #work:has(#pf-WebDesign:checked)  label[for="pf-WebDesign"],
        #work:has(#pf-PPC:checked)        label[for="pf-PPC"],
        #work:has(#pf-Content:checked)    label[for="pf-Content"] {
          background-color: #0F2942;
          color: #fff;
          border-color: #0F2942;
        }
        #work:has(#pf-all:checked)        label[for="pf-all"] .pf-count,
        #work:has(#pf-SEO:checked)        label[for="pf-SEO"] .pf-count,
        #work:has(#pf-WebDesign:checked)  label[for="pf-WebDesign"] .pf-count,
        #work:has(#pf-PPC:checked)        label[for="pf-PPC"] .pf-count,
        #work:has(#pf-Content:checked)    label[for="pf-Content"] .pf-count {
          color: rgba(255,255,255,0.7);
        }
      `}</style>

      {/* Hidden radio group — the single source of filter state */}
      <input type="radio" name="pf-filter" id="pf-all" className="sr-only" defaultChecked />
      <input type="radio" name="pf-filter" id="pf-SEO" className="sr-only" />
      <input type="radio" name="pf-filter" id="pf-WebDesign" className="sr-only" />
      <input type="radio" name="pf-filter" id="pf-PPC" className="sr-only" />
      <input type="radio" name="pf-filter" id="pf-Content" className="sr-only" />

      <div className="max-w-7xl mx-auto">
        {/* ── Section Heading ── */}
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2 bg-[#E0F5FE] text-[#008FC7] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
            Our Work
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-4 md:mt-5 leading-tight">
            Results We've Delivered
            <span className="block text-[#00A8E8]">For Real Businesses.</span>
          </h2>

          <p className="text-[#64748B] mt-3 md:mt-4 text-sm md:text-base leading-7">
            Real projects. Real numbers. See how strategy, design, and data
            came together to move the metrics that matter.
          </p>
        </div>

        {/* ── Filter Tabs ── */}
        <div className="relative mb-8 md:mb-10">
          <div
            className="flex items-center gap-2 overflow-x-auto pb-1 px-1 snap-x scrollbar-hide md:justify-center md:flex-wrap md:overflow-visible"
            role="tablist"
            aria-label="Filter case studies by category"
          >
            {filters.map((f) => {
              const id =
                f === 'All' ? 'pf-all' : f === 'Web Design' ? 'pf-WebDesign' : `pf-${f}`
              return (
                <label
                  key={f}
                  htmlFor={id}
                  role="tab"
                  className="snap-start shrink-0 cursor-pointer px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-300 border bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#0F2942]/30 hover:text-[#0F2942] select-none focus-within:outline-none focus-within:ring-2 focus-within:ring-[#00A8E8] focus-within:ring-offset-2"
                >
                  {f}
                  <span className="pf-count ml-1.5 text-[10px] font-bold text-[#94A3B8]">
                    {countFor(f)}
                  </span>
                </label>
              )
            })}
          </div>
        </div>

        {/* ══════════ MOBILE: horizontal swipe carousel ══════════ */}
        <div className="md:hidden -mx-4 sm:-mx-6 px-4 sm:px-6">
          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2">
            {projects.map((project) => (
              <a
                key={project.title}
                href={project.href}
                className={`pf-card ${
                  project.category === 'SEO'
                    ? 'cat-seo'
                    : project.category === 'Web Design'
                    ? 'cat-webdesign'
                    : project.category === 'PPC'
                    ? 'cat-ppc'
                    : 'cat-content'
                } group relative bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden snap-start shrink-0 w-[82%] max-w-[310px] flex-col shadow-sm active:scale-[0.99] transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2`}
              >
                {/* Image */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0F2942]/5">
                  <img
                    src={project.image}
                    alt={project.alt}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className={`absolute top-3 left-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 ${project.accent}`}>
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-grow p-4">
                  <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                    {project.client} · {project.industry}
                  </p>
                  <h3 className="text-base font-extrabold text-[#0F2942] leading-snug mt-1">
                    {project.title}
                  </h3>
                  <div className="flex items-baseline gap-2 mt-3">
                    <span className={`text-2xl font-extrabold ${project.accent}`}>
                      {project.resultValue}
                    </span>
                    <span className="text-[11px] font-semibold text-[#64748B] leading-tight">
                      {project.resultLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#475569] leading-5 mt-2.5 line-clamp-2">
                    {project.whatWeDid}
                  </p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#F1F5F9]">
                    <span className="text-xs font-bold text-[#0F2942] group-active:text-[#00A8E8] transition-colors">
                      View Case Study
                    </span>
                    <span className={`text-base ${project.accent} group-hover:translate-x-0.5 transition-transform`}>
                      →
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
          <p className="text-center text-[11px] text-[#94A3B8] mt-2">
            Swipe to see more →
          </p>
        </div>

        {/* ══════════ DESKTOP: 3-column grid of clear cards ══════════ */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {projects.map((project) => (
            <a
              key={project.title}
              href={project.href}
              className={`pf-card ${
                project.category === 'SEO'
                  ? 'cat-seo'
                  : project.category === 'Web Design'
                  ? 'cat-webdesign'
                  : project.category === 'PPC'
                  ? 'cat-ppc'
                  : 'cat-content'
              } group relative bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden flex-col hover:border-[#0F2942]/20 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#0F2942]/5 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2`}
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-[#0F2942]/5">
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent" />
                <span className={`absolute top-3 left-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/95 ${project.accent}`}>
                  {project.category}
                </span>
              </div>

              <div className="flex flex-col flex-grow p-5">
                <p className="text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
                  {project.client} · {project.industry}
                </p>
                <h3 className="text-lg font-extrabold text-[#0F2942] leading-snug mt-1">
                  {project.title}
                </h3>
                <div className="flex items-baseline gap-2 mt-4">
                  <span className={`text-3xl font-extrabold tracking-tight ${project.accent}`}>
                    {project.resultValue}
                  </span>
                  <span className="text-xs font-semibold text-[#64748B] leading-tight">
                    {project.resultLabel}
                  </span>
                </div>
                <p className="text-sm text-[#475569] leading-6 mt-3 line-clamp-2">
                  {project.whatWeDid}
                </p>
                <div className="flex items-center justify-between mt-auto pt-4 mt-4 border-t border-[#F1F5F9]">
                  <span className="text-sm font-bold text-[#0F2942] group-hover:text-[#00A8E8] transition-colors">
                    View Case Study
                  </span>
                  <span className={`text-lg ${project.accent} group-hover:translate-x-1 transition-transform`}>
                    →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* ── View All CTA ── */}
        <div className="text-center mt-8 md:mt-12">
          <a
            href="/case-studies"
            className="group inline-flex items-center gap-2.5 bg-white border border-[#E2E8F0] hover:border-[#0F2942]/30 hover:bg-[#F8FAFC] text-[#0F2942] px-6 md:px-8 py-3.5 md:py-4 rounded-xl text-sm font-bold transition-colors duration-300 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2"
          >
            View All Case Studies
            <span className="text-lg group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Portfolio