import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Comprendre la rentabilité de son activité de traduction',
  description: "Calculer votre revenu réel, optimiser votre productivité et améliorer la rentabilité de votre activité de traduction freelance. Méthodes et indicateurs clés.",
}

export default function Rentabilite() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/developper-son-activite" className="hover:text-primary-600">Développer son activité</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Comprendre la rentabilité</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Comprendre la rentabilité de son activité
        </h1>

        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Pour développer une activité de traduction viable, il est essentiel de comprendre la
          rentabilité réelle de votre travail. Au-delà du tarif facturé, il faut prendre en compte
          tous les coûts et le temps réellement passé.
        </p>
      </div>

      <div className="prose max-w-none">

        <h2>Calculer votre revenu réel</h2>
        <p>
          Votre revenu réel n'est pas simplement le montant que vous facturez. Il faut soustraire :
        </p>
        <ul>
          <li><strong>Les charges</strong> : cotisations sociales, impôts, TVA (si applicable)</li>
          <li><strong>Les coûts professionnels</strong> : outils (logiciels TAO, abonnements), 
          formation, matériel informatique, assurance professionnelle</li>
          <li><strong>Le temps non facturé</strong> : prospection, administration, formation, 
          gestion de la relation client</li>
        </ul>
        <p>
          <strong>Revenu réel = Chiffre d'affaires - Charges - Coûts - (Temps non facturé × Tarif horaire)</strong>
        </p>

        <h2>Comprendre votre productivité</h2>
        <p>
          Votre productivité réelle dépend de plusieurs facteurs :
        </p>
        <ul>
          <li><strong>Vitesse de traduction</strong> : nombre de mots traduits par heure</li>
          <li><strong>Complexité des textes</strong> : un texte simple se traduit plus vite 
          qu'un texte technique complexe</li>
          <li><strong>Utilisation des outils</strong> : les outils TAO peuvent augmenter votre 
          productivité sur les textes répétitifs</li>
          <li><strong>Votre niveau d'expérience</strong> : plus vous êtes expérimenté, plus 
          vous êtes rapide</li>
        </ul>
        <p>
          Pour améliorer votre productivité, maîtrisez bien les <Link href="/se-former/outils-traducteur" className="link-internal">outils du traducteur</Link> 
          {' '}et continuez à développer vos <Link href="/se-former/competences-cles" className="link-internal">compétences</Link>.
        </p>

        <h2>Optimiser votre rentabilité</h2>
        <p>
          Plusieurs leviers permettent d'améliorer la rentabilité de votre activité :
        </p>
        
        <h3>Augmenter vos tarifs</h3>
        <p>
          Au fur et à mesure que vous gagnez en expérience et en spécialisation, n'hésitez pas 
          à augmenter vos tarifs. Pour en savoir plus, consultez notre page sur 
          {' '}<Link href="/tarif-traducteur" className="link-internal">fixer ses tarifs</Link>.
        </p>

        <h3>Optimiser votre productivité</h3>
        <p>
          Améliorez votre vitesse de traduction sans compromettre la qualité :
        </p>
        <ul>
          <li>Maîtrisez parfaitement vos outils</li>
          <li>Construisez des mémoires de traduction et des glossaires</li>
          <li>Organisez votre espace de travail</li>
          <li>Évitez les interruptions</li>
        </ul>

        <h3>Réduire le temps non facturé</h3>
        <p>
          Minimisez le temps passé sur des tâches non productives :
        </p>
        <ul>
          <li>Automatisez la facturation et l'administration</li>
          <li>Organisez votre prospection efficacement</li>
          <li>Créez des modèles et des processus réutilisables</li>
        </ul>
        <p>
          Pour des conseils pratiques, consultez notre page sur 
          {' '}<Link href="/developper-son-activite/organisation-gestion" className="link-internal">l'organisation et la gestion du quotidien</Link>.
        </p>

        <h3>Développer votre spécialisation</h3>
        <p>
          Les traducteurs spécialisés peuvent facturer des tarifs plus élevés. Si vous n'avez 
          pas encore choisi votre spécialisation, découvrez comment 
          {' '}<Link href="/se-former/choisir-specialisation" className="link-internal">choisir votre spécialisation</Link>.
        </p>

        <h2>Suivre vos indicateurs</h2>
        <p>
          Pour bien gérer votre activité, suivez régulièrement :
        </p>
        <ul>
          <li>Votre chiffre d'affaires mensuel</li>
          <li>Votre revenu réel (après charges et coûts)</li>
          <li>Votre productivité (mots traduits par jour/heure)</li>
          <li>Votre taux d'occupation (jours travaillés / jours disponibles)</li>
          <li>Vos tarifs moyens par type de projet</li>
        </ul>
        <p>
          Ces indicateurs vous permettront d'identifier les axes d'amélioration et de prendre 
          des décisions éclairées pour développer votre activité.
        </p>

        <h2>Objectifs de rentabilité</h2>
        <p>
          Fixez-vous des objectifs réalistes et mesurables :
        </p>
        <ul>
          <li>Revenu mensuel cible</li>
          <li>Nombre de jours travaillés par mois</li>
          <li>Productivité cible (mots/jour)</li>
          <li>Évolution de vos tarifs dans le temps</li>
        </ul>
        <p>
          Réviser régulièrement ces objectifs et ajustez votre stratégie en conséquence.
        </p>
      </div>
    </div>
  )
}




