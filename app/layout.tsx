import type { Metadata } from 'next'
import { Cormorant_Garamond, Raleway } from 'next/font/google'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const raleway = Raleway({
  variable: '--font-raleway',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: "Sheyda's Beauty Salon | Luxe Schoonheidssalon Maastricht",
  description:
    'Premium schoonheidssalon in Maastricht. Specialist in Gentle Max Pro laser ontharing, luxe gezichtsbehandelingen en professionele haarservices. Frankenstraat 134.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" className={`${cormorant.variable} ${raleway.variable}`}>
      <body>{children}</body>
    </html>
  )
}
