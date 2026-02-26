import Link from 'next/link'

export default function Navigation() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container-custom">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-2xl font-bold text-primary-700 hover:text-primary-800">
            Devenir Traducteur
          </Link>
          <div className="flex space-x-6">

            {/* Se former — dropdown */}
            <div className="relative group">
              <Link
                href="/se-former"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1"
              >
                Se former
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg hidden group-hover:block z-50">
                <div className="py-2">
                  <Link href="/se-former/decouvrir-le-metier" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Découvrir le métier
                  </Link>
                  <Link href="/se-former/formations-possibles" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Formations possibles
                  </Link>
                  <Link href="/formation-traduction-en-ligne" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Formation en ligne
                  </Link>
                  <Link href="/formation-traducteur-cned" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Formation CNED
                  </Link>
                  <Link href="/se-former/choisir-specialisation" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Choisir sa spécialisation
                  </Link>
                  <Link href="/se-former/competences-cles" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Compétences clés
                  </Link>
                  <Link href="/se-former/outils-traducteur" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Outils du traducteur
                  </Link>
                </div>
              </div>
            </div>

            {/* Développer son activité — dropdown */}
            <div className="relative group">
              <Link
                href="/developper-son-activite"
                className="text-gray-700 hover:text-primary-600 font-medium transition-colors flex items-center gap-1"
              >
                Développer son activité
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              <div className="absolute top-full left-0 mt-1 w-64 bg-white border border-gray-200 rounded-lg shadow-lg hidden group-hover:block z-50">
                <div className="py-2">
                  <Link href="/tarif-traducteur" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Tarif traducteur
                  </Link>
                  <Link href="/devis-traduction" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Devis traduction
                  </Link>
                  <Link href="/cv-traducteur" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    CV traducteur
                  </Link>
                  <Link href="/developper-son-activite/trouver-clients" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Trouver des clients
                  </Link>
                  <Link href="/developper-son-activite/visibilite-en-ligne" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Visibilité en ligne
                  </Link>
                  <Link href="/developper-son-activite/rentabilite" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Rentabilité
                  </Link>
                  <Link href="/temoignage-clients" className="block px-4 py-2 text-sm text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                    Témoignages clients
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/portraits"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Portraits
            </Link>
          </div>
        </div>
      </div>
    </nav>
  )
}
