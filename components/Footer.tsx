import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/se-former" className="text-gray-600 hover:text-primary-600">
                  Se former
                </Link>
              </li>
              <li>
                <Link href="/developper-son-activite" className="text-gray-600 hover:text-primary-600">
                  Développer son activité
                </Link>
              </li>
              <li>
                <Link href="/portraits" className="text-gray-600 hover:text-primary-600">
                  Portraits de traducteurs
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Ressources</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/se-former/decouvrir-le-metier" className="text-gray-600 hover:text-primary-600">
                  Découvrir le métier
                </Link>
              </li>
              <li>
                <Link href="/developper-son-activite/fixer-ses-tarifs" className="text-gray-600 hover:text-primary-600">
                  Fixer ses tarifs
                </Link>
              </li>
              <li>
                <Link href="/developper-son-activite/trouver-clients" className="text-gray-600 hover:text-primary-600">
                  Trouver des clients
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">À propos</h3>
            <p className="text-gray-600 text-sm">
              Ressource pédagogique pour celles et ceux qui souhaitent devenir traducteur ou traductrice professionnel.
            </p>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-200 text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Devenir Traducteur. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}




