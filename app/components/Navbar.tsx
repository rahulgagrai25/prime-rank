// app/components/Navbar.tsx  — Server Component, no 'use client'
import Link from 'next/link'

// ⚠️ REPLACE with your real brand name everywhere
const BRAND = 'Prime Rank'

const navLinks = [
  { name: 'HOME', href: '/' },
  { name: 'SEO SERVICES', href: '/services' },
  { name: 'ABOUT US', href: '/about' },
  { name: 'OUR WORK', href: '/case-studies' },
  { name: 'BLOGS', href: '/blog' },
]

const socials = [
  {
    name: 'Facebook',
    href: 'https://facebook.com/yourpage',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M13.5 22v-8h2.7l.4-3.1h-3.1V8.9c0-.9.25-1.5 1.5-1.5h1.7V4.6c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.1H7.3V14h2.7v8h3.5z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com/yourpage',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1 .4 2.2.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1 .4-2.2.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1-.4-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1-.4 2.2-.4C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.1 0-3.5 0-4.7.1-1.1.1-1.5.2-1.9.4-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.2.4-.3.8-.4 1.9-.1 1.2-.1 1.6-.1 4.7s0 3.5.1 4.7c.1 1.1.2 1.5.4 1.9.2.5.4.8.7 1.1.3.3.6.5 1.1.7.4.2.8.3 1.9.4 1.2.1 1.6.1 4.7.1s3.5 0 4.7-.1c1.1-.1 1.5-.2 1.9-.4.5-.2.8-.4 1.1-.7.3-.3.5-.6.7-1.1.2-.4.3-.8.4-1.9.1-1.2.1-1.6.1-4.7s0-3.5-.1-4.7c-.1-1.1-.2-1.5-.4-1.9-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.4-.2-.8-.3-1.9-.4-1.2-.1-1.6-.1-4.7-.1zm0 3.1a4.9 4.9 0 110 9.8 4.9 4.9 0 010-9.8zm0 8a3.1 3.1 0 100-6.2 3.1 3.1 0 000 6.2zm6.2-8.3a1.15 1.15 0 11-2.3 0 1.15 1.15 0 012.3 0z" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com/company/yourpage',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M6.5 8.4H3.6V21h2.9V8.4zM5 3.2a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zM21 21h-2.9v-6.6c0-1.6-.6-2.7-2-2.7-1.1 0-1.7.7-2 1.4-.1.3-.1.6-.1 1V21H11s.1-11.3 0-12.6h2.9v1.8c.4-.6 1.1-1.5 2.7-1.5 2 0 3.5 1.3 3.5 4.1V21z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/yourhandle',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
        <path d="M18.9 3H22l-6.8 7.8L23 21h-6.3l-4.9-6.4L6.2 21H3l7.3-8.3L3 3h6.4l4.5 5.9L18.9 3zm-1.1 16.2h1.7L8.3 4.7H6.5l11.3 14.5z" />
      </svg>
    ),
  },
]

