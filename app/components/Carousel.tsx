import React from 'react'

type Client = {
  name: string
  monogram: string
  industry: string
  bg: string
  text: string
}

type LogoCardProps = {
  client: Client
}

const LogoCard = ({ client }: LogoCardProps) => (
  <div
    className={`group shrink-0 flex items-center gap-3 ${client.bg} border border-white/70 rounded-2xl rounded-tl-[1.75rem] px-5 py-4 min-w-[210px] relative overflow-hidden transition-transform duration-300 hover:-translate-y-1`}
  >
    <div className="absolute -right-8 -top-8 w-20 h-20 rounded-full bg-white/40" />

    {/* Monogram Logo (replaces emoji) */}
    <div className="relative w-10 h-10 rounded-xl bg-white flex items-center justify-center text-sm font-black text-[#0F2942] group-hover:rotate-6 group-hover:scale-110 transition-all duration-300 shadow-sm">
      {client.monogram}
    </div>

    <div className="relative leading-tight">
      <p className="text-sm font-extrabold text-[#0F2942]">{client.name}</p>
      {/* Replaced fake "Trusted Client" with actual industry */}
      <p className={`text-[10px] font-bold uppercase tracking-wider ${client.text}`}>
        {client.industry}
      </p>
    </div>
  </div>
)

const Carousel = () => {
  // Added specific industries and monograms for each client
  const clients: Client[] = [
    { name: 'Nova Retail', monogram: 'NR', industry: 'E-Commerce', bg: 'bg-[#E0F5FE]', text: 'text-[#008FC7]' },
    { name: 'CloudPilot', monogram: 'CP', industry: 'SaaS', bg: 'bg-[#FFF0E0]', text: 'text-[#FF7A00]' },
    { name: 'Brew & Co.', monogram: 'BC', industry: 'Local Business', bg: 'bg-[#DCFCE7]', text: 'text-[#16834A]' },
    { name: 'Peak Fitness', monogram: 'PF', industry: 'Fitness', bg: 'bg-[#EDE9FE]', text: 'text-[#6D5BD0]' },
    { name: 'FinLearn', monogram: 'FL', industry: 'EdTech', bg: 'bg-[#FCE7F3]', text: 'text-[#BE185D]' },
    { name: 'CartHub', monogram: 'CH', industry: 'Marketplace', bg: 'bg-[#FEF3C7]', text: 'text-[#B7791F]' },
    { name: 'PixelWorks', monogram: 'PW', industry: 'Agency', bg: 'bg-[#E0F5FE]', text: 'text-[#008FC7]' },
    { name: 'UrbanNest', monogram: 'UN', industry: 'Real Estate', bg: 'bg-[#DCFCE7]', text: 'text-[#16834A]' },
  ]

  const rowOne = [...clients, ...clients]
  const rowTwo = [...clients.slice().reverse(), ...clients.slice().reverse()]

  return (
    <section className="bg-[#F8FAFC] py-16 overflow-hidden">

      {/* ── Heading ── */}
      <div className="text-center mb-10 px-6">
        <span className="inline-flex items-center gap-2 bg-[#E0F5FE] text-[#008FC7] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
          <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
          Our Clients
        </span>

        <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-5 leading-tight">
          Trusted by Industry Leaders
          <span className="block text-[#00A8E8]">Across Every Sector.</span>
        </h2>

        <p className="text-[#64748B] mt-3 text-sm md:text-base">
          <strong className="text-[#0F2942]">120+ businesses</strong> across{' '}
          <strong className="text-[#0F2942]">15 industries</strong> since 2015.
        </p>
      </div>

      {/* ── Row 1: scroll left ── */}
      <div className="relative">
        {/* Increased gradient width for smoother fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />

        <div className="flex w-max animate-marquee-left gap-4 py-2 hover:[animation-play-state:paused]">
          {rowOne.map((client, i) => (
            <LogoCard key={`r1-${i}`} client={client} />
          ))}
        </div>
      </div>

      {/* ── Row 2: scroll right ── */}
      <div className="relative mt-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10" />

        <div className="flex w-max animate-marquee-right gap-4 py-2 hover:[animation-play-state:paused]">
          {rowTwo.map((client, i) => (
            <LogoCard key={`r2-${i}`} client={client} />
          ))}
        </div>
      </div>

      {/* ── Keyframes ── */}
      <style>{`
        @keyframes marquee-left {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes marquee-right {
          from { transform: translateX(-50%); }
          to   { transform: translateX(0); }
        }
        .animate-marquee-left {
          animation: marquee-left 45s linear infinite;
        }
        .animate-marquee-right {
          animation: marquee-right 50s linear infinite; /* Slightly slower for row 2 */
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee-left,
          .animate-marquee-right {
            animation: none;
          }
        }
      `}</style>

    </section>
  )
}

export default Carousel