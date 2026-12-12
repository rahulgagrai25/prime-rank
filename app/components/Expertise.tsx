import React from 'react'

// ── Types ──
type ExpertiseItem = {
  icon: React.ReactNode
  title: string
  short: string
  description: string
  bg: string
  iconBg: string
  iconColor: string
}

type ExpertiseCardProps = {
  item: ExpertiseItem
  size?: 'normal' | 'large'
}

const icons = {
  technical: (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  onpage: (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  ),
  offpage: (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  ),
  local: (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  keyword: (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  ),
  analytics: (
    <svg className="w-6 h-6 sm:w-7 sm:h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  ),
}

const expertiseData: ExpertiseItem[] = [
  {
    icon: icons.technical,
    title: 'Technical SEO',
    short: 'Site speed, structure & crawlability.',
    description: 'Improve your website structure, speed, crawlability, and indexing to build a strong foundation for search engines.',
    bg: 'bg-[#E0F5FE]',
    iconBg: 'bg-[#0F2942]',
    iconColor: 'text-white',
  },
  {
    icon: icons.onpage,
    title: 'On-Page SEO',
    short: 'Content, meta tags & internal links.',
    description: 'Optimize your content, headings, meta tags, and internal links to make every page search-engine friendly.',
    bg: 'bg-[#FFF0E0]',
    iconBg: 'bg-[#FF7A00]',
    iconColor: 'text-white',
  },
  {
    icon: icons.offpage,
    title: 'Off-Page SEO',
    short: 'Authority via quality backlinks.',
    description: 'Build your website authority through quality backlinks, brand mentions, and strategic link-building.',
    bg: 'bg-[#EDE9FE]',
    iconBg: 'bg-[#6D5BD0]',
    iconColor: 'text-white',
  },
  {
    icon: icons.local,
    title: 'Local SEO',
    short: 'Rank in Maps & local search.',
    description: 'Get discovered by nearby customers and improve your visibility in Google Maps and local search results.',
    bg: 'bg-[#DCFCE7]',
    iconBg: 'bg-[#16834A]',
    iconColor: 'text-white',
  },
  {
    icon: icons.keyword,
    title: 'Keyword Research',
    short: 'Find terms your buyers search.',
    description: 'Discover valuable search terms your target audience uses and build a strategy around real search intent.',
    bg: 'bg-[#FCE7F3]',
    iconBg: 'bg-[#BE185D]',
    iconColor: 'text-white',
  },
  {
    icon: icons.analytics,
    title: 'SEO Analytics',
    short: 'Track rankings & conversions.',
    description: 'Track rankings, organic traffic, and conversions to understand performance and make smarter decisions.',
    bg: 'bg-[#FEF3C7]',
    iconBg: 'bg-[#B7791F]',
    iconColor: 'text-white',
  },
]

// ── Shared card markup (kept identical for row 1 and row 2) ──
const ExpertiseCard = ({ item, size = 'normal' }: ExpertiseCardProps) => {
  const isLarge = size === 'large'
  return (
    <div
      className={`${item.bg} group relative ${
        isLarge ? 'p-4 sm:p-6 md:p-7' : 'p-4 sm:p-6 md:p-7'
      } rounded-2xl sm:rounded-[2rem] sm:rounded-tl-[4rem] overflow-hidden border border-white/70 transition-all duration-500 sm:hover:-translate-y-3 sm:hover:shadow-[0_25px_50px_rgba(15,41,66,0.12)] flex flex-col h-full`}
    >
      <div
        aria-hidden="true"
        className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-white/30 sm:group-hover:scale-150 transition-transform duration-700"
      />

      <div
        className={`relative ${
          isLarge ? 'w-11 h-11 sm:w-14 sm:h-14' : 'w-11 h-11 sm:w-14 sm:h-14'
        } ${item.iconBg} ${item.iconColor} rounded-xl sm:rounded-2xl flex items-center justify-center shadow-lg motion-safe:sm:group-hover:rotate-6 sm:group-hover:scale-110 transition-all duration-500`}
      >
        {item.icon}
      </div>

      <div className="relative mt-4 sm:mt-6 flex-grow">
        <h3 className="text-sm sm:text-xl font-bold text-[#0F2942] leading-snug">
          {item.title}
        </h3>

        {/* Mobile: short description. sm+: full description */}
        <p className="text-xs sm:text-sm text-[#475569] leading-5 sm:leading-7 mt-2 sm:mt-3">
          <span className="sm:hidden">{item.short}</span>
          <span className="hidden sm:inline">{item.description}</span>
        </p>
      </div>

      <div className="relative flex items-center justify-between gap-2 mt-4 sm:mt-6 pt-3 sm:pt-4 border-t border-[#0F2942]/10">
        <a
          href="#contact"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#0F2942] hover:text-[#00A8E8] transition-colors duration-300 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2"
        >
          Explore
          <span className="text-base sm:text-lg group-hover:translate-x-1 transition-transform duration-300">
            →
          </span>
        </a>

        {/* Get Quote — desktop only */}
        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-1.5 bg-[#0F2942] hover:bg-[#FF7A00] active:scale-[0.98] text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F2942]"
        >
          Get Quote
          <span>↗</span>
        </a>
      </div>
    </div>
  )
}

const Expertise = () => {
  // ALWAYS 4 visible, ALWAYS 2 hidden. Never overlap.
  const primaryItems = expertiseData.slice(0, 4)
  const extraItems = expertiseData.slice(4)

  return (
    <section
      id="services"
      aria-label="Prime Rank SEO services"
      className="bg-[#F8FAFC] py-12 md:py-20 px-4 md:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-16">
          <span className="inline-flex items-center gap-2 bg-[#E0F5FE] text-[#008FC7] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
            What We Do Best
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-[#0F2942] mt-5 md:mt-6 leading-tight">
            Our SEO Expertise{' '}
            <span className="block text-[#00A8E8]">Built For Growth.</span>
          </h2>

          <p className="text-[#64748B] mt-4 md:mt-5 text-sm md:text-base leading-7">
            Data-driven SEO strategies that help your business get found,
            get chosen, and grow online.
          </p>
        </div>

        {/* CSS-only toggle state: hidden checkbox drives both the extra cards and the button */}
        <input
          type="checkbox"
          id="expertise-toggle"
          className="peer sr-only"
          aria-controls="expertise-extra"
        />

        {/* ── ROW 1: ALWAYS 4 CARDS ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {primaryItems.map((item) => (
            <ExpertiseCard key={item.title} item={item} size="large" />
          ))}
        </div>

        {/* ── ROW 2: CENTERED 2 CARDS (revealed via peer-checked) ── */}
        <div
          id="expertise-extra"
          className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 peer-checked:grid-rows-[1fr] peer-checked:opacity-100"
        >
          <div className="overflow-hidden min-h-0">
            <div className="grid grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-5 pt-3 sm:pt-5 lg:max-w-2xl lg:mx-auto">
              {extraItems.map((item) => (
                <ExpertiseCard key={item.title} item={item} size="large" />
              ))}
            </div>
          </div>
        </div>

        {/* Toggle button (label bound to the checkbox) */}
        <div className="mt-8 text-center">
          <label
            htmlFor="expertise-toggle"
            className="inline-flex cursor-pointer items-center gap-2 bg-white border border-[#E2E8F0] hover:border-[#0F2942]/20 hover:bg-[#F8FAFC] text-[#0F2942] px-6 py-3 rounded-xl text-sm font-bold active:scale-[0.98] transition-all focus-within:outline-none focus-within:ring-2 focus-within:ring-[#00A8E8] select-none"
          >
            <span className="peer-checked:hidden">View All {expertiseData.length} Services</span>
            <span className="hidden peer-checked:inline">Show Less</span>
            <span
              className={`text-base transition-transform duration-300 peer-checked:rotate-180`}
            >
              ↓
            </span>
          </label>
        </div>

        {/* Bottom CTA — desktop only */}
        <div className="hidden sm:flex justify-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-[#FF7A00] hover:bg-[#E66E00] active:scale-[0.98] text-white px-7 py-3.5 rounded-xl text-sm font-bold shadow-lg shadow-[#FF7A00]/25 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7A00]"
          >
            Get Free SEO Audit
            <span>↗</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Expertise