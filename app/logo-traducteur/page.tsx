import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'

const metadataPage = getPageMetadata('/logo-traducteur')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
}

const faqItems: FAQItem[] = [
  {
    question: 'Ai-je vraiment besoin d\'un logo en tant que traducteur freelance ?',
    answer: 'Un logo n\'est pas obligatoire, mais il renforce votre professionnalisme et votre crédibilité. Il vous différencie de la concurrence, crée une identité visuelle cohérente et facilite la mémorisation de votre marque. Pour un traducteur qui souhaite développer son activité, c\'est un investissement rentable.',
  },
  {
    question: 'Combien coûte la création d\'un logo pour traducteur ?',
    answer: 'Les prix varient considérablement : de 50€ à 500€+ selon le prestataire. Vous pouvez créer un logo vous-même avec des outils gratuits (Canva, Figma), faire appel à un graphiste freelance (100-300€), ou utiliser des services en ligne (Fiverr, 99designs). Pour un traducteur débutant, un logo simple créé avec Canva peut suffire.',
  },
  {
    question: 'Quelles couleurs choisir pour un logo de traducteur ?',
    answer: 'Privilégiez des couleurs professionnelles et sobres : bleu (confiance, sérieux), vert foncé (croissance, stabilité), gris (professionnalisme), ou noir (élégance). Évitez les couleurs trop vives ou enfantines. Limitez-vous à 2-3 couleurs maximum pour rester sobre et professionnel.',
  },
  {
    question: 'Dois-je inclure un symbole dans mon logo ou juste du texte ?',
    answer: 'Les deux approches fonctionnent. Un logo textuel (logotype) est souvent plus simple et professionnel pour un traducteur. Un symbole peut être pertinent s\'il évoque la traduction (livres, langues, globe) sans être trop cliché. L\'essentiel est la lisibilité et la simplicité.',
  },
  {
    question: 'Où utiliser mon logo une fois créé ?',
    answer: 'Utilisez votre logo de manière cohérente sur tous vos supports : site web, en-tête de devis et factures, signature email, cartes de visite, réseaux sociaux (LinkedIn, Twitter), CV, portfolio, et tout document professionnel. La cohérence renforce votre identité de marque.',
  },
]

