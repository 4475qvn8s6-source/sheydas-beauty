'use client'
import { motion } from 'framer-motion'

const sparkles = [
  { x: '11%', y: '18%', size: 3, delay: 0 },
  { x: '87%', y: '14%', size: 2, delay: 0.6 },
  { x: '78%', y: '78%', size: 3, delay: 1.1 },
  { x: '6%', y: '82%', size: 2, delay: 0.4 },
  { x: '94%', y: '58%', size: 2, delay: 1.7 },
  { x: '22%', y: '65%', size: 2, delay: 0.9 },
  { x: '63%', y: '9%', size: 3, delay: 0.2 },
  { x: '48%', y: '88%', size: 2, delay: 1.4 },
  { x: '84%', y: '38%', size: 2, delay: 0.7 },
  { x: '33%', y: '28%', size: 3, delay: 1.9 },
  { x: '55%', y: '50%', size: 2, delay: 2.1 },
  { x: '16%', y: '42%', size: 2, delay: 1.3 },
]

// Brand-matched: bold rose marble blobs at all 4 corners, cream center
const marbleBg = `
  radial-gradient(ellipse 200% 110% at -18% -10%, rgba(215,140,135,1) 0%, rgba(225,162,158,0.95) 14%, rgba(238,188,185,0.65) 32%, rgba(248,218,216,0.25) 50%, transparent 65%),
  radial-gradient(ellipse 185% 115% at 118% 118%, rgba(208,132,128,1) 0%, rgba(220,155,150,0.95) 14%, rgba(235,182,178,0.62) 34%, rgba(248,216,213,0.22) 52%, transparent 67%),
  radial-gradient(ellipse 120% 80% at 110% -5%, rgba(225,158,153,0.82) 0%, rgba(238,188,185,0.45) 28%, rgba(248,218,215,0.15) 48%, transparent 64%),
  radial-gradient(ellipse 110% 75% at -10% 108%, rgba(222,155,150,0.76) 0%, rgba(238,185,182,0.42) 30%, rgba(248,215,212,0.12) 50%, transparent 65%),
  radial-gradient(ellipse 60% 48% at 97% 3%, rgba(201,169,110,0.42) 0%, rgba(201,169,110,0.12) 44%, transparent 60%),
  radial-gradient(ellipse 55% 42% at 1% 98%, rgba(201,169,110,0.36) 0%, rgba(201,169,110,0.1) 44%, transparent 60%),
  #FEFAF8
`.trim()

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: marbleBg }}
    >
      {/* Curved marble veins + glitter sparkle — matches brand asset style */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden>
        {/* Primary vein: sweeps from top-right across to left */}
        <path d="M 1460 -15 C 1300 45, 1140 22, 970 88 C 800 154, 640 82, 460 138 C 310 182, 160 215, -20 272"
          stroke="#C9A96E" strokeWidth="5" fill="none" opacity="0.72" strokeLinecap="round"/>
        {/* Bright highlight on primary vein */}
        <path d="M 1460 -15 C 1300 45, 1140 22, 970 88 C 800 154, 640 82, 460 138 C 310 182, 160 215, -20 272"
          stroke="#F0E0B0" strokeWidth="1.5" fill="none" opacity="0.55" strokeLinecap="round"/>

        {/* Secondary vein: slightly offset parallel */}
        <path d="M 1460 55 C 1290 108, 1140 82, 975 148 C 810 214, 658 148, 488 200 C 348 240, 195 268, 30 318"
          stroke="#C9A96E" strokeWidth="3" fill="none" opacity="0.52" strokeLinecap="round"/>
        <path d="M 1460 55 C 1290 108, 1140 82, 975 148 C 810 214, 658 148, 488 200 C 348 240, 195 268, 30 318"
          stroke="#E8D5A0" strokeWidth="1" fill="none" opacity="0.38" strokeLinecap="round"/>

        {/* Tertiary thin vein — upper area */}
        <path d="M 1460 -60 C 1360 -10, 1220 8, 1080 55 C 940 102, 820 60, 680 100 C 560 134, 440 118, 300 152"
          stroke="#D4B87A" strokeWidth="2" fill="none" opacity="0.45" strokeLinecap="round"/>

        {/* Bottom-right vein cluster */}
        <path d="M 1460 940 C 1360 878, 1230 908, 1090 852 C 950 796, 820 840, 700 790"
          stroke="#C9A96E" strokeWidth="5" fill="none" opacity="0.72" strokeLinecap="round"/>
        <path d="M 1460 940 C 1360 878, 1230 908, 1090 852 C 950 796, 820 840, 700 790"
          stroke="#F0E0B0" strokeWidth="1.5" fill="none" opacity="0.5" strokeLinecap="round"/>
        <path d="M 1460 980 C 1380 928, 1265 952, 1130 902 C 995 852, 875 882, 760 840"
          stroke="#C9A96E" strokeWidth="2.5" fill="none" opacity="0.5" strokeLinecap="round"/>
        <path d="M 1460 980 C 1380 928, 1265 952, 1130 902 C 995 852, 875 882, 760 840"
          stroke="#E8D5A0" strokeWidth="0.8" fill="none" opacity="0.36" strokeLinecap="round"/>

        {/* Left-side vein cluster (top-left corner area) */}
        <path d="M -20 -10 C 40 80, 20 160, 60 260 C 100 360, 40 420, 80 520"
          stroke="#C9A96E" strokeWidth="3.5" fill="none" opacity="0.55" strokeLinecap="round"/>
        <path d="M -20 -10 C 40 80, 20 160, 60 260 C 100 360, 40 420, 80 520"
          stroke="#E8D5A0" strokeWidth="1" fill="none" opacity="0.38" strokeLinecap="round"/>

        {/* Glitter sparkle dots — primary vein path */}
        <circle cx="1400" cy="8" r="4" fill="#F0E0B0" opacity="0.9"/>
        <circle cx="1380" cy="14" r="2.5" fill="#E8D5A0" opacity="0.85"/>
        <circle cx="1310" cy="34" r="3" fill="#C9A96E" opacity="0.8"/>
        <circle cx="1220" cy="28" r="3.5" fill="#F0E0B0" opacity="0.88"/>
        <circle cx="1140" cy="48" r="2.5" fill="#D4B87A" opacity="0.78"/>
        <circle cx="1050" cy="66" r="4" fill="#F0E0B0" opacity="0.9"/>
        <circle cx="968" cy="88" r="2.5" fill="#C9A96E" opacity="0.8"/>
        <circle cx="878" cy="106" r="3.5" fill="#F0E0B0" opacity="0.85"/>
        <circle cx="798" cy="112" r="2.5" fill="#D4B87A" opacity="0.75"/>
        <circle cx="718" cy="98" r="3.5" fill="#F0E0B0" opacity="0.88"/>
        <circle cx="625" cy="118" r="2.5" fill="#C9A96E" opacity="0.78"/>
        <circle cx="530" cy="128" r="3" fill="#F0E0B0" opacity="0.82"/>
        <circle cx="440" cy="148" r="2" fill="#D4B87A" opacity="0.7"/>
        <circle cx="348" cy="166" r="3.5" fill="#F0E0B0" opacity="0.82"/>
        <circle cx="258" cy="188" r="2.5" fill="#C9A96E" opacity="0.72"/>
        <circle cx="158" cy="210" r="3" fill="#F0E0B0" opacity="0.78"/>

        {/* Glitter dots — bottom-right vein */}
        <circle cx="1418" cy="912" r="4" fill="#F0E0B0" opacity="0.88"/>
        <circle cx="1345" cy="876" r="3" fill="#C9A96E" opacity="0.82"/>
        <circle cx="1268" cy="892" r="3.5" fill="#F0E0B0" opacity="0.88"/>
        <circle cx="1188" cy="864" r="2.5" fill="#D4B87A" opacity="0.75"/>
        <circle cx="1102" cy="846" r="4" fill="#F0E0B0" opacity="0.9"/>
        <circle cx="1010" cy="816" r="2.5" fill="#C9A96E" opacity="0.78"/>
        <circle cx="920" cy="836" r="3" fill="#F0E0B0" opacity="0.82"/>
        <circle cx="832" cy="808" r="2.5" fill="#D4B87A" opacity="0.72"/>
        <circle cx="742" cy="792" r="3" fill="#C9A96E" opacity="0.75"/>

        {/* Glitter dots — left vein */}
        <circle cx="42" cy="72" r="3" fill="#F0E0B0" opacity="0.82"/>
        <circle cx="28" cy="155" r="2.5" fill="#C9A96E" opacity="0.75"/>
        <circle cx="52" cy="245" r="3.5" fill="#F0E0B0" opacity="0.85"/>
        <circle cx="88" cy="342" r="2.5" fill="#D4B87A" opacity="0.7"/>
      </svg>

      {/* Animated gold sparkle dots */}
      {sparkles.map((s, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: s.x,
            top: s.y,
            width: s.size + 1,
            height: s.size + 1,
            backgroundColor: '#C9A96E',
            boxShadow: `0 0 ${(s.size + 1) * 4}px ${s.size + 1}px rgba(201,169,110,0.6)`,
          }}
          animate={{ opacity: [0.25, 1, 0.25], scale: [0.6, 1.5, 0.6] }}
          transition={{
            duration: 2.8 + s.delay * 0.3,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Hero content */}
      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        {/* Top ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center justify-center gap-5 mb-7"
        >
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent via-[#C9A96E] to-[#C9A96E]" />
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
            <path d="M7 0L8.56 5.44L14 7L8.56 8.56L7 14L5.44 8.56L0 7L5.44 5.44L7 0Z" fill="#C9A96E" />
          </svg>
          <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent via-[#C9A96E] to-[#C9A96E]" />
        </motion.div>

        {/* Location tag */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="text-[0.62rem] tracking-[0.45em] uppercase text-[#C9A96E] mb-5"
          style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
        >
          Luxe Schoonheidssalon &nbsp;·&nbsp; Maastricht
        </motion.p>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.5 }}
          className="leading-none text-[#3D2B1F] mb-1"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontWeight: 600,
            fontSize: 'clamp(3.5rem, 10vw, 7.5rem)',
            letterSpacing: '-0.01em',
          }}
        >
          Sheyda&rsquo;s
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.68 }}
          className="leading-none text-[#3D2B1F] mb-9"
          style={{
            fontFamily: 'var(--font-cormorant), serif',
            fontWeight: 400,
            fontStyle: 'italic',
            fontSize: 'clamp(2rem, 6vw, 4.5rem)',
          }}
        >
          Beauty Salon
        </motion.h2>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-[0.95rem] text-[#8B6F6A] mb-9 leading-[1.8]"
          style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 300 }}
        >
          Uw bestemming voor luxe schoonheidszorg,
          <br />
          laser specialisaties &amp; professionele haarservices.
        </motion.p>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex items-center justify-center gap-3 mb-9"
        >
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9A96E]/45" />
          <div className="w-1 h-1 rounded-full bg-[#C9A96E]/55" />
          <div className="w-1 h-1 rounded-full bg-[#C9A96E]/30" />
          <div className="w-1 h-1 rounded-full bg-[#C9A96E]/55" />
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9A96E]/45" />
        </motion.div>

        {/* CTA */}
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          whileHover={{ scale: 1.04, boxShadow: '0 10px 35px rgba(201,169,110,0.4)' }}
          whileTap={{ scale: 0.97 }}
          className="inline-block px-11 py-4 text-[0.65rem] tracking-[0.35em] uppercase text-white transition-shadow"
          style={{
            fontFamily: 'var(--font-raleway), sans-serif',
            fontWeight: 500,
            background: 'linear-gradient(135deg, #C9A96E 0%, #A67C52 100%)',
          }}
        >
          Boek een afspraak
        </motion.a>

        {/* Secondary CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="mt-5"
        >
          <a
            href="#diensten"
            className="text-[0.62rem] tracking-[0.35em] uppercase text-[#8B6F6A] hover:text-[#C9A96E] transition-colors duration-300"
            style={{ fontFamily: 'var(--font-raleway), sans-serif', fontWeight: 400 }}
          >
            Ontdek onze diensten
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-[#C9A96E] to-transparent"
        />
      </motion.div>
    </section>
  )
}
