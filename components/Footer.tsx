import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300 mt-16">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-lg">Se former</h3>
            <ul className="space-y-2.5">
              <li><Link href="/se-former/decouvrir-le-metier" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Découvrir le métier</Link></li>
              <li><Link href="/se-former/formations-possibles" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Formations possibles</Link></li>
              <li><Link href="/se-former/choisir-specialisation" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Choisir sa spécialisation</Link></li>
              <li><Link href="/se-former/competences-cles" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Compétences clés</Link></li>
              <li><Link href="/se-former/outils-traducteur" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Outils du traducteur</Link></li>
              <li><Link href="/formation-traduction-en-ligne" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Formation en ligne</Link></li>
              <li><Link href="/formation-traducteur-cned" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Formation CNED</Link></li>
              <li><Link href="/devenir-traducteur-assermente" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Devenir traducteur assermenté</Link></li>
              <li><Link href="/devenir-interprete-judiciaire" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Devenir interprète judiciaire</Link></li>
              <li><Link href="/devenir-traducteur-sans-diplome" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Devenir traducteur sans diplôme</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-lg">Développer son activité</h3>
            <ul className="space-y-2.5">
              <li><Link href="/tarif-traducteur" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Tarif traducteur</Link></li>
              <li><Link href="/devis-traduction" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Devis traduction</Link></li>
              <li><Link href="/cv-traducteur" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">CV traducteur</Link></li>
              <li><Link href="/developper-son-activite/trouver-clients" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Trouver des clients</Link></li>
              <li><Link href="/developper-son-activite/visibilite-en-ligne" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Visibilité en ligne</Link></li>
              <li><Link href="/developper-son-activite/rentabilite" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Rentabilité</Link></li>
              <li><Link href="/temoignage-clients" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Témoignages clients</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-lg">Ressources pratiques</h3>
            <ul className="space-y-2.5">
              <li><Link href="/calcul-echeance-facture" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Calcul échéance facture</Link></li>
              <li><Link href="/cfe-traducteur-freelance" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">CFE traducteur</Link></li>
              <li><Link href="/logo-traducteur" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Logo traducteur</Link></li>
              <li><Link href="/scammer-traduction" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Arnaques en traduction</Link></li>
              <li><Link href="/traduire-conditions-generales-de-vente" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Traduire des CGV</Link></li>
              <li><Link href="/blog" className="text-stone-400 hover:text-primary-400 transition-colors text-sm">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-display font-semibold text-white mb-4 text-lg">À propos</h3>
            <p className="text-stone-400 text-sm leading-relaxed">
              Ressource pédagogique pour celles et ceux qui souhaitent devenir traducteur ou traductrice professionnel.
            </p>
            <p className="mt-3">
              <Link href="/a-propos" className="text-stone-400 hover:text-primary-400 transition-colors text-sm underline underline-offset-4">
                Qui écrit ce site
              </Link>
            </p>
          </div>
        </div>
        <div className="mt-10 pt-8 border-t border-stone-800 text-center text-sm text-stone-500 space-y-2">
          <p>&copy; {new Date().getFullYear()} Devenir Traducteur. Tous droits réservés.</p>
          <p>
            Site édité par{' '}
            <a
              href="https://www.timevo.io/"
              target="_blank"
              rel="noopener"
              className="text-stone-400 hover:text-primary-400 transition-colors underline underline-offset-4"
            >
              Timevo.io
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
