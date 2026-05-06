'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

const tabs = ['Laseren', 'Gezichtsbehandeling', 'Haarservices'] as const
type Tab = typeof tabs[number]

const laserData = {
  sections: [
    {
      title: 'Losse Zones',
      items: [
        { name: 'Gezicht', price: '€65' },
        { name: 'Oksels', price: '€65' },
        { name: 'Armen', price: '€80' },
        { name: 'Buik (incl. tepels)', price: '€85' },
        { name: 'Rug', price: '€85' },
        { name: 'Nek – Haarlijn', price: '€55' },
        { name: 'Bikinilijn (incl. bilnaad)', price: '€65' },
        { name: 'Benen', price: '€60' },
        { name: 'Gehele benen (incl. voeten)', price: '€140' },
        { name: 'Full Body Pakket (incl. Gezicht)', price: '€350' },
      ],
    },
    {
      title: 'Pakketten',
      items: [
        { name: 'Oksels + Bikinilijn (incl. Bilnaad)', price: '€115' },
        { name: 'Gezicht + Bikinilijn (incl. bilnaad)', price: '€115' },
        { name: 'Oksels + Armen', price: '€125' },
        { name: 'Gehele benen + bikinilijn (incl. Bilnaad)', price: '€185' },
        { name: 'Gezicht + oksels + bikinilijn (incl. Bilnaad)', price: '€170' },
      ],
    },
  ],
}

const facialData = {
  sections: [
    {
      title: '',
      items: [
        {
          name: 'Gezicht Behandeling – Basis',
          price: '€45',
          sub: 'Stomen met diepreinigend masker · Verwijderen van onzuiverheden · Scrub - masker - dagcrème',
        },
        {
          name: 'Gezicht Behandeling – Relaxing',
          price: '€55',
          sub: 'Epileren van de wenkbrauwen · Stomen met diepreinigend masker · Verwijderen van onzuiverheden · Scrub - masker - dagcrème',
        },
        {
          name: 'Gezichtsbehandeling – Deluxe',
          price: '€65',
          sub: 'Epileren van de wenkbrauwen · Stomen met diepreinigend masker · Verwijderen van onzuiverheden · Scrub - Gelaatsmassage - masker - dagcrème',
        },
        { name: 'Gezichtsbehandeling – Algae Peeling', price: 'V.A. €85' },
        { name: 'Gezichtsbehandeling – Carbonlaser', price: '€110' },
        { name: 'Gezichtsbehandeling – Microneedling', price: '€110' },
        { name: 'Gezichtsbehandeling – HydraFacial', price: '€110' },
        {
          name: 'Combi Deluxe Behandeling',
          price: '€199',
          sub: 'HydraFacial · Carbon Laser · Microneedling',
        },
      ],
    },
  ],
}

const haarData = {
  sections: [
    {
      title: 'Balayage',
      items: [
        { name: 'Balayage – Kort haar', price: '€140' },
        { name: 'Balayage – Middel lang haar', price: '€180' },
        { name: 'Balayage – Lang haar', price: '€220' },
      ],
    },
    {
      title: 'Highlights & Babylights',
      items: [
        { name: 'Highlights – Kort haar', price: '€85' },
        { name: 'Highlights – Middel lang haar', price: '€125' },
        { name: 'Highlights – Lang haar', price: '€160' },
        { name: 'Babylights – Kort haar', price: '€110' },
        { name: 'Babylights – Middel lang haar', price: '€150' },
        { name: 'Babylights – Lang haar', price: '€185' },
      ],
    },
    {
      title: 'Kleuringen',
      items: [
        { name: 'Uitgroei', price: '€35' },
        { name: 'Kort haar', price: '€55' },
        { name: 'Middel lang haar', price: '€75' },
        { name: 'Lang haar', price: '€95' },
      ],
    },
    {
      title: 'Knippen',
      items: [
        { name: 'Laagjes – Kort haar', price: '€25' },
        { name: 'Laagjes – Middel lang haar', price: '€35' },
        { name: 'Laagjes – Lang haar', price: '€45' },
        { name: 'Op lengte', price: '€15' },
      ],
    },
    {
      title: 'Wassen & Föhnen',
      items: [
        { name: 'Kort haar', price: '€25' },
        { name: 'Middel lang haar', price: '€35' },
        { name: 'Lang haar', price: '€45' },
      ],
    },
  ],
}

const tabData: Record<Tab, typeof laserData> = {
  Laseren: laserData,
  Gezichtsbehandeling: facialData,
  Haarservices: haarData,
}

const tabNote: Record<Tab, string> = {
  Laseren: 'Wilt u een specifieke zone laseren die niet in de lijst staat? Neem contact op voor een persoonlijk adviesgesprek.',
  Gezichtsbehandeling: '',
  Haarservices: '',
}

function PriceRow({ item, index }: { item: { name: string; price: string; sub?: string }; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="flex items-start justify-between gap-4 py-3.5 border-b border-[#E8D5B7]/45 last:border-0 group"
    >
      <div className="flex-1 min-w-0">
        <p
          className="text-[0.88rem] text-[#3D2B1F] group-hover:text-[#8B6F6A] transition-colors"
          style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
        >
          {item.name}
        </p>
        {item.sub && (
          <p
            className="text-[0.72rem] text-[#B8958F] mt-0.5 leading-[1.5]"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
          >
            {item.sub}
          </p>
        )}
      </div>
      <span
        className="text-[1rem] text-[#C9A96E] whitespace-nowrap flex-shrink-0 pt-0.5"
        style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 500 }}
      >
        {item.price}
      </span>
    </motion.div>
  )
}

