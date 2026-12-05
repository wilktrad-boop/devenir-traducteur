import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import CalloutBox from '@/components/CalloutBox'
import { canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Se former au métier de traducteur : parcours et formations',
  description: 'Tout savoir pour se former au métier de traducteur : formations universitaires, en ligne, auto-formation, compétences clés et outils essentiels.',
  alternates: canonical('/se-former'),
}

export default function SeFormer() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Se former' },
          ]} />
        </div>

        <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
          Se former au métier de traducteur
        </h1>

        <p className="text-xl text-stone-600 mb-8 leading-relaxed">
          Que vous soyez en reconversion ou que vous envisagiez une carrière dans la traduction,
          cette section vous guide à travers toutes les étapes de la formation. Découvrez les
          parcours possibles, les compétences à acquérir et les outils essentiels du métier.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Link href="/formation-traduction-en-ligne" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Formation traduction en ligne
          </h2>
          <p className="text-stone-600">
            Découvrez les meilleures formations en traduction en ligne. Conseils pour choisir votre parcours, comparer les offres et se former à distance.
          </p>
        </Link>

        <Link href="/formation-traducteur-cned" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Formation traducteur CNED
          </h2>
          <p className="text-stone-600">
            Le CNED ne forme pas au métier de traducteur : ce qu&apos;il propose vraiment (langues, CAPES, agrégation) et où suivre une formation de traduction à distance.
          </p>
        </Link>

        <Link href="/traduire-conditions-generales-de-vente" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Traduire des conditions générales de vente
          </h2>
          <p className="text-stone-600">
            Guide complet pour traduire des CGV (conditions générales de vente). Processus, risques, cohérence terminologique et spécialisation en traduction juridique.
          </p>
        </Link>

        <Link href="/se-former/decouvrir-le-metier" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Découvrir le métier de traducteur
          </h2>
          <p className="text-stone-600">
            Qu&apos;est-ce qu&apos;un traducteur professionnel ? Quelles sont les réalités du métier,
            les différents types de traduction et les débouchés possibles.
          </p>
        </Link>

        <Link href="/se-former/formations-possibles" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Formations possibles
          </h2>
          <p className="text-stone-600">
            Université, écoles spécialisées, auto-formation : explorez les différentes
            voies pour acquérir les compétences nécessaires à la traduction professionnelle.
          </p>
        </Link>

        <Link href="/se-former/choisir-specialisation" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Choisir sa spécialisation
          </h2>
          <p className="text-stone-600">
            Traduction technique, juridique, médicale, littéraire... Comment identifier
            votre domaine de prédilection et développer votre expertise.
          </p>
        </Link>

        <Link href="/se-former/competences-cles" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Compétences clés
          </h2>
          <p className="text-stone-600">
            Maîtrise des langues, rédaction, culture professionnelle : découvrez les
            compétences fondamentales à développer pour exceller dans le métier.
          </p>
        </Link>

        <Link href="/se-former/outils-traducteur" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Outils du traducteur
          </h2>
          <p className="text-stone-600">
            Outils de traduction assistée par ordinateur (TAO), gestion de projets,
            organisation : l&apos;équipement essentiel pour travailler efficacement.
          </p>
        </Link>

        <Link href="/devenir-traducteur-assermente" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Devenir traducteur assermenté
          </h2>
          <p className="text-stone-600">
            Aucun diplôme requis, mais une candidature annuelle devant une cour d&apos;appel :
            la campagne 2027, le tribunal à viser, les pièces, la formation obligatoire et le serment.
          </p>
        </Link>

        <Link href="/devenir-interprete-judiciaire" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Devenir interprète judiciaire
          </h2>
          <p className="text-stone-600">
            Interpréter pour la police ou les tribunaux : les trois voies (cour d&apos;appel, liste du
            procureur, réquisition hors liste), leurs conditions et les tarifs horaires.
          </p>
        </Link>

        <Link href="/devenir-traducteur-sans-diplome" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Devenir traducteur sans diplôme
          </h2>
          <p className="text-stone-600">
            La profession n&apos;est pas réglementée, et la norme ISO 17100 ouvre deux voies
            chiffrées sans diplôme : lesquelles, et ce qui le remplace vraiment.
          </p>
        </Link>
      </div>

      <CalloutBox title="Envie d'aller plus loin ?">
        <p className="mb-0">
          Une fois formé, découvrez comment <Link href="/developper-son-activite" className="link-internal">développer votre activité</Link>
          {' '}et transformer votre passion en métier viable.
        </p>
      </CalloutBox>
    </div>
  )
}
