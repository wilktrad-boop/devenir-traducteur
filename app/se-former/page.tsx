import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Se former au métier de traducteur : parcours et formations',
  description: 'Tout savoir pour se former au métier de traducteur : formations universitaires, en ligne, auto-formation, compétences clés et outils essentiels.',
}

export default function SeFormer() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Se former</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Se former au métier de traducteur
        </h1>

        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Que vous soyez en reconversion ou que vous envisagiez une carrière dans la traduction,
          cette section vous guide à travers toutes les étapes de la formation. Découvrez les
          parcours possibles, les compétences à acquérir et les outils essentiels du métier.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Link href="/formation-traduction-en-ligne" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Formation traduction en ligne
          </h2>
          <p className="text-gray-700">
            Découvrez les meilleures formations en traduction en ligne. Conseils pour choisir votre parcours, comparer les offres et se former à distance.
          </p>
        </Link>

        <Link href="/formation-traducteur-cned" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Formation traducteur CNED
          </h2>
          <p className="text-gray-700">
            Analyse de la formation traducteur du CNED : contenu, tarifs, avis. Alternatives pour se former à la traduction à distance ou sans diplôme.
          </p>
        </Link>

        <Link href="/traduire-conditions-generales-de-vente" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Traduire des conditions générales de vente
          </h2>
          <p className="text-gray-700">
            Guide complet pour traduire des CGV (conditions générales de vente). Processus, risques, cohérence terminologique et spécialisation en traduction juridique.
          </p>
        </Link>

        <Link href="/se-former/decouvrir-le-metier" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Découvrir le métier de traducteur
          </h2>
          <p className="text-gray-700">
            Qu'est-ce qu'un traducteur professionnel ? Quelles sont les réalités du métier, 
            les différents types de traduction et les débouchés possibles.
          </p>
        </Link>

        <Link href="/se-former/formations-possibles" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Formations possibles
          </h2>
          <p className="text-gray-700">
            Université, écoles spécialisées, auto-formation : explorez les différentes 
            voies pour acquérir les compétences nécessaires à la traduction professionnelle.
          </p>
        </Link>

        <Link href="/se-former/choisir-specialisation" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Choisir sa spécialisation
          </h2>
          <p className="text-gray-700">
            Traduction technique, juridique, médicale, littéraire... Comment identifier 
            votre domaine de prédilection et développer votre expertise.
          </p>
        </Link>

        <Link href="/se-former/competences-cles" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Compétences clés
          </h2>
          <p className="text-gray-700">
            Maîtrise des langues, rédaction, culture professionnelle : découvrez les 
            compétences fondamentales à développer pour exceller dans le métier.
          </p>
        </Link>

        <Link href="/se-former/outils-traducteur" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Outils du traducteur
          </h2>
          <p className="text-gray-700">
            Outils de traduction assistée par ordinateur (TAO), gestion de projets, 
            organisation : l'équipement essentiel pour travailler efficacement.
          </p>
        </Link>
      </div>

      <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-500">
        <h2 className="text-xl font-semibold text-gray-900 mb-3">
          Envie d'aller plus loin ?
        </h2>
        <p className="text-gray-700 mb-4">
          Une fois formé, découvrez comment <Link href="/developper-son-activite" className="link-internal">développer votre activité</Link> 
          {' '}et transformer votre passion en métier viable. Vous pouvez aussi consulter les 
          {' '}<Link href="/portraits" className="link-internal">portraits de traducteurs</Link> pour 
          découvrir des parcours inspirants.
        </p>
      </div>
    </div>
  )
}



