'use client'
import React from 'react'

// ── Inline SVG icons (consistent weight) ──
const IconCheck = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
  </svg>
)
const IconChart = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 19V5m0 14h16M8 15l3-3 3 2 5-6" />
  </svg>
)
const IconMagnet = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 4v8a6 6 0 0012 0V4M6 8h4M14 8h4" />
  </svg>
)
const IconLink = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 13a5 5 0 007.07 0l3-3a5 5 0 00-7.07-7.07l-1 1M14 11a5 5 0 00-7.07 0l-3 3a5 5 0 007.07 7.07l1-1" />
  </svg>
)
const IconInfinity = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.178 8c-2.5 0-4.5 2-6.178 4-1.678-2-3.678-4-6.178-4a4 4 0 000 8c2.5 0 4.5-2 6.178-4 1.678 2 3.678 4 6.178 4a4 4 0 000-8z" />
  </svg>
)

const Certification = () => {
  const certifications = [
    {
      title: 'Google Partner',
      subtitle: 'Certified Agency',
      icon: <span className="text-lg font-black">G</span>,
      bg: 'bg-[#E0F5FE]',
      accent: 'text-[#0077A8]',
      badgeBg: 'bg-[#00A8E8]',
      year: '2024',
    },
    {
      title: 'Meta Business Partner',
      subtitle: 'Verified Partner',
      icon: <IconInfinity />,
      bg: 'bg-[#FFF0E0]',
      accent: 'text-[#C25E00]',
      badgeBg: 'bg-[#FF7A00]',
      year: '2024',
    },
    {
      title: 'ISO 9001:2015',
      subtitle: 'Quality Management',
      icon: <IconCheck />,
      bg: 'bg-[#EDE9FE]',
      accent: 'text-[#5847B8]',
      badgeBg: 'bg-[#6D5BD0]',
      year: 'Certified',
    },
    {
      title: 'Google Analytics',
      subtitle: 'GA4 Certified',
      icon: <IconChart />,
      bg: 'bg-[#DCFCE7]',
      accent: 'text-[#126B3C]',
      badgeBg: 'bg-[#16834A]',
      year: '2025',
    },
    {
      title: 'HubSpot Solutions',
      subtitle: 'Certified Partner',
      icon: <IconMagnet />,
      bg: 'bg-[#FCE7F3]',
      accent: 'text-[#A3144C]',
      badgeBg: 'bg-[#BE185D]',
      year: '2024',
    },
    {
      title: 'Ahrefs Certified',
      subtitle: 'SEO Professional',
      icon: <IconLink />,
      bg: 'bg-[#FEF3C7]',
      accent: 'text-[#8A5A12]',
      badgeBg: 'bg-[#B7791F]',
      year: '2025',
    },
  ]

  // Desktop triangle: 3 → 2 → 1
  const rows = [
    certifications.slice(0, 3),
    certifications.slice(3, 5),
    certifications.slice(5, 6),
  ]

  const Card = ({ cert, centered = true }: { cert: (typeof certifications)[number]; centered?: boolean }) => (
    <div
      className={`group relative ${cert.bg} border border-black/5 rounded-2xl rounded-tl-[2rem] p-4 sm:p-5 overflow-hidden hover:-translate-y-1 active:scale-[0.98] transition-transform duration-300 h-full flex ${centered ? 'flex-col items-center text-center' : 'items-center gap-3'}`}
    >
      <div aria-hidden="true" className="absolute -right-10 -top-10 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white/40 group-hover:scale-125 transition-transform duration-500" />

      {/* Badge */}
      <div className={`relative shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-xl ${cert.badgeBg} text-white flex items-center justify-center shadow-sm group-hover:rotate-6 group-hover:scale-110 transition-all duration-300`}>
        {cert.icon}
      </div>

      {/* Text */}
      <div className={`relative ${centered ? 'mt-3 sm:mt-4 flex-1 flex flex-col justify-center' : 'min-w-0 flex-1 text-left'}`}>
        <h3 className="text-sm font-extrabold text-[#0F2942] leading-snug">
          {cert.title}
        </h3>
        <p className={`text-[10px] sm:text-[11px] font-bold uppercase tracking-wider mt-1 ${cert.accent}`}>
          {cert.subtitle}
        </p>
      </div>

      {/* Year pill */}
      {/* <span className={`relative text-[10px] font-semibold text-[#475569] bg-white px-2.5 py-1 rounded-full ${centered ? 'mt-3' : 'shrink-0'}`}>
        {cert.year}
      </span> */}
    </div>
  )

  return (
    <section
      aria-labelledby="cert-heading"
      className="bg-[#F8FAFC] py-12 sm:py-20 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">

        {/* ══════════ HEADING ══════════ */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
          <span className="inline-flex items-center gap-2 bg-[#DCFCE7] text-[#126B3C] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
            <span aria-hidden="true" className="w-2 h-2 rounded-full bg-[#16834A]" />
            Certifications
          </span>

          <h2
            id="cert-heading"
            className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-5 leading-tight break-words"
          >
            Certified. Verified.
            <span className="block text-[#16834A]">Trusted.</span>
          </h2>

          <p className="text-[#475569] mt-4 text-sm md:text-base leading-7">
            We hold the credentials that matter — so you know you&apos;re
            working with a team that meets the highest industry standards.
          </p>
        </div>

        {/* ══════════ MOBILE: 2-col compact grid ══════════ */}
        <ul role="list" className="md:hidden grid grid-cols-2 gap-3">
          {certifications.map((cert) => (
            <li key={cert.title}>
              <Card cert={cert} centered={false} />
            </li>
          ))}
        </ul>

        {/* ══════════ DESKTOP: reverse triangle (3 → 2 → 1) ══════════ */}
        <div className="hidden md:flex flex-col items-center gap-4">
          {rows.map((row, i) => (
            <div key={i} className="flex justify-center gap-4 w-full">
              {row.map((cert) => (
                <div key={cert.title} className="w-[calc(33.333%-0.667rem)]">
                  <Card cert={cert} centered={true} />
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* ══════════ TRUST FOOTER + CTA ══════════ */}
        <div className="mt-8 sm:mt-12 text-center">
          <p className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#475569]">
            <span aria-hidden="true" className="w-5 h-5 rounded-full bg-[#DCFCE7] text-[#16834A] flex items-center justify-center">
              <IconCheck />
            </span>
            All certifications are current and independently verified.
          </p>

          <div className="mt-6">
            <a
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#00A8E8] hover:bg-[#008FC7] text-white px-8 py-4 rounded-xl text-sm font-bold transition-colors duration-300 min-h-[48px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942] focus-visible:ring-offset-2"
            >
              Work With a Certified Team
              <span aria-hidden="true" className="text-lg group-hover:translate-x-1 transition-transform">
                →
              </span>
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Certification