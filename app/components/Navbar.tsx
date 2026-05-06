'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Diensten', href: '#diensten' },
  { label: 'Prijslijst', href: '#prijslijst' },
  { label: 'Over Ons', href: '#over-ons' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[#C9A96E]/20 shadow-[0_2px_30px_rgba(61,43,31,0.06)]'
          : 'border-b border-transparent'
      }`}
      style={{
        backgroundColor: scrolled ? 'rgba(253,240,238,0.95)' : 'rgba(253,240,238,0.85)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex flex-col leading-tight group">
          <span
            className="text-[1.6rem] text-[#3D2B1F] group-hover:text-[#C9A96E] transition-colors duration-300"
            style={{ fontFamily: 'var(--font-cormorant), serif', fontWeight: 600, fontStyle: 'italic' }}
          >
            Sheyda&rsquo;s
          </span>
          <span
            className="text-[0.6rem] tracking-[0.35em] text-[#8B6F6A] uppercase"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
          >
            Beauty Salon
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-[0.7rem] tracking-[0.25em] uppercase text-[#8B6F6A] hover:text-[#C9A96E] transition-colors duration-300 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-[#C9A96E] after:transition-all after:duration-300 hover:after:w-full"
              style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
            >
              {item.label}
            </a>
          ))}
          <a
            href="https://wa.me/31600000000"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 text-[0.65rem] tracking-[0.3em] uppercase text-white transition-all duration-300 hover:shadow-[0_4px_20px_rgba(201,169,110,0.45)] hover:-translate-y-0.5"
            style={{
              fontFamily: 'var(--font-raleway), sans-serif',
              fontWeight: 500,
              background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)',
            }}
          >
            Boek nu
          </a>
        </nav>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8 relative"
          aria-label="Menu openen"
        >
          <span
            className={`block w-6 h-px bg-[#C9A96E] transition-all duration-300 origin-center ${
              menuOpen ? 'rotate-45 translate-y-[6px]' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#C9A96E] transition-all duration-300 ${
              menuOpen ? 'opacity-0 scale-x-0' : ''
            }`}
          />
          <span
            className={`block w-6 h-px bg-[#C9A96E] transition-all duration-300 origin-center ${
              menuOpen ? '-rotate-45 -translate-y-[6px]' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#FAF5F0]/98 backdrop-blur-md border-b border-[#C9A96E]/15"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[0.7rem] tracking-[0.3em] uppercase text-[#8B6F6A] hover:text-[#C9A96E] transition-colors py-1"
                  style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
                >
                  {item.label}
                </a>
              ))}
              <a
                href="https://wa.me/31600000000"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 py-3 text-[0.65rem] tracking-[0.3em] uppercase text-white text-center"
                style={{
                  fontFamily: 'var(--font-raleway), sans-serif',
                  fontWeight: 500,
                  background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)',
                }}
              >
                Boek nu
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
