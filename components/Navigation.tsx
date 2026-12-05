'use client'

import { useState } from 'react'
import Link from 'next/link'

const seFormerLinks = [
  { href: '/se-former/decouvrir-le-metier', label: 'Découvrir le métier' },
  { href: '/se-former/formations-possibles', label: 'Formations possibles' },
  { href: '/formation-traduction-en-ligne', label: 'Formation en ligne' },
  { href: '/formation-traducteur-cned', label: 'Formation CNED' },
  { href: '/devenir-traducteur-assermente', label: 'Devenir traducteur assermenté' },
  { href: '/devenir-interprete-judiciaire', label: 'Devenir interprète judiciaire' },
  { href: '/devenir-traducteur-sans-diplome', label: 'Devenir traducteur sans diplôme' },
  { href: '/se-former/choisir-specialisation', label: 'Choisir sa spécialisation' },
  { href: '/se-former/competences-cles', label: 'Compétences clés' },
  { href: '/se-former/outils-traducteur', label: 'Outils du traducteur' },
]

const developperLinks = [
  { href: '/tarif-traducteur', label: 'Tarif traducteur' },
  { href: '/devis-traduction', label: 'Devis traduction' },
  { href: '/cv-traducteur', label: 'CV traducteur' },
  { href: '/developper-son-activite/trouver-clients', label: 'Trouver des clients' },
  { href: '/developper-son-activite/visibilite-en-ligne', label: 'Visibilité en ligne' },
  { href: '/developper-son-activite/rentabilite', label: 'Rentabilité' },
  { href: '/temoignage-clients', label: 'Témoignages clients' },
]

export default function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null)

  const toggleMobileDropdown = (name: string) => {
    setMobileDropdown(mobileDropdown === name ? null : name)
  }

  return (
    <nav className="bg-stone-50 border-b border-stone-900/[0.08] sticky top-0 z-50">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-semibold font-display text-primary-800 hover:text-primary-900">
            Devenir Traducteur
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center space-x-6">

            {/* Se former dropdown */}
            <div className="relative group">
              <Link
                href="/se-former"
                className="text-stone-700 hover:text-stone-900 text-[15px] font-medium transition-colors flex items-center gap-1"
              >
                Se former
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-stone-900/[0.08] hidden group-hover:block z-50">
                <div className="py-2 px-1">
                  {seFormerLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-3 py-2 text-sm text-stone-700 hover:bg-stone-100 hover:text-stone-900 rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Developper dropdown */}
            <div className="relative group">
              <Link
                href="/developper-son-activite"
                className="text-stone-700 hover:text-stone-900 text-[15px] font-medium transition-colors flex items-center gap-1"
              >
                Développer son activité
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-stone-900/[0.08] hidden group-hover:block z-50">
                <div className="py-2 px-1">
                  {developperLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="block px-3 py-2 text-sm text-stone-700 hover:bg-stone-100 hover:text-stone-900 rounded-lg transition-colors"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/blog"
              className="text-stone-700 hover:text-stone-900 text-[15px] font-medium transition-colors"
            >
              Blog
            </Link>
          </div>

          {/* Hamburger button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-stone-600 hover:text-stone-900 transition-colors"
            aria-label="Menu"
          >
            {mobileOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-stone-100 bg-stone-50">
          <div className="container-custom py-4 space-y-1">

            {/* Se former mobile */}
            <div>
              <button
                onClick={() => toggleMobileDropdown('former')}
                className="w-full flex items-center justify-between px-3 py-3 text-stone-700 font-medium rounded-lg hover:bg-stone-100"
              >
                Se former
                <svg className={`w-4 h-4 transition-transform ${mobileDropdown === 'former' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileDropdown === 'former' && (
                <div className="pl-4 space-y-1">
                  <Link href="/se-former" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-stone-900 rounded-lg hover:bg-stone-100">
                    Vue d&apos;ensemble
                  </Link>
                  {seFormerLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2 text-sm text-stone-600 rounded-lg hover:bg-stone-100 hover:text-stone-900"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Developper mobile */}
            <div>
              <button
                onClick={() => toggleMobileDropdown('developper')}
                className="w-full flex items-center justify-between px-3 py-3 text-stone-700 font-medium rounded-lg hover:bg-stone-100"
              >
                Développer son activité
                <svg className={`w-4 h-4 transition-transform ${mobileDropdown === 'developper' ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {mobileDropdown === 'developper' && (
                <div className="pl-4 space-y-1">
                  <Link href="/developper-son-activite" onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-stone-900 rounded-lg hover:bg-stone-100">
                    Vue d&apos;ensemble
                  </Link>
                  {developperLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2 text-sm text-stone-600 rounded-lg hover:bg-stone-100 hover:text-stone-900"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 text-stone-700 font-medium rounded-lg hover:bg-stone-100"
            >
              Blog
            </Link>
          </div>
        </div>
      )}
    </nav>
  )
}
