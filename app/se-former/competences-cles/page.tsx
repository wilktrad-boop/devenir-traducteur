import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Compétences clés du traducteur professionnel',
  description: 'Les compétences fondamentales à développer pour exercer le métier de traducteur : maîtrise linguistique, rédaction, recherche, rigueur et compétences techniques.',
}

export default function CompetencesCles() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/se-former" className="hover:text-primary-600">Se former</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Compétences clés</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Compétences clés du traducteur
        </h1>

        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Le métier de traducteur exige un ensemble de compétences variées, allant de la maîtrise
          linguistique à la gestion de projet. Voici les compétences fondamentales à développer
          pour exceller dans cette profession.
        </p>
      </div>

      <div className="prose max-w-none">

        <h2>Maîtrise linguistique</h2>
        <p>
          C'est la compétence de base, mais elle va bien au-delà de la simple connaissance de deux langues :
        </p>
        <ul>
          <li><strong>Langue source</strong> : compréhension approfondie, capacité à saisir les nuances, 
          les sous-entendus, les références culturelles</li>
          <li><strong>Langue cible (généralement la langue maternelle)</strong> : maîtrise parfaite de 
          l'expression écrite, richesse du vocabulaire, sens du style</li>
          <li><strong>Culture</strong> : connaissance des contextes culturels des deux langues pour 
          adapter le message de manière appropriée</li>
        </ul>

        <h2>Compétences rédactionnelles</h2>
        <p>
          Un traducteur est avant tout un rédacteur. Il doit :
        </p>
        <ul>
          <li>Écrire dans un style naturel et fluide dans la langue cible</li>
          <li>Adapter le registre de langue (formel, informel, technique, etc.)</li>
          <li>Respecter les conventions d'écriture du domaine (juridique, technique, marketing, etc.)</li>
          <li>Produire des textes sans fautes d'orthographe, de grammaire ou de ponctuation</li>
        </ul>

        <h2>Compétences de recherche</h2>
        <p>
          La traduction exige une capacité constante à rechercher et vérifier des informations :
        </p>
        <ul>
          <li>Recherche terminologique précise</li>
          <li>Vérification des contextes et des usages</li>
          <li>Consultation de sources fiables (dictionnaires spécialisés, bases terminologiques, 
          documentation officielle)</li>
          <li>Veille sur l'évolution de la langue et des domaines de spécialisation</li>
        </ul>

        <h2>Rigueur et attention aux détails</h2>
        <p>
          La traduction professionnelle ne tolère pas l'approximation :
        </p>
        <ul>
          <li>Vérification systématique de chaque terme</li>
          <li>Respect des consignes du client</li>
          <li>Relecture attentive et correction</li>
          <li>Cohérence terminologique tout au long du document</li>
        </ul>

        <h2>Compétences techniques</h2>
        <p>
          Le traducteur moderne doit maîtriser :
        </p>
        <ul>
          <li>Les outils de traduction assistée par ordinateur (TAO)</li>
          <li>Les logiciels de traitement de texte avancés</li>
          <li>La gestion de fichiers et de formats variés</li>
          <li>Les outils de recherche en ligne</li>
        </ul>
        <p>
          Pour en savoir plus, consultez notre page sur les 
          {' '}<Link href="/se-former/outils-traducteur" className="link-internal">outils du traducteur</Link>.
        </p>

        <h2>Compétences organisationnelles</h2>
        <p>
          Travailler en traduction, surtout en indépendant, demande une excellente organisation :
        </p>
        <ul>
          <li>Gestion du temps et respect des délais</li>
          <li>Planification des projets</li>
          <li>Archivage et organisation des fichiers</li>
          <li>Gestion de plusieurs projets simultanés</li>
        </ul>
        <p>
          Pour approfondir l'aspect organisationnel dans le cadre professionnel, consultez notre page sur 
          {' '}<Link href="/developper-son-activite/organisation-gestion" className="link-internal">l'organisation et la gestion du quotidien</Link>.
        </p>

        <h2>Curiosité et capacité d'apprentissage</h2>
        <p>
          Un bon traducteur reste curieux et continue d'apprendre :
        </p>
        <ul>
          <li>Veille sur les évolutions linguistiques</li>
          <li>Formation continue dans son domaine de spécialisation</li>
          <li>Découverte de nouveaux outils et méthodes</li>
          <li>Ouverture aux autres cultures et contextes</li>
        </ul>

        <h2>Développer ces compétences</h2>
        <p>
          Ces compétences se développent progressivement. Commencez par identifier vos points forts et 
          vos axes d'amélioration. Pour découvrir les parcours de formation, consultez notre page sur 
          les <Link href="/se-former/formations-possibles" className="link-internal">formations possibles</Link>. 
          Vous pouvez aussi vous inspirer des <Link href="/portraits" className="link-internal">portraits de traducteurs</Link> 
          {' '}pour voir comment d'autres professionnels ont développé leurs compétences.
        </p>
      </div>
    </div>
  )
}




