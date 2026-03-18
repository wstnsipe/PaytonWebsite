import type { Metadata } from 'next'
import { Playfair_Display, DM_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

// ─── Google Fonts ─────────────────────────────────────────────────────────────
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600'],
})

// ─── Site-wide metadata ───────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default:  'Payton Tree Service | ISA Certified Arborist',
    template: '%s | Payton Tree Service',
  },
  description:
    'Expert tree care from Travis Payton, ISA Certified Arborist with ~20 years of professional experience. Tree removal, pruning, cabling, root care, and specialty log milling services.',
  keywords: [
    'tree service',
    'tree removal',
    'arborist',
    'ISA certified arborist',
    'tree pruning',
    'tree cabling',
    'tree care',
    'Payton Tree Service',
    'Travis Payton',
  ],
  authors: [{ name: 'Travis Payton' }],
  creator: 'Payton Tree Service',
  openGraph: {
    type:        'website',
    locale:      'en_US',
    siteName:    'Payton Tree Service',
    title:       'Payton Tree Service | ISA Certified Arborist',
    description: 'Expert tree care from Travis Payton, ISA Certified Arborist with ~20 years of professional experience.',
  },
  robots: {
    index:  true,
    follow: true,
  },
}

// ─── Root layout ─────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
