import React from 'react'

// ── Inline SVG icons (no emoji) ──
const IconRocket = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
)
const IconTrend = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 19V5m0 14h16M8 15l3-3 3 2 5-6" />
  </svg>
)
const IconStar = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01L12 2z" />
  </svg>
)
const IconHeart = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
  </svg>
)

// ── Star row (a11y) ──
const StarRow = ({ rating = 5 }: { rating?: number }) => (
  <div
    role="img"
    aria-label={`Rated ${rating} out of 5`}
    className="flex items-center gap-0.5"
  >
    {Array.from({ length: 5 }).map((_, i) => (
      <span
        key={i}
        aria-hidden="true"
        className={i < rating ? 'text-[#FF7A00]' : 'text-[#E2E8F0]'}
      >
        <IconStar />
      </span>
    ))}
  </div>
)

const Review = () => {
  const results = [
    { value: '200+',  label: 'Projects Delivered', bg: 'bg-[#E0F5FE]', accent: 'text-[#0077A8]', icon: <IconRocket /> },
    { value: '312%',  label: 'Avg. Traffic Growth', bg: 'bg-[#FFF0E0]', accent: 'text-[#C25E00]', icon: <IconTrend /> },
    { value: '4.9/5', label: 'Client Rating',      bg: 'bg-[#FEF3C7]', accent: 'text-[#8A5A12]', icon: <IconStar /> },
    { value: '98%',   label: 'Retention Rate',     bg: 'bg-[#DCFCE7]', accent: 'text-[#126B3C]', icon: <IconHeart /> },
  ]

  const reviews = [
    {
      name: 'Sarah Mitchell',
      role: 'Founder, Nova Retail',
      initials: 'SM',
      rating: 5,
      text: "Searchly completely transformed our online presence. Within six months, organic traffic tripled and our product pages started ranking for keywords we'd been chasing for years.",
      bg: 'bg-[#E0F5FE]',
      accent: 'text-[#0077A8]',
    },
    {
      name: 'James Okonkwo',
      role: 'CEO, CloudPilot',
      initials: 'JO',
      rating: 5,
      text: 'We had tried two other agencies before finding Searchly. They actually understood our SaaS funnel and built an SEO strategy around it. Our demo requests are up 4x.',
      bg: 'bg-[#FFF0E0]',
      accent: 'text-[#C25E00]',
    },
    {
      name: 'Priya Sharma',
      role: 'Marketing Lead, FinLearn',
      initials: 'PS',
      rating: 5,
      text: "What sets Searchly apart is their transparency. Every month we get a clear report showing what was done, what worked, and what's next. No fluff — just real results.",
      bg: 'bg-[#EDE9FE]',
      accent: 'text-[#5847B8]',
    },
    {
      name: 'Marcus Chen',
      role: 'Owner, Brew & Co.',
      initials: 'MC',
      rating: 5,
      text: 'As a local business, we never thought SEO was for us. Searchly proved us wrong — we now show up in the top 3 for every search that matters in our city.',
      bg: 'bg-[#DCFCE7]',
      accent: 'text-[#126B3C]',
    },
    {
      name: 'Elena Rossi',
      role: 'Growth Manager, Peak Fitness',
      initials: 'ER',
      rating: 5,
      text: 'The team scaled our paid ads alongside our SEO efforts and the combined effect was massive. Cost per acquisition dropped 40% while volume doubled.',
      bg: 'bg-[#FCE7F3]',
      accent: 'text-[#A3144C]',
    },
    {
      name: 'David Park',
      role: 'Director, CartHub',
      initials: 'DP',
      rating: 5,
      text: 'Technical SEO was our biggest pain point — thousands of crawl errors. Searchly cleaned it all up in under two months and our bounce rate dropped by nearly half.',
      bg: 'bg-[#FEF3C7]',
      accent: 'text-[#8A5A12]',
    },
  ]

  return (
    <section
      aria-labelledby="review-heading"
      className="bg-[#F8FAFC] py-12 sm:py-20 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* ══════════ HEADING ══════════ */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 bg-[#FFF0E0] text-[#C25E00] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#FF7A00]" />
            Results &amp; Reviews
          </span>

          <h2
            id="review-heading"
            className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-5 leading-tight break-words"
          >
            Real Numbers.
            <span className="block text-[#FF7A00]">Real People. Real Results.</span>
          </h2>

          <p className="text-[#475569] mt-4 text-sm md:text-base leading-7">
            Don&apos;t just take our word for it — here&apos;s what the data says
            and what our clients have to say.
          </p>
        </div>

        {/* ══════════ RESULTS BAND ══════════ */}
        <ul
          role="list"
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-16"
        >
          {results.map((item) => (
            <li
              key={item.label}
              className={`group relative ${item.bg} border border-black/5 rounded-2xl rounded-tl-[2rem] p-4 sm:p-6 overflow-hidden hover:-translate-y-1 active:scale-[0.99] transition-transform duration-300`}
            >
              <div aria-hidden="true" className="absolute -right-10 -top-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/40 group-hover:scale-125 transition-transform duration-500" />

              <div className={`relative w-10 h-10 rounded-xl bg-white flex items-center justify-center ${item.accent} group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}>
                {item.icon}
              </div>

              <div className="relative mt-3 sm:mt-4">
                <p className="text-2xl sm:text-4xl font-extrabold text-[#0F2942] tracking-tight leading-none">
                  {item.value}
                </p>
                <p className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider mt-2 ${item.accent}`}>
                  {item.label}
                </p>
              </div>
            </li>
          ))}
        </ul>

        {/* ══════════ REVIEWS — mobile carousel / desktop grid ══════════ */}
        <div
          role="list"
          aria-label="Client reviews"
          className="
            grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5
            max-md:flex max-md:flex-nowrap max-md:overflow-x-auto max-md:snap-x
            max-md:-mx-6 max-md:px-6 max-md:pb-2 max-md:scrollbar-hide
            md:min-h-[320px]
          "
        >
          {reviews.map((review) => (
            <article
              key={review.name}
              role="listitem"
              className={`
                group relative ${review.bg} border border-black/5
                rounded-2xl rounded-tl-[2.5rem] p-6 sm:p-7 overflow-hidden
                flex flex-col
                transition-transform duration-300
                hover:-translate-y-2 active:scale-[0.99]
                max-md:snap-start max-md:shrink-0 max-md:w-[85%]
              `}
            >
              {/* decorative circle */}
              <div aria-hidden="true" className="absolute -right-12 -top-12 w-36 h-36 rounded-full bg-white/40 group-hover:scale-125 transition-transform duration-500" />

              {/* Stars */}
              <div className="relative">
                <StarRow rating={review.rating} />
              </div>

              {/* Quote */}
              <blockquote className="relative text-sm text-[#475569] leading-7 mt-4 flex-1">
                &ldquo;{review.text}&rdquo;
              </blockquote>

              {/* Footer */}
              <div className="relative flex items-center gap-3 mt-6 pt-5 border-t border-[#0F2942]/10">
                <div
                  aria-hidden="true"
                  className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-xs font-black text-[#0F2942] shadow-sm"
                >
                  {review.initials}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#0F2942] truncate">
                    {review.name}
                  </p>
                  <p className={`text-[11px] font-bold uppercase tracking-wider mt-0.5 truncate ${review.accent}`}>
                    {review.role}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Mobile swipe hint */}
        <p className="md:hidden text-center text-[11px] font-medium text-[#475569] mt-3">
          Swipe to read more reviews →
        </p>

        {/* ══════════ BOTTOM CTA ══════════ */}
        <div className="text-center mt-10 sm:mt-14">
          <a
            href="/contact"
            className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#0F2942] hover:bg-[#FF7A00] text-white px-8 py-4 rounded-xl text-sm font-bold transition-colors duration-300 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2"
          >
            Become Our Next Success Story
            <span aria-hidden="true" className="text-lg group-hover:translate-x-1 transition-transform">
              →
            </span>
          </a>
          <p className="mt-3 text-xs text-[#475569]">
            Free 15-minute consult. No pitch decks.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Review