import Link from 'next/link'

export default function PortraitMarieDubois() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/portraits" className="hover:text-primary-600">Portraits</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Marie Dubois</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Marie Dubois
        </h1>

        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Traductrice technique français-anglais
        </p>
      </div>

      <div className="prose max-w-none">
        <h2>Parcours</h2>
        <p>
          Après avoir travaillé pendant 8 ans comme ingénieure en mécanique, Marie a décidé de 
          se reconvertir dans la traduction. Passionnée par les langues depuis toujours, elle 
          avait toujours traduit des documents techniques pour ses collègues internationaux. 
          En 2018, elle a décidé de transformer cette passion en activité professionnelle.
        </p>
        <p>
          Sans formation universitaire en traduction, Marie a opté pour l'auto-formation. Elle 
          a suivi des cours en ligne, participé à des webinaires, et surtout, elle a beaucoup 
          pratiqué. Son avantage : sa double expertise en ingénierie et en langues lui a permis 
          de se spécialiser rapidement en traduction technique.
        </p>
        <p>
          Aujourd'hui, après 5 ans d'activité, Marie travaille principalement avec des clients 
          directs dans l'industrie et des agences spécialisées en traduction technique.
        </p>

        <h2>Langues et spécialisations</h2>
        <ul>
          <li><strong>Langues de travail</strong> : anglais → français (langue maternelle)</li>
          <li><strong>Spécialisation principale</strong> : traduction technique (mécanique, 
          industrie, ingénierie)</li>
          <li><strong>Domaines secondaires</strong> : documentation technique, notices d'utilisation, 
          spécifications industrielles</li>
        </ul>

        <h2>Journée type</h2>
        <p>
          Marie travaille généralement de 9h à 17h, avec une pause déjeuner d'une heure. Le matin, 
          elle se consacre aux projets les plus complexes qui demandent de la concentration. 
          L'après-midi, elle traite les projets plus routiniers et gère l'administratif (facturation, 
          prospection, réponses aux clients).
        </p>
        <p>
          Elle traduit en moyenne 2000 à 2500 mots par jour, selon la complexité des textes. 
          Elle utilise un outil de traduction assistée par ordinateur (TAO) qui lui fait gagner 
          beaucoup de temps sur les textes répétitifs.
        </p>

        <h2>Comment elle s'est formée</h2>
        <p>
          Marie a choisi l'auto-formation car elle ne pouvait pas se permettre de reprendre des 
          études à temps plein. Son parcours :
        </p>
        <ul>
          <li><strong>Cours en ligne</strong> : elle a suivi plusieurs formations en ligne sur 
          les techniques de traduction et l'utilisation des outils TAO</li>
          <li><strong>Pratique intensive</strong> : elle a traduit de nombreux textes techniques 
          pour s'entraîner, en commençant par des textes courts et simples</li>
          <li><strong>Réseaux professionnels</strong> : elle a rejoint des associations de traducteurs 
          et participé à des événements pour apprendre et se faire connaître</li>
          <li><strong>Mentorat</strong> : elle a été accompagnée par une traductrice expérimentée 
          qui lui a donné des conseils précieux</li>
          <li><strong>Certification</strong> : elle a passé une certification reconnue pour 
          valider ses compétences</li>
        </ul>
        <p>
          Pour découvrir les différentes voies de formation, consultez notre page sur les 
          {' '}<Link href="/se-former/formations-possibles" className="link-internal">formations possibles</Link>.
        </p>

        <h2>Comment elle développe son activité</h2>
        <p>
          Marie a développé son activité progressivement :
        </p>
        <ul>
          <li><strong>Début avec des agences</strong> : elle a commencé par travailler avec des 
          agences de traduction pour acquérir de l'expérience et construire son portfolio</li>
          <li><strong>Développement de clients directs</strong> : grâce à son réseau professionnel 
          dans l'ingénierie, elle a rapidement trouvé des clients directs qui appréciaient sa 
          double expertise</li>
          <li><strong>Visibilité en ligne</strong> : elle a créé un site web professionnel et 
          développé sa présence sur les réseaux professionnels</li>
          <li><strong>Spécialisation</strong> : en se concentrant sur la traduction technique, 
          elle a pu augmenter ses tarifs et se différencier</li>
        </ul>
        <p>
          Pour en savoir plus, découvrez nos conseils sur 
          {' '}<Link href="/developper-son-activite/trouver-clients" className="link-internal">comment trouver des clients</Link> 
          {' '}et <Link href="/developper-son-activite/visibilite-en-ligne" className="link-internal">développer sa visibilité en ligne</Link>.
        </p>

        <h2>Conseils pour débuter</h2>
        <p>
          Voici les conseils de Marie pour celles et ceux qui veulent se lancer :
        </p>
        <ul>
          <li><strong>Exploitez votre expertise existante</strong> : si vous avez une formation 
          ou une expérience dans un domaine, utilisez-la pour vous spécialiser</li>
          <li><strong>Pratiquez beaucoup</strong> : traduisez régulièrement, même sur des textes 
          courts, pour améliorer vos compétences</li>
          <li><strong>Investissez dans les outils</strong> : un bon outil TAO est un investissement 
          qui se rentabilise rapidement</li>
          <li><strong>Construisez votre réseau</strong> : participez à des événements, rejoignez 
          des associations, connectez-vous avec d'autres traducteurs</li>
          <li><strong>Soyez patient</strong> : développer une activité prend du temps, ne vous 
          découragez pas</li>
          <li><strong>Fixez des tarifs réalistes</strong> : commencez avec des tarifs raisonnables 
          mais ne vous sous-estimez pas</li>
        </ul>
        <p>
          Pour approfondir, consultez nos guides sur 
          {' '}<Link href="/se-former/choisir-specialisation" className="link-internal">choisir sa spécialisation</Link> 
          {' '}et <Link href="/developper-son-activite/fixer-ses-tarifs" className="link-internal">fixer ses tarifs</Link>.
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




