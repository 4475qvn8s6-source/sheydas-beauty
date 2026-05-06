'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const services = [
  {
    id: 'laser',
    icon: (
      <svg width="44" height="44" viewBox="0 0 40 40" fill="none" aria-hidden>
        <circle cx="20" cy="20" r="6" stroke="#C9A96E" strokeWidth="1.5" />
        <line x1="20" y1="2" x2="20" y2="10" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="20" y1="30" x2="20" y2="38" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="2" y1="20" x2="10" y2="20" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="30" y1="20" x2="38" y2="20" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="6.7" y1="6.7" x2="13.4" y2="13.4" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="26.6" y1="26.6" x2="33.3" y2="33.3" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="33.3" y1="6.7" x2="26.6" y2="13.4" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="13.4" y1="26.6" x2="6.7" y2="33.3" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Laseren',
    subtitle: 'Gentle Max Pro',
    description:
      'Permanente ontharing met de meest geavanceerde lasertechnologie. Veilig, effectief en geschikt voor alle huidtypen.',
    from: 'V.A. €55',
    highlights: [
      { name: 'Gezicht', price: '€65' },
      { name: 'Oksels', price: '€65' },
      { name: 'Bikinilijn', price: '€65' },
      { name: 'Benen', price: '€60' },
      { name: 'Full Body Pakket', price: '€350' },
    ],
  },
  {
    id: 'facial',
    icon: (
      <svg width="44" height="44" viewBox="0 0 40 40" fill="none" aria-hidden>
        <ellipse cx="20" cy="21" rx="12" ry="15" stroke="#C9A96E" strokeWidth="1.5" />
        <path d="M15 17 Q20 13 25 17" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <circle cx="15.5" cy="20" r="1.5" fill="#C9A96E" />
        <circle cx="24.5" cy="20" r="1.5" fill="#C9A96E" />
        <path d="M16 26 Q20 29.5 24 26" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M20 6 L20 9" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M26 7.5 L24 10" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M14 7.5 L16 10" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    title: 'Gezichtsbehandeling',
    subtitle: 'Facial Services',
    description:
      'Van diepreinigende klassieke behandelingen tot innovatieve technologieën als HydraFacial, Carbon Laser en Microneedling.',
    from: 'V.A. €45',
    highlights: [
      { name: 'Basis', price: '€45' },
      { name: 'Relaxing', price: '€55' },
      { name: 'Deluxe', price: '€65' },
      { name: 'HydraFacial', price: '€110' },
      { name: 'Combi Deluxe', price: '€199' },
    ],
  },
  {
    id: 'haar',
    icon: (
      <svg width="44" height="44" viewBox="0 0 40 40" fill="none" aria-hidden>
        <path d="M8 12 C8 12 10 8 14 8 C18 8 19 11 20 14 C21 17 22 20 24 22 C26 24 30 25 32 22" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M8 20 C8 20 10 16 14 17 C18 18 19 21 20 23 C21 25 22 28 25 29 C28 30 31 28 32 26" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <path d="M9 28 C9 28 12 25 16 26 C20 27 21 30 23 31 C25 32 28 32 30 30" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" fill="none" />
        <circle cx="32" cy="10" r="3.5" stroke="#C9A96E" strokeWidth="1.5" />
        <line x1="29" y1="10" x2="8" y2="10" stroke="#C9A96E" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    title: 'Haarservices',
    subtitle: 'Haar & Styling',
    description:
      'Professionele balayage, highlights, kleuringen, knippen en styling door ervaren specialisten.',
    from: 'V.A. €15',
    highlights: [
      { name: 'Knippen op lengte', price: '€15' },
      { name: 'Kleuringen', price: 'V.A. €35' },
      { name: 'Highlights', price: 'V.A. €85' },
      { name: 'Babylights', price: 'V.A. €110' },
      { name: 'Balayage', price: 'V.A. €140' },
    ],
  },
]

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
      className={`relative bg-[#FEF6F5] border transition-all duration-400 cursor-pointer group ${
        open
          ? 'border-[#C9A96E]/55 shadow-[0_10px_45px_rgba(201,169,110,0.22)]'
          : 'border-[#EDD5D2]/70 hover:border-[#C9A96E]/45 hover:shadow-[0_8px_35px_rgba(201,169,110,0.15)]'
      }`}
      style={{ borderTop: open ? '2px solid #C9A96E' : '2px solid rgba(201,169,110,0.35)' }}
      onClick={() => setOpen(!open)}
    >
      {/* Gold top accent — upgrades to full opacity on open/hover */}
      <div
        className={`absolute top-0 left-0 right-0 h-0.5 transition-all duration-400 ${
          open
            ? 'bg-gradient-to-r from-[#C9A96E]/40 via-[#C9A96E] to-[#C9A96E]/40 opacity-100'
            : 'bg-gradient-to-r from-transparent via-[#C9A96E] to-transparent opacity-0 group-hover:opacity-80'
        }`}
      />

      <div className="p-8 md:p-10">
        {/* Icon in decorative circle */}
        <div className="mb-7 w-16 h-16 rounded-full bg-[#FDF0EE] border border-[#E8C8C4]/50 flex items-center justify-center">
          {service.icon}
        </div>

        {/* Heading */}
        <div className="mb-4">
          <h3
            className="text-[#3D2B1F] leading-tight mb-1"
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontWeight: 600,
              fontSize: 'clamp(1.5rem, 3vw, 2rem)',
            }}
          >
            {service.title}
          </h3>
          <p
            className="text-[0.62rem] tracking-[0.3em] uppercase text-[#C9A96E]"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
          >
            {service.subtitle}
          </p>
        </div>

        {/* Description */}
        <p
          className="text-[0.85rem] text-[#8B6F6A] leading-[1.75] mb-6"
          style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
        >
          {service.description}
        </p>

        {/* From price + expand toggle */}
        <div className="flex items-center justify-between">
          <span
            className="text-[0.7rem] tracking-[0.2em] uppercase text-[#C9A96E]"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 500 }}
          >
            {service.from}
          </span>
          <button
            className="flex items-center gap-1.5 text-[0.62rem] tracking-[0.25em] uppercase text-[#8B6F6A] hover:text-[#C9A96E] transition-colors"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
          >
            {open ? 'Verbergen' : 'Bekijk behandelingen'}
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.3 }}>
              ↓
            </motion.span>
          </button>
        </div>

        {/* Expandable treatments */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className="mt-6 pt-5 border-t border-[#E8D5B7]/60">
                {service.highlights.map((h, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-[#E8D5B7]/30 last:border-0">
                    <span
                      className="text-[0.82rem] text-[#3D2B1F]"
                      style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
                    >
                      {h.name}
                    </span>
                    <span
                      className="text-[0.82rem] text-[#C9A96E]"
                      style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 500 }}
                    >
                      {h.price}
                    </span>
                  </div>
                ))}
                <a
                  href="#prijslijst"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 inline-block text-[0.62rem] tracking-[0.25em] uppercase text-[#C9A96E] hover:text-[#A67C52] transition-colors underline underline-offset-4"
                  style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
                >
                  Volledige prijslijst →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

export default function Services() {
  return (
    <section id="diensten" className="py-24 md:py-32 px-6" style={{ background: 'radial-gradient(ellipse 175% 105% at -16% -8%, rgba(215,140,135,0.95) 0%, rgba(228,165,160,0.6) 30%, rgba(242,198,194,0.25) 52%, transparent 68%), radial-gradient(ellipse 155% 100% at 116% 112%, rgba(208,132,128,0.9) 0%, rgba(225,160,155,0.55) 32%, rgba(240,192,188,0.22) 54%, transparent 70%), radial-gradient(ellipse 100% 70% at 112% -5%, rgba(222,158,153,0.7) 0%, rgba(238,185,182,0.3) 38%, transparent 58%), radial-gradient(ellipse 90% 65% at -8% 108%, rgba(218,152,147,0.65) 0%, rgba(236,182,178,0.28) 38%, transparent 58%), #FDF0EE' }}>
      <div className="max-w-6xl mx-auto">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-16 md:mb-20"
        >
          <p
            className="text-[0.62rem] tracking-[0.45em] uppercase text-[#C9A96E] mb-4"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
          >
            Wat wij bieden
          </p>
          <h2
            className="text-[#3D2B1F] mb-5"
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontWeight: 600,
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            }}
          >
            Onze Diensten
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C9A96E]/50" />
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
              <path d="M5 0L6.12 3.88L10 5L6.12 6.12L5 10L3.88 6.12L0 5L3.88 3.88L5 0Z" fill="#C9A96E" opacity="0.7" />
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C9A96E]/50" />
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
