import type { Metadata } from 'next'
import { Inter, Source_Serif_4, IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { SITE_URL } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sourceSerif = Source_Serif_4({ subsets: ['latin'], variable: '--font-display' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  other: {
    'linkuma-site-verification': 'linkuma-verif-a1683ada184dbfebb313f4ee',
  },
  title: 'Devenir Traducteur - Guide complet pour se former et développer son activité',
  description: 'Ressource pédagogique pour celles et ceux qui veulent devenir traducteur ou traductrice. Guides et conseils pour se former et développer son activité.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr">
      <head>
        <script src="https://mesure.timevo.io/api/script.js" data-site-id="0542c3c0cd83" defer />
      </head>
      <body className={`${inter.variable} ${sourceSerif.variable} ${plexMono.variable} min-h-screen flex flex-col font-sans bg-stone-50`}>
        <Navigation />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
