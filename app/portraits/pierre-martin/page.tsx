import Link from 'next/link'

export default function PortraitPierreMartin() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/portraits" className="hover:text-primary-600">Portraits</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Pierre Martin</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Pierre Martin
        </h1>

        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Traducteur juridique anglais-français
        </p>
      </div>

      <div className="prose max-w-none">
        <h2>Parcours</h2>
        <p>
          Pierre a toujours été passionné par les langues et le droit. Après une licence en droit, 
          il a décidé de se spécialiser en traduction juridique en suivant un master en traduction 
          spécialisée. Cette double compétence lui a ouvert de nombreuses portes.
        </p>
        <p>
          Il a commencé sa carrière en travaillant pour une agence de traduction spécialisée en 
          traduction juridique, ce qui lui a permis d'acquérir une solide expérience. Après 3 ans, 
          il a décidé de se lancer en indépendant pour avoir plus de contrôle sur ses projets et 
          ses tarifs.
        </p>
        <p>
          Aujourd'hui, après 7 ans d'activité en indépendant, Pierre travaille principalement avec 
          des cabinets d'avocats, des notaires et des entreprises internationales qui ont besoin de 
          traductions juridiques.
        </p>

        <h2>Langues et spécialisations</h2>
        <ul>
          <li><strong>Langues de travail</strong> : anglais → français (langue maternelle)</li>
          <li><strong>Spécialisation principale</strong> : traduction juridique</li>
          <li><strong>Domaines spécifiques</strong> : contrats commerciaux, actes notariés, 
          documents judiciaires, réglementations</li>
        </ul>

        <h2>Journée type</h2>
        <p>
          Pierre organise sa journée en fonction de ses projets. Le matin, il se consacre à la 
          traduction proprement dite, moment où il est le plus concentré. L'après-midi, il gère 
          la relecture, la recherche terminologique approfondie, et les échanges avec ses clients.
        </p>
        <p>
          La traduction juridique demande beaucoup de recherche et de vérification. Pierre consacre 
          environ 30% de son temps à la recherche terminologique et à la vérification des concepts 
          juridiques. Il traduit en moyenne 1500 à 2000 mots par jour, mais la qualité prime 
          toujours sur la quantité.
        </p>

        <h2>Comment il s'est formé</h2>
        <p>
          Pierre a suivi un parcours universitaire classique :
        </p>
        <ul>
          <li><strong>Licence en droit</strong> : pour acquérir une solide base juridique</li>
          <li><strong>Master en traduction spécialisée</strong> : pour maîtriser les techniques 
          de traduction et se spécialiser en traduction juridique</li>
          <li><strong>Formation continue</strong> : il continue de se former régulièrement sur 
          l'évolution du droit dans les deux langues</li>
          <li><strong>Veille juridique</strong> : il suit l'actualité juridique pour rester à jour</li>
        </ul>
        <p>
          Pour découvrir les différentes voies de formation, consultez notre page sur les 
          {' '}<Link href="/se-former/formations-possibles" className="link-internal">formations possibles</Link> 
          {' '}et <Link href="/se-former/choisir-specialisation" className="link-internal">choisir sa spécialisation</Link>.
        </p>

        <h2>Comment il développe son activité</h2>
        <p>
          Pierre a développé son activité en se concentrant sur la qualité et la spécialisation :
        </p>
        <ul>
          <li><strong>Spécialisation forte</strong> : en se concentrant uniquement sur la traduction 
          juridique, il a pu se positionner comme expert dans ce domaine</li>
          <li><strong>Réseau professionnel</strong> : il a développé un réseau solide avec des 
          avocats, notaires et juristes</li>
          <li><strong>Recommandations</strong> : la qualité de son travail génère beaucoup de 
          recommandations</li>
          <li><strong>Tarifs adaptés</strong> : il facture des tarifs élevés qui reflètent sa 
          spécialisation et son expertise</li>
          <li><strong>Site web professionnel</strong> : il a créé un site web qui met en avant 
          son expertise en traduction juridique</li>
        </ul>
        <p>
          Pour en savoir plus, découvrez nos conseils sur 
          {' '}<Link href="/developper-son-activite/fixer-ses-tarifs" className="link-internal">fixer ses tarifs</Link>, 
          {' '}<Link href="/developper-son-activite/trouver-clients" className="link-internal">trouver des clients</Link> 
          {' '}et <Link href="/developper-son-activite/visibilite-en-ligne" className="link-internal">développer sa visibilité</Link>.
        </p>

        <h2>Conseils pour débuter</h2>
        <p>
          Voici les conseils de Pierre pour celles et ceux qui veulent se lancer en traduction juridique :
        </p>
        <ul>
          <li><strong>Formation solide</strong> : la traduction juridique nécessite une excellente 
          compréhension du droit dans les deux langues</li>
          <li><strong>Spécialisation</strong> : ne vous dispersez pas, concentrez-vous sur un 
          domaine juridique spécifique au début</li>
          <li><strong>Rigueur absolue</strong> : une erreur en traduction juridique peut avoir 
          des conséquences graves, la rigueur est essentielle</li>
          <li><strong>Réseau professionnel</strong> : développez votre réseau avec les professionnels 
          du droit</li>
          <li><strong>Veille constante</strong> : le droit évolue, restez à jour sur les évolutions 
          dans les deux langues</li>
          <li><strong>Patience</strong> : construire une réputation en traduction juridique prend 
          du temps, mais c'est un investissement qui paie</li>
        </ul>
        <p>
          Pour approfondir, consultez nos guides sur les 
          {' '}<Link href="/se-former/competences-cles" className="link-internal">compétences clés</Link> 
          {' '}et <Link href="/developper-son-activite/rentabilite" className="link-internal">la rentabilité de votre activité</Link>.
        </p>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-gray-600">
            <Link href="/portraits" className="link-internal">← Retour aux portraits</Link>
          </p>
        </div>
      </div>
    </div>
  )
}




