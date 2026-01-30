import Link from 'next/link'

export default function DevelopperSonActivite() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Développer son activité</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Développer son activité de traduction
        </h1>

        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Vous avez les compétences, maintenant il faut transformer votre passion en activité viable.
          Cette section vous guide à travers tous les aspects pratiques du développement de votre activité
          de traduction : tarification, recherche de clients, visibilité en ligne et gestion au quotidien.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Link href="/tarif-traducteur" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Tarif traducteur
          </h2>
          <p className="text-gray-700">
            Comment fixer vos tarifs de traduction : tarif au mot, horaire, minimum. Conseils pour augmenter vos tarifs et différencier agences et clients directs.
          </p>
        </Link>

        <Link href="/devis-traduction" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Devis traduction
          </h2>
          <p className="text-gray-700">
            Apprenez à rédiger un devis de traduction professionnel avec les clauses essentielles. Modèles et exemples pour traducteurs freelances.
          </p>
        </Link>

        <Link href="/developper-son-activite/fixer-ses-tarifs" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Fixer ses tarifs
          </h2>
          <p className="text-gray-700">
            Tarif au mot, à l'heure, forfait : comment déterminer vos tarifs de traduction 
            pour être rémunéré à votre juste valeur tout en restant compétitif.
          </p>
        </Link>

        <Link href="/temoignage-clients" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Témoignage clients
          </h2>
          <p className="text-gray-700">
            Guide pour obtenir des témoignages clients et construire votre preuve sociale en tant que traducteur freelance. Exemples et méthodes efficaces.
          </p>
        </Link>

        <Link href="/cv-traducteur" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            CV traducteur
          </h2>
          <p className="text-gray-700">
            Conseils pour rédiger un CV de traducteur qui met en valeur vos spécialisations et compétences. Exemples pour débutants et expérimentés.
          </p>
        </Link>

        <Link href="/logo-traducteur" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Logo traducteur
          </h2>
          <p className="text-gray-700">
            Guide pour créer un logo et une identité visuelle pour votre activité de traducteur freelance. Conseils sur les couleurs, typographies et branding.
          </p>
        </Link>

        <Link href="/scammer-traduction" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Scammer traduction
          </h2>
          <p className="text-gray-700">
            Guide complet pour repérer les arnaques en traduction et sécuriser vos projets. Signaux d'alerte et méthodes de protection pour traducteurs freelances.
          </p>
        </Link>

        <Link href="/calcul-echeance-facture" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Calcul échéance facture
          </h2>
          <p className="text-gray-700">
            Guide pour calculer correctement les dates d'échéance de facture : 30 jours fin de mois, 45 jours, etc. Exemples et méthodes de calcul.
          </p>
        </Link>

        <Link href="/cfe-traducteur-freelance" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            CFE traducteur freelance
          </h2>
          <p className="text-gray-700">
            Guide complet sur la CFE (cotisation foncière des entreprises) pour traducteurs freelances. Calcul, exonérations et échéances de paiement.
          </p>
        </Link>

        <Link href="/developper-son-activite/rentabilite" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Comprendre la rentabilité
          </h2>
          <p className="text-gray-700">
            Calculer votre revenu réel, comprendre vos coûts, optimiser votre productivité : 
            les clés pour rendre votre activité rentable.
          </p>
        </Link>

        <Link href="/developper-son-activite/trouver-clients" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Trouver ses premiers clients
          </h2>
          <p className="text-gray-700">
            Agences de traduction, clients directs, réseaux professionnels : découvrez les 
            différentes voies pour trouver vos premiers clients et développer votre portefeuille.
          </p>
        </Link>

        <Link href="/developper-son-activite/visibilite-en-ligne" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Visibilité en ligne
          </h2>
          <p className="text-gray-700">
            Profil professionnel, réseaux sociaux, site web : comment développer votre présence 
            en ligne pour attirer de nouveaux clients.
          </p>
        </Link>

        <Link href="/developper-son-activite/organisation-gestion" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Organisation et gestion du quotidien
          </h2>
          <p className="text-gray-700">
            Facturation, gestion du temps, relation client, archivage : les aspects pratiques 
            pour gérer efficacement votre activité au jour le jour.
          </p>
        </Link>
      </div>

      <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-500">
        <h2 className="text-xl font-semibold text-gray-900 mb-3">
          Besoin de vous former d'abord ?
        </h2>
        <p className="text-gray-700 mb-4">
          Si vous débutez dans le métier, consultez d'abord notre rubrique
          {' '}<Link href="/se-former" className="link-internal">Se former</Link> pour acquérir
          les compétences de base. Vous pouvez aussi vous inspirer des
          {' '}<Link href="/portraits" className="link-internal">portraits de traducteurs</Link> pour
          découvrir comment d'autres professionnels ont développé leur activité.
        </p>
      </div>
    </div>
  )
}



