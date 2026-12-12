import React from 'react'

// ── Inline SVG icons (no emoji) ──
const IconSettings = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="3" strokeWidth="2" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 11-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 11-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 11-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 110-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 112.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 114 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 112.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 110 4h-.09a1.65 1.65 0 00-1.51 1z" />
  </svg>
)
const IconSearch = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="11" cy="11" r="7" strokeWidth="2" />
    <path strokeLinecap="round" strokeWidth="2" d="M20 20l-3.5-3.5" />
  </svg>
)
const IconPin = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a2 2 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)
const IconDoc = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h10M7 16h6M5 3h14a1 1 0 011 1v16a1 1 0 01-1 1H5a1 1 0 01-1-1V4a1 1 0 011-1z" />
  </svg>
)
const IconTarget = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="9" strokeWidth="2" />
    <circle cx="12" cy="12" r="4" strokeWidth="2" />
    <path strokeLinecap="round" strokeWidth="2" d="M12 3v3M12 18v3M3 12h3M18 12h3" />
  </svg>
)

const Blog = () => {
  const featured = {
    title: 'The Complete Guide to Technical SEO in 2025',
    excerpt:
      'Everything you need to know about crawling, indexing, site speed, and structured data — explained without the jargon. A practical playbook for making your site search-engine friendly from the ground up.',
    category: 'SEO',
    readTime: '12 min read',
    date: 'Mar 14, 2025',
    author: 'Sarah Mitchell',
    initials: 'SM',
    bg: 'bg-[#E0F5FE]',
    accent: 'text-[#0077A8]',
    icon: <IconSettings />,
    href: '/blog/technical-seo-guide-2025',
  }

  const posts = [
    {
      title: 'How to Build a Keyword Strategy That Actually Works',
      excerpt:
        "Stop chasing high-volume keywords nobody converts on. Here's a framework for finding terms your ideal customers actually search.",
      category: 'SEO',
      readTime: '8 min read',
      date: 'Mar 10, 2025',
      author: 'James Okonkwo',
      initials: 'JO',
      bg: 'bg-[#FFF0E0]',
      accent: 'text-[#C25E00]',
      icon: <IconSearch />,
      href: '/blog/keyword-strategy',
    },
    {
      title: 'Local SEO Checklist: 15 Things to Fix This Month',
      excerpt:
        'From Google Business Profile to local citations — a step-by-step checklist to dominate local search in your city.',
      category: 'Local SEO',
      readTime: '6 min read',
      date: 'Mar 6, 2025',
      author: 'Priya Sharma',
      initials: 'PS',
      bg: 'bg-[#DCFCE7]',
      accent: 'text-[#126B3C]',
      icon: <IconPin />,
      href: '/blog/local-seo-checklist',
    },
    {
      title: "Why Your Content Isn't Ranking (And How to Fix It)",
      excerpt:
        "You've published 50 blog posts and nothing ranks. Here are the 7 most common reasons — and the fixes that actually move the needle.",
      category: 'Content',
      readTime: '9 min read',
      date: 'Mar 2, 2025',
      author: 'Marcus Chen',
      initials: 'MC',
      bg: 'bg-[#EDE9FE]',
      accent: 'text-[#5847B8]',
      icon: <IconDoc />,
      href: '/blog/content-not-ranking',
    },
    {
      title: 'Google Ads vs. SEO: Where Should You Invest First?',
      excerpt:
        'A data-backed breakdown of when to prioritize paid search, when to invest in organic, and how to make them work together.',
      category: 'PPC',
      readTime: '7 min read',
      date: 'Feb 26, 2025',
      author: 'Elena Rossi',
      initials: 'ER',
      bg: 'bg-[#FCE7F3]',
      accent: 'text-[#A3144C]',
      icon: <IconTarget />,
      href: '/blog/google-ads-vs-seo',
    },
  ]

  return (
    <section
      aria-labelledby="blog-heading"
      className="bg-[#F8FAFC] py-12 sm:py-20 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* ══════════ HEADING ══════════ */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 bg-[#EDE9FE] text-[#6D5BD0] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#6D5BD0]" />
            Insights &amp; Resources
          </span>

          <h2
            id="blog-heading"
            className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-5 leading-tight break-words"
          >
            From Our Blog
            <span className="block text-[#6D5BD0]">Learn. Apply. Grow.</span>
          </h2>

          <p className="text-[#475569] mt-4 text-sm md:text-base leading-7">
            Practical SEO and marketing insights — written by practitioners,
            for business owners and marketers who want results.
          </p>
        </div>

        {/* ══════════ FEATURED POST ══════════ */}
        <a
          href={featured.href}
          className={`group relative block ${featured.bg} border border-black/5 rounded-[2rem] rounded-tl-[4rem] p-6 sm:p-8 lg:p-10 mb-6 overflow-hidden hover:-translate-y-1 active:scale-[0.995] transition-transform duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2`}
        >
          <div aria-hidden="true" className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-white/40 group-hover:scale-125 transition-transform duration-500" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">

            <div className="lg:col-span-8">
              {/* Category + mobile icon */}
              <div className="flex items-center gap-2 flex-wrap">
                <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 ${featured.accent}`}>
                  {featured.category}
                </span>
                <span className="text-xs text-[#475569] font-medium">Featured</span>
              </div>

              {/* Title */}
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F2942] mt-4 leading-tight group-hover:text-[#0077A8] transition-colors line-clamp-2">
                {featured.title}
              </h3>

              {/* Excerpt */}
              <p className="text-sm sm:text-base text-[#475569] leading-7 mt-4 max-w-2xl line-clamp-2">
                {featured.excerpt}
              </p>

              {/* Meta row */}
              <div className="flex items-center flex-wrap gap-4 mt-6">
                <div className="flex items-center gap-2.5">
                  <div
                    aria-hidden="true"
                    className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-xs font-black text-[#0F2942] shadow-sm"
                  >
                    {featured.initials}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0F2942]">{featured.author}</p>
                    <p className="text-[11px] text-[#475569]">{featured.date}</p>
                  </div>
                </div>

                <span aria-hidden="true" className="hidden sm:block w-px h-8 bg-[#0F2942]/10" />
                <span className="text-xs font-semibold text-[#475569]">{featured.readTime}</span>

                <span className="ml-auto inline-flex items-center gap-2 text-sm font-bold text-[#0F2942] group-hover:text-[#0077A8] transition-colors">
                  Read Article
                  <span aria-hidden="true" className="text-lg group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </div>
            </div>

            {/* Desktop icon block */}
            <div aria-hidden="true" className="hidden lg:flex lg:col-span-4 items-center justify-center">
              <div className={`relative w-40 h-40 rounded-[2rem] rounded-tl-[3.5rem] bg-white/70 flex items-center justify-center text-[#0F2942] group-hover:rotate-6 group-hover:scale-105 transition-all duration-500`}>
                <span className="scale-[2.5]">{featured.icon}</span>
              </div>
            </div>

          </div>
        </a>

        {/* ══════════ POSTS — mobile carousel / desktop grid ══════════ */}
        <div
          role="list"
          aria-label="Recent articles"
          className="
            grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch
            max-sm:flex max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:snap-x
            max-sm:-mx-6 max-sm:px-6 max-sm:pb-2 max-sm:scrollbar-hide
          "
        >
          {posts.map((post) => (
            <a
              key={post.title}
              href={post.href}
              role="listitem"
              className={`
                group relative ${post.bg} border border-black/5
                rounded-2xl rounded-tl-[2.5rem] p-5 overflow-hidden
                hover:-translate-y-2 active:scale-[0.99]
                transition-transform duration-300 flex flex-col h-full
                focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2
                max-sm:snap-start max-sm:shrink-0 max-sm:w-[85%]
              `}
            >
              <div aria-hidden="true" className="absolute -right-12 -top-12 w-36 h-36 rounded-full bg-white/40 group-hover:scale-125 transition-transform duration-500" />

              {/* Category + icon */}
              <div className="relative flex items-start justify-between gap-2">
                <span className={`inline-flex items-center text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white/80 ${post.accent}`}>
                  {post.category}
                </span>
                <div className={`w-9 h-9 rounded-xl bg-white flex items-center justify-center ${post.accent} shadow-sm group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}>
                  {post.icon}
                </div>
              </div>

              {/* Title */}
              <h3 className="relative text-base font-extrabold text-[#0F2942] mt-4 leading-snug group-hover:text-[#0077A8] transition-colors line-clamp-2">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="relative text-xs text-[#475569] leading-6 mt-2 flex-1 line-clamp-3">
                {post.excerpt}
              </p>

              {/* Footer */}
              <div className="relative flex items-center justify-between gap-2 mt-5 pt-3 border-t border-[#0F2942]/10">
                <div className="flex items-center gap-2 min-w-0">
                  <div
                    aria-hidden="true"
                    className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[10px] font-black text-[#0F2942] shrink-0"
                  >
                    {post.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold text-[#0F2942] truncate">{post.author}</p>
                    <p className="text-[10px] text-[#475569] truncate">
                      {post.date} · {post.readTime}
                    </p>
                  </div>
                </div>

                <span aria-hidden="true" className="text-[#0F2942] group-hover:translate-x-1 transition-transform duration-300 text-base shrink-0">
                  →
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Mobile swipe hint */}
        <p className="sm:hidden text-center text-[11px] font-medium text-[#475569] mt-3">
          Swipe to read more articles →
        </p>

        {/* ══════════ BOTTOM CTA ══════════ */}
        <div className="text-center mt-10 sm:mt-14">
          <a
            href="/blog"
            className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#0F2942] hover:bg-[#FF7A00] text-white px-8 py-4 rounded-xl text-sm font-bold transition-colors duration-300 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2"
          >
            View All Articles
            <span aria-hidden="true" className="text-lg group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>

      </div>
    </section>
  )
}

export default Blog