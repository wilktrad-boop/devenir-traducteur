import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-16">
      <div className="container-custom py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Se former</h3>
            <ul className="space-y-2">
              <li><Link href="/se-former/decouvrir-le-metier" className="text-gray-600 hover:text-primary-600">Découvrir le métier</Link></li>
              <li><Link href="/se-former/formations-possibles" className="text-gray-600 hover:text-primary-600">Formations possibles</Link></li>
              <li><Link href="/se-former/choisir-specialisation" className="text-gray-600 hover:text-primary-600">Choisir sa spécialisation</Link></li>
              <li><Link href="/se-former/competences-cles" className="text-gray-600 hover:text-primary-600">Compétences clés</Link></li>
              <li><Link href="/se-former/outils-traducteur" className="text-gray-600 hover:text-primary-600">Outils du traducteur</Link></li>
              <li><Link href="/formation-traduction-en-ligne" className="text-gray-600 hover:text-primary-600">Formation en ligne</Link></li>
              <li><Link href="/formation-traducteur-cned" className="text-gray-600 hover:text-primary-600">Formation CNED</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Développer son activité</h3>
            <ul className="space-y-2">
              <li><Link href="/tarif-traducteur" className="text-gray-600 hover:text-primary-600">Tarif traducteur</Link></li>
              <li><Link href="/devis-traduction" className="text-gray-600 hover:text-primary-600">Devis traduction</Link></li>
              <li><Link href="/cv-traducteur" className="text-gray-600 hover:text-primary-600">CV traducteur</Link></li>
              <li><Link href="/developper-son-activite/trouver-clients" className="text-gray-600 hover:text-primary-600">Trouver des clients</Link></li>
              <li><Link href="/developper-son-activite/visibilite-en-ligne" className="text-gray-600 hover:text-primary-600">Visibilité en ligne</Link></li>
              <li><Link href="/developper-son-activite/rentabilite" className="text-gray-600 hover:text-primary-600">Rentabilité</Link></li>
              <li><Link href="/temoignage-clients" className="text-gray-600 hover:text-primary-600">Témoignages clients</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Ressources pratiques</h3>
            <ul className="space-y-2">
              <li><Link href="/calcul-echeance-facture" className="text-gray-600 hover:text-primary-600">Calcul échéance facture</Link></li>
              <li><Link href="/cfe-traducteur-freelance" className="text-gray-600 hover:text-primary-600">CFE traducteur</Link></li>
              <li><Link href="/logo-traducteur" className="text-gray-600 hover:text-primary-600">Logo traducteur</Link></li>
              <li><Link href="/scammer-traduction" className="text-gray-600 hover:text-primary-600">Arnaques en traduction</Link></li>
              <li><Link href="/traduire-conditions-generales-de-vente" className="text-gray-600 hover:text-primary-600">Traduire des CGV</Link></li>
              <li><Link href="/portraits" className="text-gray-600 hover:text-primary-600">Portraits de traducteurs</Link></li>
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
