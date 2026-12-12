import React from 'react'

// ── Inline SVG icon (no emoji) ──
const IconChat = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72A8.947 8.947 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
  </svg>
)

const FAQ = () => {
  const faqs = [
    {
      question: 'How long does SEO take to show results?',
      answer:
        "Most clients start seeing measurable improvements in 3–6 months, with significant ranking and traffic gains typically appearing between months 4 and 9. The exact timeline depends on your industry competitiveness, current site health, and how aggressively we can execute. We share transparent monthly reports so you always know what's working and what's next.",
      accent: '#0077A8',
    },
    {
      question: 'Do you work with small businesses or only large companies?',
      answer:
        "We work with businesses of all sizes — from local startups to established brands doing multi-million in revenue. Our engagements are scoped to your stage and budget, so whether you need a one-time audit or a full ongoing retainer, we'll build a plan that makes sense for you.",
      accent: '#C25E00',
    },
    {
      question: "What's included in a free SEO audit?",
      answer:
        'Our free audit covers technical health (crawlability, indexing, site speed, mobile), on-page optimization (titles, meta, content structure), backlink profile review, keyword opportunity analysis, and competitor benchmarking. You get a clear report with prioritized recommendations — no strings attached.',
      accent: '#5847B8',
    },
    {
      question: 'Do you guarantee first-page rankings?',
      answer:
        "No ethical SEO agency can guarantee specific rankings — Google's algorithm is too complex and constantly changing. What we do guarantee is a proven process, transparent reporting, and measurable progress toward your traffic and revenue goals. Our track record speaks for itself.",
      accent: '#126B3C',
    },
    {
      question: 'How much does SEO cost?',
      answer:
        'Pricing depends on the scope of work, your industry competitiveness, and your goals. Most ongoing SEO retainers range from ₹1,25,000 to ₹6,50,000 per month. After a free audit and strategy call, we\'ll propose a custom plan with clear deliverables and no hidden fees.',
      accent: '#A3144C',
    },
    {
      question: 'Can I cancel my contract anytime?',
      answer:
        'Yes. We work on month-to-month agreements after an initial 3-month ramp-up period (which is standard for SEO to gain traction). There are no long-term lock-ins, and you own all work product, content, and data we create for you.',
      accent: '#8A5A12',
    },
  ]

  return (
    <section
      aria-labelledby="faq-heading"
      className="bg-[#F8FAFC] py-12 sm:py-20 px-6 lg:px-10"
    >
      {/* Keyframes/state styles — move to globals.css in production */}
      <style>{`
        details.faq-item > summary { list-style: none; }
        details.faq-item > summary::-webkit-details-marker { display: none; }
        details.faq-item > summary::marker { content: ""; }
        details.faq-item[open] .faq-plus {
          transform: rotate(45deg);
          background-color: #00A8E8;
          color: #fff;
        }
        details.faq-item[open] .faq-accent-bar { opacity: 1; }
        details.faq-item[open] { border-color: rgba(0,168,232,0.3); }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">

          {/* ══════════ LEFT — Intro & CTA ══════════ */}
          <div className="lg:col-span-5 lg:sticky lg:top-8">

            <span className="inline-flex items-center gap-2 bg-[#E0F5FE] text-[#0077A8] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#00A8E8]" />
              FAQ
            </span>

            <h2
              id="faq-heading"
              className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-5 leading-tight break-words"
            >
              Got Questions?
              <span className="block text-[#00A8E8]">We&apos;ve Got Answers.</span>
            </h2>

            <p className="text-[#475569] mt-4 text-sm md:text-base leading-7 max-w-md">
              Everything you need to know about working with us. Can&apos;t find
              what you&apos;re looking for? Reach out and we&apos;ll get back to
              you within 24 hours.
            </p>

            {/* CTA card */}
            <div className="relative mt-8 bg-[#EDE9FE] border border-black/5 rounded-[2rem] rounded-tl-[3rem] p-6 overflow-hidden">
              <div aria-hidden="true" className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-white/40" />

              <div className="relative">
                <div aria-hidden="true" className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-[#5847B8] mb-4">
                  <IconChat />
                </div>

                <h3 className="text-lg font-extrabold text-[#0F2942] leading-snug">
                  Still have questions?
                </h3>
                <p className="text-sm text-[#475569] mt-2 leading-6">
                  Book a free 30-minute strategy call and we&apos;ll answer
                  everything.
                </p>

                <a
                  href="/contact"
                  className="group mt-5 inline-flex items-center justify-center gap-2 bg-[#0F2942] hover:bg-[#FF7A00] text-white px-5 py-3 rounded-xl text-sm font-bold transition-colors duration-300 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7A00] focus-visible:ring-offset-2"
                >
                  Book a Call
                  <span aria-hidden="true" className="text-base group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>


          {/* ══════════ RIGHT — Accordion ══════════ */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="faq-item group relative rounded-2xl border border-[#E2E8F0] hover:border-[#0F2942]/20 bg-white overflow-hidden transition-colors duration-300"
                // First item open by default; not forced-closed after hydration
                {...(index === 0 ? { open: true } : {})}
              >
                {/* Accent bar — uses inline style so per-item accent works */}
                <div
                  aria-hidden="true"
                  className="faq-accent-bar absolute left-0 top-0 bottom-0 w-1 opacity-0 transition-opacity duration-300"
                  style={{ backgroundColor: faq.accent }}
                />

                <summary className="w-full flex items-start justify-between gap-4 text-left px-5 sm:px-6 py-5 cursor-pointer select-none rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2">
                  <span className="text-sm sm:text-base font-extrabold text-[#0F2942] leading-snug">
                    {faq.question}
                  </span>

                  <span
                    aria-hidden="true"
                    className="faq-plus shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-lg font-bold bg-[#F1F5F9] text-[#0F2942] transition-all duration-300"
                  >
                    +
                  </span>
                </summary>

                <div className="px-5 sm:px-6 pb-5">
                  <p className="text-sm text-[#475569] leading-7">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>

        </div>
      </div>

      {/* ══════════ FAQ Schema (JSON-LD) ══════════ */}
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
          }),
        }}
      />
    </section>
  )
}

export default FAQ