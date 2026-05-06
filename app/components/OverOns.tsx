'use client'
import { motion } from 'framer-motion'

const stats = [
  { value: '4.7★', label: 'Google Reviews', sub: '32 beoordelingen' },
  { value: 'Pro', label: 'Gentle Max Pro', sub: 'Gecertificeerde specialist' },
  { value: '100%', label: 'Persoonlijk', sub: 'Op maat behandeld' },
]

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      className="text-center px-8 py-10 bg-[#FDF0EE] border border-[#E8C8C4]/50 hover:shadow-[0_10px_40px_rgba(201,169,110,0.2)] transition-all duration-400 relative overflow-hidden"
      style={{ borderTop: '2px solid #C9A96E' }}
    >
      {/* Subtle inner glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#C9A96E]/5 to-transparent pointer-events-none" />
      <div
        className="relative text-[3.4rem] text-[#C9A96E] leading-none mb-3"
        style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 600 }}
      >
        {stat.value}
      </div>
      <div
        className="text-[0.62rem] tracking-[0.35em] uppercase text-[#3D2B1F] mb-1.5"
        style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 600 }}
      >
        {stat.label}
      </div>
      <div
        className="text-[0.75rem] text-[#8B6F6A]"
        style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
      >
        {stat.sub}
      </div>
    </motion.div>
  )
}

export default function OverOns() {
  return (
    <section id="over-ons" className="py-24 md:py-32 px-6 relative overflow-hidden" style={{ background: 'radial-gradient(ellipse 175% 105% at -16% -8%, rgba(215,140,135,0.95) 0%, rgba(228,165,160,0.62) 28%, rgba(242,198,194,0.28) 50%, transparent 68%), radial-gradient(ellipse 155% 100% at 116% 112%, rgba(208,132,128,0.9) 0%, rgba(225,160,155,0.56) 30%, rgba(240,192,188,0.22) 52%, transparent 70%), radial-gradient(ellipse 100% 70% at 112% -5%, rgba(222,158,153,0.68) 0%, rgba(238,185,182,0.28) 38%, transparent 58%), radial-gradient(ellipse 90% 65% at -8% 108%, rgba(218,152,147,0.62) 0%, rgba(236,182,178,0.26) 38%, transparent 58%), #FDF0EE' }}>
      {/* Decorative marble corners */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: `
            radial-gradient(ellipse 60% 50% at -5% 0%, rgba(218,148,143,0.5) 0%, transparent 55%),
            radial-gradient(ellipse 50% 40% at 105% 100%, rgba(210,138,134,0.45) 0%, transparent 55%)
          `,
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p
              className="text-[0.62rem] tracking-[0.45em] uppercase text-[#C9A96E] mb-4"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
            >
              Over ons
            </p>
            <h2
              className="text-[#3D2B1F] leading-tight mb-6"
              style={{
                fontFamily: 'var(--font-cormorant), serif',
                fontWeight: 600,
                fontSize: 'clamp(2rem, 4.5vw, 3rem)',
              }}
            >
              Schoonheid met
              <br />
              <em>passie &amp; precisie</em>
            </h2>

            <div className="w-12 h-px bg-[#C9A96E] mb-6" />

            <p
              className="text-[0.88rem] text-[#8B6F6A] leading-[1.85] mb-5"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
            >
              Bij Sheyda&rsquo;s Beauty Salon in Maastricht staat uw welzijn centraal. Wij zijn gespecialiseerd in
              laserbehandelingen met de <strong className="font-medium text-[#3D2B1F]">Gentle Max Pro</strong> — een van de
              meest geavanceerde en veilige laserapparaten op de markt.
            </p>
            <p
              className="text-[0.88rem] text-[#8B6F6A] leading-[1.85] mb-8"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
            >
              Naast onze laserspecialisatie bieden wij luxe gezichtsbehandelingen en professionele haarservices.
              Elke behandeling wordt persoonlijk afgestemd op uw huidtype en wensen.
            </p>

            {/* Stars */}
            <div className="flex items-center gap-3 mb-2">
              <div className="flex gap-1">
                {[1, 2, 3, 4].map((i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 16 16" fill="#C9A96E" aria-hidden>
                    <path d="M8 1L9.8 6.2L16 7.5L11.5 12L12.5 17.5L8 14.5L3.5 17.5L4.5 12L0 7.5L6.2 6.2L8 1Z" />
                  </svg>
                ))}
                <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
                  <defs>
                    <linearGradient id="star-partial">
                      <stop offset="70%" stopColor="#C9A96E" />
                      <stop offset="70%" stopColor="#E8D5B7" />
                    </linearGradient>
                  </defs>
                  <path d="M8 1L9.8 6.2L16 7.5L11.5 12L12.5 17.5L8 14.5L3.5 17.5L4.5 12L0 7.5L6.2 6.2L8 1Z" fill="url(#star-partial)" />
                </svg>
              </div>
              <span
                className="text-[0.8rem] text-[#3D2B1F]"
                style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 500 }}
              >
                4.7 / 5 &nbsp;—&nbsp; 32 Google reviews
              </span>
            </div>

            <p
              className="text-[0.72rem] text-[#8B6F6A] mb-8"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
            >
              Frankenstraat 134, 6224 GS Maastricht
            </p>

            <a
              href="#contact"
              className="inline-block px-9 py-3.5 text-[0.65rem] tracking-[0.3em] uppercase text-white transition-all duration-300 hover:shadow-[0_8px_30px_rgba(201,169,110,0.4)] hover:-translate-y-0.5"
              style={{
                fontFamily: 'var(--font-raleway), sans-serif',
                fontWeight: 500,
                background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)',
              }}
            >
              Maak een afspraak
            </a>
          </motion.div>

          {/* Right: stat cards */}
          <div className="grid grid-cols-1 gap-4">
            {stats.map((stat, i) => (
              <StatCard key={i} stat={stat} index={i} />
            ))}

            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="mt-2 flex items-center justify-center gap-3"
            >
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A96E]/30" />
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden>
                <path d="M4 0L4.9 3.1L8 4L4.9 4.9L4 8L3.1 4.9L0 4L3.1 3.1L4 0Z" fill="#C9A96E" opacity="0.6" />
              </svg>
              <p
                className="text-[0.6rem] tracking-[0.3em] uppercase text-[#C9A96E]/70 whitespace-nowrap"
                style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
              >
                Sheyda&rsquo;s Beauty Salon
              </p>
              <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden>
                <path d="M4 0L4.9 3.1L8 4L4.9 4.9L4 8L3.1 4.9L0 4L3.1 3.1L4 0Z" fill="#C9A96E" opacity="0.6" />
              </svg>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A96E]/30" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