export default function Prijslijst() {
  const [activeTab, setActiveTab] = useState<Tab>('Laseren')

  const data = tabData[activeTab]
  const note = tabNote[activeTab]

  return (
    <section
      id="prijslijst"
      className="py-24 md:py-32 px-6 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 185% 108% at -16% -8%, rgba(215,140,135,0.98) 0%, rgba(228,165,160,0.65) 26%, rgba(242,198,194,0.3) 50%, transparent 68%),
          radial-gradient(ellipse 165% 105% at 116% 112%, rgba(208,132,128,0.95) 0%, rgba(222,155,150,0.6) 28%, rgba(240,192,188,0.25) 52%, transparent 70%),
          radial-gradient(ellipse 110% 75% at 114% -6%, rgba(222,158,153,0.75) 0%, rgba(238,185,182,0.35) 36%, transparent 58%),
          radial-gradient(ellipse 100% 70% at -8% 110%, rgba(218,152,147,0.7) 0%, rgba(236,182,178,0.3) 38%, transparent 58%),
          radial-gradient(ellipse 52% 44% at 97% 4%, rgba(201,169,110,0.38) 0%, transparent 52%),
          #FAF8F5
        `,
      }}
    >
      {/* Decorative gold corner */}
      <div className="absolute top-0 right-0 w-32 h-32 pointer-events-none opacity-30">
        <svg viewBox="0 0 128 128" fill="none" className="w-full h-full">
          <path d="M128 0 Q64 64 0 128" stroke="#C9A96E" strokeWidth="0.5" opacity="0.6" />
          <path d="M128 30 Q98 64 64 128" stroke="#C9A96E" strokeWidth="0.5" opacity="0.4" />
          <circle cx="118" cy="10" r="1.5" fill="#C9A96E" opacity="0.8" />
          <circle cx="108" cy="5" r="1" fill="#C9A96E" opacity="0.6" />
          <circle cx="123" cy="22" r="1" fill="#C9A96E" opacity="0.5" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <p
            className="text-[0.62rem] tracking-[0.45em] uppercase text-[#C9A96E] mb-4"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
          >
            Transparante tarieven
          </p>
          <h2
            className="text-[#3D2B1F]"
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontWeight: 600,
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            }}
          >
            Prijslijst
          </h2>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="flex flex-col sm:flex-row gap-2 sm:gap-0 mb-10 border border-[#E8D5B7]/70 p-1 bg-white/60"
        >
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-4 text-[0.65rem] tracking-[0.25em] uppercase transition-all duration-300 ${
                activeTab === tab
                  ? 'text-white shadow-sm'
                  : 'text-[#8B6F6A] hover:text-[#C9A96E]'
              }`}
              style={{
                fontFamily: 'var(--font-raleway), sans-serif',
                fontWeight: 500,
                background: activeTab === tab
                  ? 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)'
                  : 'transparent',
              }}
            >
              {tab}
            </button>
          ))}
        </motion.div>

        {/* Price content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-white/70 backdrop-blur-sm border border-[#E8D5B7]/60 p-8 md:p-10"
        >
          {activeTab === 'Laseren' && (
            <div className="mb-4 flex items-center gap-3">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                <circle cx="9" cy="9" r="7.5" stroke="#C9A96E" strokeWidth="1" />
                <path d="M9 3L9 9.5L12.5 13" stroke="#C9A96E" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <p
                className="text-[0.72rem] tracking-[0.2em] uppercase text-[#C9A96E]"
                style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
              >
                Gentle Max Pro · Gecertificeerde Behandelaar
              </p>
            </div>
          )}

          {data.sections.map((section, si) => (
            <div key={si} className={si > 0 ? 'mt-10' : ''}>
              {section.title && (
                <div className="flex items-center gap-4 mb-5">
                  <h3
                    className="text-[#3D2B1F] whitespace-nowrap"
                    style={{
                      fontFamily: 'var(--font-cormorant), serif',
                      fontWeight: 600,
                      fontSize: '1.25rem',
                      letterSpacing: '0.02em',
                    }}
                  >
                    {section.title}
                  </h3>
                  <div className="flex-1 h-px bg-gradient-to-r from-[#C9A96E]/40 to-transparent" />
                </div>
              )}
              <div>
                {section.items.map((item, ii) => (
                  <PriceRow key={ii} item={item} index={ii} />
                ))}
              </div>
            </div>
          ))}

          {note && (
            <p
              className="mt-8 text-[0.78rem] text-[#B8958F] italic leading-relaxed border-t border-[#E8D5B7]/40 pt-6"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
            >
              {note}
            </p>
          )}
        </motion.div>

        {/* Book CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center mt-10"
        >
          <a
            href="#contact"
            className="inline-block px-10 py-3.5 text-[0.65rem] tracking-[0.3em] uppercase text-white transition-all duration-300 hover:shadow-[0_8px_30px_rgba(201,169,110,0.4)] hover:-translate-y-0.5"
            style={{
              fontFamily: 'var(--font-raleway), sans-serif',
              fontWeight: 500,
              background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)',
            }}
          >
            Boek een afspraak
          </a>
        </motion.div>
      </div>
    </section>
  )
}
