import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import CalloutBox from '@/components/CalloutBox'
import { canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: "Développer son activité de traduction : guide complet",
  description: "Guide complet pour développer votre activité de traducteur freelance : tarifs, devis, trouver des clients, visibilité en ligne et gestion quotidienne.",
  alternates: canonical('/developper-son-activite'),
}

export default function DevelopperSonActivite() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Développer son activité' },
          ]} />
        </div>

        <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
          Développer son activité de traduction
        </h1>

        <p className="text-xl text-stone-600 mb-8 leading-relaxed">
          Vous avez les compétences, maintenant il faut transformer votre passion en activité viable.
          Cette section vous guide à travers tous les aspects pratiques du développement de votre activité
          de traduction : tarification, recherche de clients, visibilité en ligne et gestion au quotidien.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Link href="/tarif-traducteur" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Tarif traducteur
          </h2>
          <p className="text-stone-600">
            Comment fixer vos tarifs de traduction : tarif au mot, horaire, minimum. Conseils pour augmenter vos tarifs et différencier agences et clients directs.
          </p>
        </Link>

        <Link href="/devis-traduction" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Devis traduction
          </h2>
          <p className="text-stone-600">
            Apprenez à rédiger un devis de traduction professionnel avec les clauses essentielles. Modèles et exemples pour traducteurs freelances.
          </p>
        </Link>

        <Link href="/temoignage-clients" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Témoignage clients
          </h2>
          <p className="text-stone-600">
            Guide pour obtenir des témoignages clients et construire votre preuve sociale en tant que traducteur freelance. Exemples et méthodes efficaces.
          </p>
        </Link>

        <Link href="/cv-traducteur" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            CV traducteur
          </h2>
          <p className="text-stone-600">
            Conseils pour rédiger un CV de traducteur qui met en valeur vos spécialisations et compétences. Exemples pour débutants et expérimentés.
          </p>
        </Link>

        <Link href="/logo-traducteur" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Logo traducteur
          </h2>
          <p className="text-stone-600">
            Guide pour créer un logo et une identité visuelle pour votre activité de traducteur freelance. Conseils sur les couleurs, typographies et branding.
          </p>
        </Link>

        <Link href="/scammer-traduction" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Scammer traduction
          </h2>
          <p className="text-stone-600">
            Guide complet pour repérer les arnaques en traduction et sécuriser vos projets. Signaux d&apos;alerte et méthodes de protection pour traducteurs freelances.
          </p>
        </Link>

        <Link href="/calcul-echeance-facture" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Calcul échéance facture
          </h2>
          <p className="text-stone-600">
            Guide pour calculer correctement les dates d&apos;échéance de facture : 30 jours fin de mois, 45 jours, etc. Exemples et méthodes de calcul.
          </p>
        </Link>

        <Link href="/cfe-traducteur-freelance" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            CFE traducteur freelance
          </h2>
          <p className="text-stone-600">
            Guide complet sur la CFE (cotisation foncière des entreprises) pour traducteurs freelances. Calcul, exonérations et échéances de paiement.
          </p>
        </Link>

        <Link href="/developper-son-activite/rentabilite" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Comprendre la rentabilité
          </h2>
          <p className="text-stone-600">
            Calculer votre revenu réel, comprendre vos coûts, optimiser votre productivité :
            les clés pour rendre votre activité rentable.
          </p>
        </Link>

        <Link href="/developper-son-activite/trouver-clients" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Trouver ses premiers clients
          </h2>
          <p className="text-stone-600">
            Agences de traduction, clients directs, réseaux professionnels : découvrez les
            différentes voies pour trouver vos premiers clients et développer votre portefeuille.
          </p>
        </Link>

        <Link href="/developper-son-activite/visibilite-en-ligne" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Visibilité en ligne
          </h2>
          <p className="text-stone-600">
            Profil professionnel, réseaux sociaux, site web : comment développer votre présence
            en ligne pour attirer de nouveaux clients.
          </p>
        </Link>

        <Link href="/developper-son-activite/organisation-gestion" className="card group">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mb-3 group-hover:text-primary-800 transition-colors">
            Organisation et gestion du quotidien
          </h2>
          <p className="text-stone-600">
            Facturation, gestion du temps, relation client, archivage : les aspects pratiques
            pour gérer efficacement votre activité au jour le jour.
          </p>
        </Link>
      </div>

      <CalloutBox title="Besoin de vous former d'abord ?" variant="secondary">
        <p className="mb-0">
          Si vous débutez dans le métier, consultez d&apos;abord notre rubrique
          {' '}<Link href="/se-former" className="link-internal">Se former</Link> pour acquérir
          les compétences de base.
        </p>
      </CalloutBox>
    </div>
  )
}
