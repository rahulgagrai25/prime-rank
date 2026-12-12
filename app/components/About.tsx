import React from 'react'

const About = () => {
  return (
    <section className="bg-[#F8FAFC] py-20 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">

          {/* ══════════ LEFT — Visual / Stat Cards ══════════ */}
          <div className="lg:col-span-5 relative flex flex-col">
            {/* Main card — stretches to match right column height */}
            <div className="relative flex-1 bg-[#EDE9FE] rounded-[2rem] rounded-tl-[4rem] border border-white/70 p-8 overflow-hidden">
              {/* Opaque image background layer */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80')",
                }}
              />
              {/* Solid tint to keep it opaque and on-brand */}
              <div className="absolute inset-0 bg-[#EDE9FE]/80" />

              {/* Decorative blob */}
              <div className="absolute -right-14 -top-14 w-44 h-44 rounded-full bg-white/40" />

              <div className="relative flex flex-col h-full">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#6D5BD0]">Since 2018</p>
                <h3 className="text-2xl font-extrabold text-[#0F2942] mt-2 leading-tight">
                  Building Search Presence That Compounds.
                </h3>

                <div className="mt-8 flex items-end gap-2">
                  <span className="text-6xl font-extrabold text-[#0F2942] tracking-tight leading-none">200</span>
                  <span className="text-xl font-bold text-[#6D5BD0] mb-1">+</span>
                </div>
                <p className="text-sm text-[#64748B] mt-1 font-medium">Businesses Grown</p>

                {/* Push the stat grid to the bottom so card fills height nicely */}
                <div className="grid grid-cols-2 gap-3 mt-7 mt-auto pt-7">
                  <div className="bg-white rounded-xl p-4 border border-[#6D5BD0]/10">
                    <p className="text-2xl font-extrabold text-[#0F2942]">6+</p>
                    <p className="text-[11px] text-[#64748B] mt-1 font-medium">Years Experience</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 border border-[#6D5BD0]/10">
                    <p className="text-2xl font-extrabold text-[#0F2942]">98%</p>
                    <p className="text-[11px] text-[#64748B] mt-1 font-medium">Client Retention</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Award badge — now in normal flow, bottom-right, no overlap */}
            <div className="hidden sm:flex justify-end mt-4">
              <div className="bg-[#E0F5FE] rounded-2xl rounded-tl-[2rem] border border-white/70 p-5 w-52 relative overflow-hidden shadow-md">
                <div className="absolute -right-8 -top-8 w-24 h-24 rounded-full bg-white/40" />
                <div className="relative flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-xl">🏆</div>
                  <div>
                    <p className="text-sm font-extrabold text-[#0F2942]">Award Winning</p>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#008FC7] mt-0.5">Top Agency 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ══════════ RIGHT — About Copy ══════════ */}
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 bg-[#E0F5FE] text-[#008FC7] px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              <span className="w-2 h-2 rounded-full bg-[#00A8E8]" />
              About Us
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F2942] mt-5 leading-tight">
              We're Not Just An Agency.
              <span className="block text-[#00A8E8]">We're Your Growth Partner.</span>
            </h2>

            {/* Short 2-paragraph preview */}
            <div className="mt-6 space-y-4 text-[#64748B] text-sm md:text-base leading-8">
              <p className='text-justify'>
                Searchly was founded on a simple belief: that great SEO isn't about
                chasing algorithms — it's about understanding people. Every search
                query is a question, and every question is an opportunity for a
                business to be the answer. We started as a two-person team working
                out of a small co-working space, obsessed with figuring out why some
                websites ranked effortlessly while others with better products
                stayed invisible.
              </p>
              <p className='text-justify'>
                That obsession became a methodology. Today, we're a full-service
                digital growth agency working with brands across retail, SaaS,
                healthcare, finance, and local services — but our approach hasn't
                changed. We still start every engagement with research, not
                assumptions. We still treat your traffic numbers as a means to an
                end, not the end itself.
              </p>
            </div>

            {/* Read More → links to the full About page */}
            <div className="flex justify-start mt-6">
              <a
                href="/about"
                className="group inline-flex items-center gap-2 bg-white border border-[#E2E8F0] hover:border-[#00A8E8] hover:bg-[#E0F5FE] text-[#0F2942] px-6 py-3 rounded-xl text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00A8E8] focus-visible:ring-offset-2"
              >
                Read More
                <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>

            {/* Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-10">
              {[
                { icon: '🎯', label: 'Data-Driven' },
                { icon: '🤝', label: 'Client-First' },
                { icon: '📈', label: 'Results-Focused' },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 bg-[#DCFCE7] border border-white/70 rounded-xl rounded-tl-[1.5rem] px-4 py-3 relative overflow-hidden"
                >
                  <div className="absolute -right-6 -top-6 w-16 h-16 rounded-full bg-white/40" />
                  <div className="relative w-8 h-8 rounded-lg bg-white flex items-center justify-center text-base">
                    {item.icon}
                  </div>
                  <span className="relative text-sm font-bold text-[#0F2942]">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default About