export default function LogoTraducteur() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <div className="mb-8">
            <nav className="text-sm text-gray-600 mb-4">
              <Link href="/" className="hover:text-primary-600">Accueil</Link>
              <span className="mx-2">/</span>
              <Link href="/developper-son-activite" className="hover:text-primary-600">Développer son activité</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">Logo traducteur</span>
            </nav>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Logo traducteur : créer une identité visuelle professionnelle
          </h1>

          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Un logo et une identité visuelle cohérente renforcent votre professionnalisme et vous différencient de la concurrence. Pour un traducteur freelance, créer une identité visuelle n'est pas compliqué et peut se faire avec un budget limité. Ce guide vous accompagne dans la création d'un logo et d'une charte graphique adaptés.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Pourquoi créer une identité visuelle pour votre activité</h2>
          <p>
            Une identité visuelle cohérente (logo, couleurs, typographie) renforce votre professionnalisme, facilite la mémorisation de votre marque, et crée une image de confiance auprès de vos clients. C'est un investissement qui paie sur le long terme.
          </p>
          <p>
            Pour un traducteur freelance, un logo et une charte graphique simples mais soignés suffisent. Pas besoin d'un budget énorme ni d'une agence de communication.
          </p>

          <h2>Les éléments d'une identité visuelle</h2>
          
          <h3>Le logo</h3>
          <p>
            Votre logo est l'élément central de votre identité. Il peut être :
          </p>
          <ul>
            <li><strong>Logotype</strong> : uniquement du texte stylisé (ex: votre nom ou initiales)</li>
            <li><strong>Logo symbolique</strong> : un symbole seul (rare pour un traducteur)</li>
            <li><strong>Logo combiné</strong> : symbole + texte (le plus courant)</li>
          </ul>

          <h3>La palette de couleurs</h3>
          <p>
            Choisissez 2 à 3 couleurs principales qui reflètent votre professionnalisme. Ces couleurs seront utilisées de manière cohérente sur tous vos supports.
          </p>

          <h3>La typographie</h3>
          <p>
            Sélectionnez 1 à 2 polices de caractères (une pour les titres, une pour le texte) qui soient lisibles et professionnelles. Utilisez-les de manière cohérente.
          </p>

          <h2>Choisir les couleurs pour votre logo</h2>
          
          <h3>Couleurs professionnelles recommandées</h3>
          <ul>
            <li><strong>Bleu</strong> : confiance, sérieux, professionnalisme (très utilisé en traduction)</li>
            <li><strong>Vert foncé</strong> : croissance, stabilité, écologie</li>
            <li><strong>Gris</strong> : élégance, neutralité, professionnalisme</li>
            <li><strong>Noir</strong> : sophistication, simplicité, élégance</li>
            <li><strong>Bordeaux/Violet foncé</strong> : distinction, créativité</li>
          </ul>

          <h3>Couleurs à éviter</h3>
          <ul>
            <li>Couleurs trop vives (rouge vif, orange flashy, jaune)</li>
            <li>Couleurs enfantines (rose bonbon, bleu ciel clair)</li>
            <li>Trop de couleurs (maximum 3, idéalement 2)</li>
          </ul>

          <h3>Exemples de palettes</h3>
          <ul>
            <li><strong>Palette sobre</strong> : Bleu marine (#1e3a5f) + Gris clair (#f5f5f5)</li>
            <li><strong>Palette moderne</strong> : Vert foncé (#2d5016) + Beige (#faf8f3)</li>
            <li><strong>Palette élégante</strong> : Noir (#000000) + Or (#d4af37)</li>
          </ul>

          <h2>Choisir la typographie</h2>
          <p>
            La typographie doit être lisible, professionnelle et cohérente. Voici quelques recommandations :
          </p>
          
          <h3>Polices sans serif (modernes, épurées)</h3>
          <ul>
            <li>Montserrat, Open Sans, Roboto, Lato (Google Fonts, gratuites)</li>
            <li>Helvetica, Arial (classiques, très lisibles)</li>
          </ul>

          <h3>Polices serif (traditionnelles, élégantes)</h3>
          <ul>
            <li>Playfair Display, Merriweather, Lora (Google Fonts, gratuites)</li>
            <li>Times New Roman, Georgia (classiques)</li>
          </ul>

          <h3>Recommandations</h3>
          <ul>
            <li>Utilisez une police sans serif pour le logo et les titres (moderne, lisible)</li>
            <li>Utilisez une police serif pour le texte long si vous voulez un style plus traditionnel</li>
            <li>Limitez-vous à 2 polices maximum</li>
            <li>Privilégiez les polices Google Fonts (gratuites, faciles à utiliser sur le web)</li>
          </ul>

          <h2>Créer un logo minimaliste : méthode étape par étape</h2>
          
          <h3>Étape 1 : Définir votre style</h3>
          <p>
            Réfléchissez à l'image que vous voulez donner : moderne et épuré ? Traditionnel et élégant ? Professionnel et sobre ? Votre style doit refléter votre personnalité et votre cible.
          </p>

          <h3>Étape 2 : Choisir vos couleurs</h3>
          <p>
            Sélectionnez 2-3 couleurs qui correspondent à votre style. Utilisez des outils comme Coolors.co ou Adobe Color pour créer des palettes harmonieuses.
          </p>

          <h3>Étape 3 : Choisir votre typographie</h3>
          <p>
            Sélectionnez une police qui correspond à votre style. Testez différentes polices avec votre nom ou initiales.
          </p>

          <h3>Étape 4 : Créer le logo</h3>
          <p>
            Vous pouvez créer votre logo de plusieurs façons :
          </p>
          <ul>
            <li><strong>Avec Canva</strong> : outil en ligne gratuit, nombreux modèles de logos</li>
            <li><strong>Avec Figma</strong> : outil de design gratuit, plus professionnel</li>
            <li><strong>Avec un graphiste</strong> : sur Fiverr (50-200€) ou un freelance local (200-500€)</li>
            <li><strong>Avec un service en ligne</strong> : Looka, Hatchful (gratuits ou payants)</li>
          </ul>

          <h3>Étape 5 : Tester votre logo</h3>
          <p>
            Testez votre logo dans différents contextes : en petit (favicon), en grand (en-tête de site), en noir et blanc, sur fond clair et foncé. Il doit rester lisible et reconnaissable dans tous les cas.
          </p>

          <h2>Exemples de logos pour traducteurs</h2>
          
          <h3>Logo textuel simple</h3>
          <p>
            Votre nom en lettres stylisées avec une police élégante. Exemple : "Marie Dupont" en Montserrat Bold, couleur bleu marine.
          </p>

          <h3>Logo avec initiales</h3>
          <p>
            Vos initiales dans un cercle ou un carré stylisé, accompagnées de votre nom. Exemple : "MD" dans un cercle, avec "Marie Dupont - Traduction" en dessous.
          </p>

          <h3>Logo avec symbole subtil</h3>
          <p>
            Un symbole discret (livre ouvert, stylo, globe stylisé) accompagné de votre nom. Évitez les symboles trop évidents ou clichés.
          </p>

          <h2>Créer une charte graphique simple</h2>
          <p>
            Une fois votre logo créé, définissez une charte graphique simple :
          </p>
          
          <h3>Éléments à définir</h3>
          <ul>
            <li><strong>Couleurs principales</strong> : 1-2 couleurs (ex: bleu #1e3a5f, gris #666666)</li>
            <li><strong>Couleurs secondaires</strong> : 1 couleur d'accent (ex: orange #ff6b35 pour les call-to-action)</li>
            <li><strong>Typographie</strong> : police pour titres, police pour texte</li>
            <li><strong>Style d'images</strong> : photos, illustrations, icônes (si vous en utilisez)</li>
            <li><strong>Espacement</strong> : marges, espacements cohérents</li>
          </ul>

          <h3>Documenter votre charte</h3>
          <p>
            Créez un document simple (PDF ou image) qui récapitule votre charte : couleurs avec codes hex, polices, exemples d'utilisation. Cela vous aidera à rester cohérent sur tous vos supports.
          </p>

          <h2>Où utiliser votre logo et identité visuelle</h2>
          <ul>
            <li><strong>Site web</strong> : en-tête, favicon, footer</li>
            <li><strong>Devis et factures</strong> : en-tête avec logo et couleurs</li>
            <li><strong>Signature email</strong> : logo + couleurs</li>
            <li><strong>Réseaux sociaux</strong> : photo de profil, bannière (LinkedIn, Twitter)</li>
            <li><strong>Cartes de visite</strong> : logo + charte graphique</li>
            <li><strong>CV et portfolio</strong> : logo discret en en-tête</li>
            <li><strong>Présentations</strong> : templates avec votre identité visuelle</li>
          </ul>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>Logo trop complexe</strong> : un logo doit être simple et lisible, même en petit format</li>
            <li><strong>Trop de couleurs</strong> : limitez-vous à 2-3 couleurs maximum</li>
            <li><strong>Typographie illisible</strong> : privilégiez la lisibilité à l'originalité</li>
            <li><strong>Incohérence</strong> : utilisez votre logo et vos couleurs de manière cohérente partout</li>
            <li><strong>Symboles clichés</strong> : évitez les globes, stylos, livres trop évidents</li>
            <li><strong>Oublier le format vectoriel</strong> : conservez votre logo en SVG ou AI pour pouvoir l'agrandir sans perte de qualité</li>
            <li><strong>Ne pas tester</strong> : testez votre logo dans différents contextes avant de le finaliser</li>
          </ul>

          <h2>Checklist : créer une identité visuelle</h2>
          <ul>
            <li>✓ Définir votre style et votre cible</li>
            <li>✓ Choisir 2-3 couleurs professionnelles</li>
            <li>✓ Sélectionner 1-2 polices de caractères</li>
            <li>✓ Créer votre logo (Canva, Figma, ou graphiste)</li>
            <li>✓ Tester le logo dans différents contextes (petit, grand, noir et blanc)</li>
            <li>✓ Créer une charte graphique simple</li>
            <li>✓ Documenter votre charte (couleurs, polices)</li>
            <li>✓ Utiliser votre identité de manière cohérente sur tous les supports</li>
            <li>✓ Conserver les fichiers sources (format vectoriel)</li>
            <li>✓ Mettre à jour régulièrement si nécessaire</li>
          </ul>

          <h2>Outils recommandés</h2>
          
          <h3>Création de logo</h3>
          <ul>
            <li><strong>Canva</strong> : gratuit, nombreux modèles, facile à utiliser</li>
            <li><strong>Figma</strong> : gratuit, plus professionnel, nécessite un apprentissage</li>
            <li><strong>Looka</strong> : service en ligne, génère des logos automatiquement</li>
            <li><strong>Fiverr</strong> : plateforme pour trouver un graphiste freelance (50-200€)</li>
          </ul>

          <h3>Palettes de couleurs</h3>
          <ul>
            <li><strong>Coolors.co</strong> : générateur de palettes de couleurs</li>
            <li><strong>Adobe Color</strong> : outil de création de palettes</li>
          </ul>

          <h3>Polices</h3>
          <ul>
            <li><strong>Google Fonts</strong> : bibliothèque de polices gratuites</li>
            <li><strong>Font Squirrel</strong> : polices gratuites de qualité</li>
          </ul>

          <h2>FAQ</h2>
          {faqItems.map((item, index) => (
            <div key={index} className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
              <p className="text-gray-700">{item.answer}</p>
            </div>
          ))}

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2>Pour aller plus loin</h2>
            <p>
              Pour développer votre activité, consultez nos guides sur{' '}
              <Link href="/cv-traducteur" className="link-internal">la rédaction de votre CV</Link>,{' '}
              <Link href="/developper-son-activite/visibilite-en-ligne" className="link-internal">la visibilité en ligne</Link>, et{' '}
              <Link href="/temoignage-clients" className="link-internal">l'obtention de témoignages clients</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


