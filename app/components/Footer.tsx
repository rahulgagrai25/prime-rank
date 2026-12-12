import React from 'react'

// Inline SVG icons
const IconMail = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M3 8l9 6 9-6M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
    />
  </svg>
)

const IconArrow = () => (
  <svg
    className="w-4 h-4"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M7 17L17 7M7 7h10v10"
    />
  </svg>
)

// Social icons
const IconFacebook = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.51 1.49-3.9 3.77-3.9 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94z" />
  </svg>
)

const IconX = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
)

const IconInstagram = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zm0 3.68a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zm0 10.16a4 4 0 110-8 4 4 0 010 8zm6.4-10.4a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z" />
  </svg>
)

const IconLinkedIn = () => (
  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
)

const Footer = () => {
  // const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About Us', href: '/about' },
    { name: 'Our Work', href: '/case-studies' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ]

  const services = [
    { name: 'Technical SEO', href: '/services/technical-seo' },
    { name: 'On-Page SEO', href: '/services/on-page-seo' },
    { name: 'Off-Page SEO', href: '/services/off-page-seo' },
    { name: 'Local SEO', href: '/services/local-seo' },
    { name: 'Keyword Research', href: '/services/keyword-research' },
    { name: 'SEO Analytics', href: '/services/seo-analytics' },
  ]

  const legalLinks = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Sitemap', href: '/sitemap.xml' },
  ]

  const socialLinks = [
    { name: 'Facebook', href: 'https://facebook.com', icon: <IconFacebook /> },
    { name: 'X (Twitter)', href: 'https://x.com', icon: <IconX /> },
    { name: 'Instagram', href: 'https://instagram.com', icon: <IconInstagram /> },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: <IconLinkedIn /> },
  ]

  return (
    <footer className="bg-[#0F2942] text-white pt-14 pb-6">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* MAIN FOOTER */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">

          {/* BRAND SECTION */}
          <div className="sm:col-span-2 lg:col-span-4">

            <a
              href="/"
              aria-label="Prime Rank homepage"
              className="flex items-center gap-3 w-fit rounded-lg"
            >
              <div className="relative w-11 h-11 rounded-xl bg-white flex items-center justify-center">

                <span className="text-[#0F2942] text-xl font-black">
                  P
                </span>

                <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-[#FF7A00] border-2 border-[#0F2942]" />

              </div>

              <div className="leading-none">

                <p className="text-xl font-extrabold tracking-tight">
                  Prime Rank<span className="text-[#00A8E8]">.</span>
                </p>

                <p className="text-[10px] text-[#94A3B8] tracking-[0.2em] uppercase mt-2">
                  Digital Growth
                </p>

              </div>
            </a>

            <p className="text-sm text-[#A8B5C9] leading-7 mt-6 max-w-sm">
              We help businesses grow their online presence through
              strategic SEO, data-driven insights, quality content
              and performance-focused digital marketing.
            </p>

            {/* SOCIAL ICONS */}
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-[#A8B5C9] hover:bg-[#00A8E8] hover:text-white transition-all duration-300 hover:-translate-y-0.5"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            {/* CTA */}
            <a
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 bg-[#FF7A00] hover:bg-[#E66E00] text-white px-5 py-3 rounded-full text-sm font-bold transition-all duration-300 hover:-translate-y-0.5"
            >
              Start Your Project
              <IconArrow />
            </a>

          </div>

          {/* QUICK LINKS */}
          <nav
            aria-label="Quick links"
            className="lg:col-span-2"
          >
            <h3 className="text-xs font-bold text-[#00A8E8] uppercase tracking-[0.15em]">
              Quick Links
            </h3>

            <ul className="mt-5 space-y-3">

              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A8B5C9] hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {link.name}
                  </a>
                </li>
              ))}

            </ul>
          </nav>

          {/* SERVICES */}
          <nav
            aria-label="SEO services"
            className="lg:col-span-3"
          >
            <h3 className="text-xs font-bold text-[#00A8E8] uppercase tracking-[0.15em]">
              Our Services
            </h3>

            <ul className="mt-5 space-y-3">

              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-sm text-[#A8B5C9] hover:text-white hover:translate-x-1 inline-block transition-all duration-300"
                  >
                    {service.name}
                  </a>
                </li>
              ))}

            </ul>
          </nav>

          {/* CONTACT */}
          <div className="lg:col-span-3">

            <h3 className="text-xs font-bold text-[#00A8E8] uppercase tracking-[0.15em]">
              Get In Touch
            </h3>

            <p className="text-sm text-[#A8B5C9] leading-7 mt-5 ">
              Have a project in mind? Let's discuss how we can
              help your business grow online.
            </p>

            <a
              href="mailto:hello@primerank.com"
              className="flex items-center gap-3 mt-5 text-sm text-[#A8B5C9] hover:text-white transition-colors group"
            >
              <span className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-[#00A8E8] group-hover:bg-[#00A8E8] group-hover:text-white transition-colors">
                <IconMail />
              </span>

              hello@primerank.com
            </a>

            <a
              href="/contact"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#00A8E8] hover:text-white transition-colors"
            >
              Contact Our Team
              <IconArrow />
            </a>

          </div>

        </div>

        {/* BOTTOM CTA STRIP */}
        <div className="border-y border-white/10 py-7 flex flex-col md:flex-row items-center justify-between gap-5">

          <div className="text-center md:text-left">

            <h3 className="text-lg font-bold">
              Ready to grow your business?
            </h3>

            <p className="text-sm text-[#94A3B8] mt-1">
              Let's build a stronger online presence together.
            </p>

          </div>

          <a
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-[#0F2942] hover:bg-[#00A8E8] hover:text-white px-6 py-3 rounded-full text-sm font-bold transition-all duration-300"
          >
            Get Started
            <IconArrow />
          </a>

        </div>

        {/* COPYRIGHT AND LEGAL LINKS */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-5">

          <p className="text-xs text-[#94A3B8] text-center sm:text-left">
            {/* © {currentYear} Prime Rank. All rights reserved. */}
            © 2026 Prime Rank. All rights reserved.
          </p>

          <ul className="flex flex-wrap justify-center items-center gap-4">

            {legalLinks.map((link, index) => (
              <React.Fragment key={link.name}>

                <li>
                  <a
                    href={link.href}
                    className="text-xs text-[#94A3B8] hover:text-white transition-colors"
                  >
                    {link.name}
                  </a>
                </li>

                {index !== legalLinks.length - 1 && (
                  <li
                    aria-hidden="true"
                    className="w-1 h-1 rounded-full bg-white/30"
                  />
                )}

              </React.Fragment>
            ))}

          </ul>

        </div>

      </div>

    </footer>
  )
}

export default Footer