export default function Navbar({ pathname = '/' }: { pathname?: string }) {
  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-50 w-full">
        {/* TOP BAR */}
        <header className="w-full transition-all duration-300 bg-white border-b border-transparent">
          <nav
            aria-label="Main"
            className="max-w-[1400px] mx-auto flex items-center justify-between gap-4 px-5 md:px-8 transition-all duration-300 h-[64px] lg:h-[76px]"
          >
            {/* LOGO */}
            <Link
              href="/"
              className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] rounded-lg"
              aria-label={`${BRAND} home`}
            >
              <div className="relative w-10 h-10 rounded-xl bg-[#0F2942] flex items-center justify-center overflow-hidden">
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#00A8E8]/30 to-transparent" />
                <span className="relative text-white text-lg font-black tracking-tighter">P</span>
                <span aria-hidden="true" className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#FF7A00] border-2 border-white" />
              </div>
              <div className="leading-none">
                <p className="text-[19px] font-extrabold text-[#0F2942] tracking-tight">
                  {BRAND}<span className="text-[#00A8E8]">.</span>
                </p>
                <p className="text-[10px] text-[#64748B] tracking-[0.2em] uppercase mt-1.5 opacity-100 max-h-4">
                  Digital Growth
                </p>
              </div>
            </Link>

            {/* DESKTOP RIGHT */}
            <div className="hidden lg:flex items-center gap-6">
              <div className="flex items-center gap-5">
                <a
                  href="tel:+911234567890"
                  className="group flex items-center gap-2 text-[13px] font-semibold text-[#0F2942] hover:text-[#00A8E8] transition-colors rounded-lg py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
                >
                  <span aria-hidden="true" className="w-8 h-8 rounded-full bg-[#E0F5FE] text-[#008FC7] flex items-center justify-center group-hover:bg-[#00A8E8] group-hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  +91 12345 67890
                </a>
                <a
                  href="mailto:hello@primerank.com"
                  className="group flex items-center gap-2 text-[13px] font-semibold text-[#64748B] hover:text-[#0F2942] transition-colors rounded-lg py-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
                >
                  <span aria-hidden="true" className="w-8 h-8 rounded-full bg-[#FFF0E0] text-[#FF7A00] flex items-center justify-center group-hover:bg-[#FF7A00] group-hover:text-white transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  hello@primerank.com
                </a>
              </div>

              {/* Desktop CTA */}
              <Link
                href="/contact"
                className="group relative inline-flex items-center gap-2 bg-[#FF7A00] hover:bg-[#E66E00] text-white pl-6 pr-3 py-3 rounded-full text-[13px] font-bold transition-all duration-300 shadow-md shadow-[#FF7A00]/20 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7A00]"
              >
                Free SEO Audit
                <span aria-hidden="true" className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-[14px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                  ↗
                </span>
              </Link>
            </div>

            {/* MOBILE HAMBURGER — CSS-only via checkbox */}
            <label
              htmlFor="mobile-menu-toggle"
              className="lg:hidden relative w-12 h-12 flex flex-col items-center justify-center gap-[5px] rounded-xl bg-[#0F2942] text-white active:scale-95 transition-transform cursor-pointer focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-[#00A8E8]"
              aria-label="Open menu"
            >
              <span aria-hidden="true" className="block w-[18px] h-[2px] bg-white rounded-full" />
              <span aria-hidden="true" className="block w-[14px] h-[2px] bg-[#00A8E8] rounded-full" />
              <span aria-hidden="true" className="block w-[18px] h-[2px] bg-white rounded-full" />
            </label>
          </nav>
        </header>

        {/* BOTTOM NAV BAR (desktop only) */}
        <div className="w-full bg-[#0F2942] hidden lg:block border-t border-white/10">
          <nav aria-label="Secondary" className="relative max-w-[1400px] mx-auto flex items-center justify-between px-5 md:px-8 h-[48px]">
            <ul role="list" className="flex items-center gap-3">
              {socials.map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${s.name} (opens in new tab)`}
                    className="w-9 h-9 rounded-full bg-white/10 text-white/80 flex items-center justify-center transition-all duration-300 hover:bg-[#00A8E8] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F2942]"
                  >
                    {s.svg}
                  </a>
                </li>
              ))}
            </ul>

            <ul role="list" className="absolute left-1/2 -translate-x-1/2 flex items-center h-full">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <li key={link.name} className="h-full">
                    <Link
                      href={link.href}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative flex items-center h-full px-5 text-[13px] font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] ${
                        isActive ? 'text-white' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <span aria-hidden="true" className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] rounded-t-full bg-[#00A8E8]" />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>

            <div className="text-white/75 text-[12px] font-medium flex items-center gap-2">
              <span aria-hidden="true" className="w-2 h-2 rounded-full bg-green-400 motion-safe:animate-pulse" />
              Accepting new clients
            </div>
          </nav>
        </div>
      </div>

      {/* SPACER */}
      <div className="h-[64px] lg:h-[112px]" aria-hidden="true" />

      {/* ===== MOBILE MENU (CSS-only) ===== */}
      <input
        type="checkbox"
        id="mobile-menu-toggle"
        className="peer sr-only"
        aria-hidden="true"
      />

      {/* Overlay */}
      <label
        htmlFor="mobile-menu-toggle"
        className="fixed inset-0 bg-[#0F2942]/60 z-[60] lg:hidden invisible opacity-0 peer-checked:visible peer-checked:opacity-100 transition-opacity duration-200 cursor-pointer"
        aria-hidden="true"
      />

      {/* Drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={`${BRAND} menu`}
        className="fixed top-0 right-0 z-[70] h-screen w-[85%] max-w-[340px] bg-white shadow-2xl flex flex-col transform translate-x-full peer-checked:translate-x-0 transition-transform duration-300 ease-out lg:hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#E2E8F0] shrink-0">
          <h2 className="text-lg font-extrabold text-[#0F2942]">
            {BRAND}<span className="text-[#00A8E8]">.</span>
          </h2>
          <label
            htmlFor="mobile-menu-toggle"
            className="w-11 h-11 rounded-full bg-[#F1F5F9] flex items-center justify-center text-[#0F2942] hover:bg-[#E2E8F0] active:scale-95 transition-all cursor-pointer focus-within:ring-2 focus-within:ring-[#00A8E8]"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </label>
        </div>

        {/* Quick contact */}
        <div className="px-5 py-3 border-b border-[#E2E8F0] shrink-0">
          <div className="flex gap-2 mb-2">
            <a
              href="tel:+911234567890"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-[#E0F5FE] text-[#0077A8] text-sm font-semibold active:scale-[0.98] transition-transform min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0077A8]"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call
            </a>
            <a
              href="https://wa.me/911234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-[#E8F8EE] text-[#1DAA5B] text-sm font-semibold active:scale-[0.98] transition-transform min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DAA5B]"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.4-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4-.1-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6 0 1.5 1.1 3 1.3 3.2.1.2 2.2 3.3 5.3 4.7.7.3 1.3.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2z" />
              </svg>
              WhatsApp
            </a>
          </div>
          <Link
            href="/case-studies"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-lg bg-[#0F2942] text-white text-sm font-semibold active:scale-[0.98] transition-transform min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2942]"
          >
            Our Work
            <span aria-hidden="true">↗</span>
          </Link>
        </div>

        {/* Nav grid */}
        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto" style={{ overscrollBehavior: 'contain' }}>
          <ul role="list" className="grid grid-cols-2 gap-2 px-5 py-4">
            {navLinks
              .filter((link) => link.name !== 'Our Work')
              .map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="flex flex-col justify-center p-3 rounded-xl bg-[#F8FAFC] text-[#0F2942] font-semibold text-sm active:bg-[#E0F5FE] transition-colors min-h-[64px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        {/* Footer */}
        <div className="px-5 pt-4 pb-6 border-t border-[#E2E8F0] bg-[#F8FAFC] shrink-0">
          <ul role="list" className="flex justify-center gap-3 mb-4">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.name} (opens in new tab)`}
                  className="w-11 h-11 rounded-full bg-white text-[#0F2942] flex items-center justify-center border border-[#E2E8F0] active:bg-[#0F2942] active:text-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8]"
                >
                  {s.svg}
                </a>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="flex items-center justify-center gap-2 w-full bg-[#FF7A00] active:bg-[#E66E00] text-white py-4 rounded-xl font-bold shadow-md shadow-[#FF7A00]/20 transition-colors min-h-[52px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7A00]"
          >
            Free SEO Audit
            <span aria-hidden="true">↗</span>
          </Link>
          <p className="text-center text-[11px] text-[#475569] mt-2">
            No card required · 2-min form
          </p>
        </div>
      </div>

      {/* STICKY BOTTOM BAR — hidden when drawer open (peer-checked:hidden) */}
      <div
        className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white border-t border-[#E2E8F0] px-3 py-2.5 gap-2.5 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] flex peer-checked:hidden"
        style={{ paddingBottom: 'max(10px, env(safe-area-inset-bottom))' }}
      >
        <a
          href="tel:+911234567890"
          className="flex-1 flex items-center justify-center gap-2 bg-[#0F2942] text-white py-3 rounded-xl font-bold text-sm active:scale-[0.98] transition-transform min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F2942]"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Call
        </a>
        <a
          href="https://wa.me/911234567890"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-[#1DAA5B] text-white py-3 rounded-xl font-bold text-sm active:scale-[0.98] transition-transform min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1DAA5B]"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.4-1.5-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.2.2-.3.3-.5.1-.2 0-.4-.1-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.6 0 1.5 1.1 3 1.3 3.2.1.2 2.2 3.3 5.3 4.7.7.3 1.3.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1012 2z" />
          </svg>
          WhatsApp
        </a>
        <Link
          href="/contact"
          className="flex-1 flex items-center justify-center gap-1.5 bg-[#FF7A00] text-white py-3 rounded-xl font-bold text-sm active:scale-[0.98] transition-transform min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FF7A00]"
        >
          Free Audit
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </>
  )
}