'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Contact() {
  const [formState, setFormState] = useState({ naam: '', email: '', bericht: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await fetch('https://formspree.io/f/placeholder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      })
    } catch {}
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse 175% 105% at -16% -8%, rgba(215,140,135,0.95) 0%, rgba(228,165,160,0.6) 28%, rgba(242,198,194,0.26) 50%, transparent 68%),
          radial-gradient(ellipse 155% 100% at 116% 112%, rgba(208,132,128,0.9) 0%, rgba(225,160,155,0.54) 30%, rgba(240,192,188,0.2) 52%, transparent 70%),
          radial-gradient(ellipse 100% 70% at 112% -5%, rgba(222,158,153,0.68) 0%, rgba(238,185,182,0.28) 38%, transparent 58%),
          radial-gradient(ellipse 90% 65% at -8% 108%, rgba(218,152,147,0.62) 0%, rgba(236,182,178,0.24) 38%, transparent 58%),
          #FDF0EE
        `,
      }}
    >
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p
            className="text-[0.62rem] tracking-[0.45em] uppercase text-[#C9A96E] mb-4"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
          >
            Neem contact op
          </p>
          <h2
            className="text-[#3D2B1F] mb-5"
            style={{
              fontFamily: 'var(--font-cormorant), serif',
              fontWeight: 600,
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            }}
          >
            Boek een Afspraak
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#C9A96E]/50" />
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden>
              <path d="M5 0L6.12 3.88L10 5L6.12 6.12L5 10L3.88 6.12L0 5L3.88 3.88L5 0Z" fill="#C9A96E" opacity="0.7" />
            </svg>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#C9A96E]/50" />
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="space-y-8"
          >
            {/* WhatsApp */}
            <div>
              <h3
                className="text-[0.62rem] tracking-[0.35em] uppercase text-[#C9A96E] mb-4"
                style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
              >
                Snel boeken
              </h3>
              <a
                href="https://wa.me/31600000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 w-full py-4 px-6 text-white transition-all duration-300 hover:shadow-[0_6px_25px_rgba(201,169,110,0.45)] hover:-translate-y-0.5 group"
                style={{ background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white" style={{ flexShrink: 0 }} aria-hidden>
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span
                  className="text-[0.72rem] tracking-[0.25em] uppercase"
                  style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 500 }}
                >
                  App ons via WhatsApp
                </span>
              </a>
            </div>

            {/* Address */}
            <div>
              <h3
                className="text-[0.62rem] tracking-[0.35em] uppercase text-[#C9A96E] mb-4"
                style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
              >
                Locatie
              </h3>
              <div className="flex items-start gap-3">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0" aria-hidden>
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#C9A96E" />
                </svg>
                <div>
                  <p
                    className="text-[0.88rem] text-[#3D2B1F] leading-[1.7]"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
                  >
                    Frankenstraat 134<br />
                    6224 GS Maastricht
                  </p>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="pt-4 border-t border-[#E8D5B7]/50">
              <p
                className="text-[0.8rem] text-[#8B6F6A] leading-[1.8] italic"
                style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
              >
                &ldquo;Voor het beste resultaat plannen wij graag een vrijblijvend adviesgesprek in. Neem contact op voor uw persoonlijke behandelplan.&rdquo;
              </p>
            </div>

            {/* Trust items */}
            <div className="pt-2 space-y-4">
              {[
                {
                  label: 'Ma–Za: 10:00–19:00',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <circle cx="12" cy="12" r="9.5" stroke="#C9A96E" strokeWidth="1.4" />
                      <path d="M12 7v5.5l3.5 2" stroke="#C9A96E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  label: 'Gratis adviesgesprek',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <path d="M12 2L13.8 8.2L20 9.5L15.5 14L16.5 20.5L12 17.5L7.5 20.5L8.5 14L4 9.5L10.2 8.2L12 2Z" stroke="#C9A96E" strokeWidth="1.4" strokeLinejoin="round" />
                    </svg>
                  ),
                },
                {
                  label: 'Reactie binnen 24 uur',
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                      <circle cx="12" cy="12" r="9.5" stroke="#C9A96E" strokeWidth="1.4" />
                      <path d="M8 12l3 3 5-6" stroke="#C9A96E" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  ),
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-8 h-8 flex-shrink-0 bg-[#FDF0EE] border border-[#E8D5B7]/60 flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span
                    className="text-[0.82rem] text-[#3D2B1F]"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full min-h-[300px] bg-white/70 border border-[#C9A96E]/40 p-10 text-center">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="mb-5" aria-hidden>
                  <circle cx="20" cy="20" r="18" stroke="#C9A96E" strokeWidth="1.5" />
                  <path d="M12 20L17.5 25.5L28 14" stroke="#C9A96E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3
                  className="text-[#3D2B1F] mb-3"
                  style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 600, fontSize: '1.8rem' }}
                >
                  Bericht verzonden
                </h3>
                <p
                  className="text-[0.85rem] text-[#8B6F6A]"
                  style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
                >
                  Wij nemen zo spoedig mogelijk contact met u op.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/70 backdrop-blur-sm border border-[#E8D5B7]/60 p-8 md:p-10 space-y-6"
              >
                <div>
                  <label
                    htmlFor="naam"
                    className="block text-[0.62rem] tracking-[0.3em] uppercase text-[#8B6F6A] mb-2"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
                  >
                    Naam
                  </label>
                  <input
                    id="naam"
                    type="text"
                    required
                    value={formState.naam}
                    onChange={(e) => setFormState((s) => ({ ...s, naam: e.target.value }))}
                    className="w-full bg-transparent border-b border-[#E8D5B7] py-2.5 text-[0.88rem] text-[#3D2B1F] placeholder-[#C8B8B5] outline-none focus:border-[#C9A96E] transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
                    placeholder="Uw naam"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-[0.62rem] tracking-[0.3em] uppercase text-[#8B6F6A] mb-2"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
                  >
                    E-mailadres
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                    className="w-full bg-transparent border-b border-[#E8D5B7] py-2.5 text-[0.88rem] text-[#3D2B1F] placeholder-[#C8B8B5] outline-none focus:border-[#C9A96E] transition-colors duration-300"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
                    placeholder="uw@email.nl"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bericht"
                    className="block text-[0.62rem] tracking-[0.3em] uppercase text-[#8B6F6A] mb-2"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
                  >
                    Bericht
                  </label>
                  <textarea
                    id="bericht"
                    required
                    rows={4}
                    value={formState.bericht}
                    onChange={(e) => setFormState((s) => ({ ...s, bericht: e.target.value }))}
                    className="w-full bg-transparent border-b border-[#E8D5B7] py-2.5 text-[0.88rem] text-[#3D2B1F] placeholder-[#C8B8B5] outline-none focus:border-[#C9A96E] transition-colors duration-300 resize-none"
                    style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
                    placeholder="Vertel ons welke behandeling u wenst..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 text-[0.65rem] tracking-[0.3em] uppercase text-white transition-all duration-300 hover:shadow-[0_8px_30px_rgba(201,169,110,0.4)] hover:-translate-y-0.5 active:translate-y-0"
                  style={{
                    fontFamily: 'var(--font-raleway), sans-serif',
                    fontWeight: 500,
                    background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)',
                  }}
                >
                  Verstuur bericht
                </button>

                <p
                  className="text-center text-[0.65rem] text-[#B8958F]"
                  style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
                >
                  Of bel / app ons direct via WhatsApp voor snelle service
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-24 pt-12 border-t border-[#E8C8C4]/50">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">

          {/* Brand column */}
          <div>
            <div className="mb-4">
              <span
                className="text-[1.6rem] text-[#3D2B1F] italic block leading-none"
                style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 600 }}
              >
                Sheyda&rsquo;s
              </span>
              <span
                className="text-[0.58rem] tracking-[0.35em] uppercase text-[#8B6F6A]"
                style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
              >
                Beauty Salon
              </span>
            </div>
            <p
              className="text-[0.8rem] text-[#8B6F6A] leading-[1.8] mb-5"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
            >
              Luxe schoonheidssalon in het hart van Maastricht. Specialist in laser, gezichtsbehandelingen en haarservices.
            </p>
            <div className="flex items-center gap-2">
              {[1,2,3,4].map(i => (
                <svg key={i} width="12" height="12" viewBox="0 0 16 16" fill="#C9A96E" aria-hidden>
                  <path d="M8 1L9.8 6.2L16 7.5L11.5 12L12.5 17.5L8 14.5L3.5 17.5L4.5 12L0 7.5L6.2 6.2L8 1Z" />
                </svg>
              ))}
              <svg width="12" height="12" viewBox="0 0 16 16" aria-hidden>
                <defs><linearGradient id="f-star"><stop offset="70%" stopColor="#C9A96E" /><stop offset="70%" stopColor="#E8D5B7" /></linearGradient></defs>
                <path d="M8 1L9.8 6.2L16 7.5L11.5 12L12.5 17.5L8 14.5L3.5 17.5L4.5 12L0 7.5L6.2 6.2L8 1Z" fill="url(#f-star)" />
              </svg>
              <span className="text-[0.7rem] text-[#8B6F6A] ml-1" style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}>
                4.7 Google rating
              </span>
            </div>
          </div>

          {/* Address column */}
          <div>
            <h4
              className="text-[0.58rem] tracking-[0.4em] uppercase text-[#C9A96E] mb-5"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 500 }}
            >
              Locatie
            </h4>
            <div className="flex items-start gap-2.5 mb-4">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="mt-0.5 flex-shrink-0" aria-hidden>
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#C9A96E" />
              </svg>
              <p className="text-[0.82rem] text-[#8B6F6A] leading-[1.7]" style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}>
                Frankenstraat 134<br />
                6224 GS Maastricht
              </p>
            </div>
            <a
              href="https://wa.me/31600000000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[0.8rem] text-[#8B6F6A] hover:text-[#C9A96E] transition-colors duration-300 flex items-center gap-2"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="#C9A96E" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.570-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              +31 6 00 00 00 00
            </a>
          </div>

          {/* Social column */}
          <div>
            <h4
              className="text-[0.58rem] tracking-[0.4em] uppercase text-[#C9A96E] mb-5"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 500 }}
            >
              Volg ons
            </h4>
            <a
              href="https://instagram.com/sheydasbeautysalon"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 group mb-4"
            >
              <div className="w-9 h-9 border border-[#E8C8C4]/60 bg-[#FDF0EE] flex items-center justify-center group-hover:border-[#C9A96E]/60 group-hover:bg-[#FDF0EE] transition-colors duration-300">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="#C9A96E" strokeWidth="1.5" />
                  <circle cx="12" cy="12" r="4.5" stroke="#C9A96E" strokeWidth="1.5" />
                  <circle cx="17.5" cy="6.5" r="1.2" fill="#C9A96E" />
                </svg>
              </div>
              <span
                className="text-[0.82rem] text-[#8B6F6A] group-hover:text-[#C9A96E] transition-colors duration-300"
                style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
              >
                @sheydasbeautysalon
              </span>
            </a>
            <a
              href="#contact"
              className="inline-block mt-3 px-6 py-2.5 text-[0.6rem] tracking-[0.3em] uppercase text-white transition-all duration-300 hover:shadow-[0_4px_18px_rgba(201,169,110,0.4)]"
              style={{
                fontFamily: 'var(--font-raleway), sans-serif',
                fontWeight: 500,
                background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)',
              }}
            >
              Boek nu
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#E8C8C4]/35 pt-6 pb-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <p
            className="text-[0.6rem] tracking-[0.2em] text-[#B8958F]"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
          >
            © {new Date().getFullYear()} Sheyda&rsquo;s Beauty Salon
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[0.6rem] text-[#C9A96E]/50" style={{ fontFamily: 'var(--font-raleway), sans-serif' }}>—</span>
            <p
              className="text-[0.6rem] tracking-[0.15em] text-[#B8958F]"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
            >
              Frankenstraat 134 · 6224 GS Maastricht
            </p>
          </div>
        </div>
      </footer>
    </section>
  )
}
