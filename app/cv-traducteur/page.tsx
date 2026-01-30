import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'

const metadataPage = getPageMetadata('/cv-traducteur')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
}

const faqItems: FAQItem[] = [
  {
    question: 'Un CV de traducteur doit-il faire une ou deux pages ?',
    answer: 'Pour un traducteur débutant, une page suffit. Pour un traducteur expérimenté (5+ ans), deux pages sont acceptables si le contenu est pertinent. L\'essentiel est de rester concis et de mettre en avant les informations les plus importantes. Privilégiez toujours la qualité à la quantité.',
  },
  {
    question: 'Dois-je inclure mes tarifs dans mon CV de traducteur ?',
    answer: 'Non, les tarifs ne figurent généralement pas dans un CV. Ils sont discutés lors de l\'entretien ou communiqués dans le devis. Le CV doit se concentrer sur vos compétences, expérience et spécialisations. Vous pouvez mentionner votre disponibilité et vos conditions de travail si pertinent.',
  },
  {
    question: 'Comment mettre en valeur mes spécialisations dans mon CV ?',
    answer: 'Créez une section dédiée "Spécialisations" en haut de votre CV, juste après votre profil. Listez vos domaines d\'expertise (juridique, médical, technique, etc.) avec vos paires de langues. Dans la section expérience, détaillez les projets par spécialisation. Utilisez des mots-clés pertinents pour chaque domaine.',
  },
  {
    question: 'Faut-il inclure un portfolio dans le CV ou séparément ?',
    answer: 'Les deux approches sont valables. Vous pouvez mentionner votre portfolio dans le CV avec un lien, ou créer un document séparé. Pour les traducteurs, un portfolio en ligne (site web) est souvent plus pratique qu\'un document PDF, car il permet de montrer des exemples de traductions sans alourdir le CV.',
  },
  {
    question: 'Comment adapter mon CV selon que je postule auprès d\'une agence ou d\'un client direct ?',
    answer: 'Pour une agence : mettez l\'accent sur votre capacité à travailler en équipe, respecter les délais, utiliser les outils TAO, et votre flexibilité. Pour un client direct : valorisez votre expertise métier, votre compréhension des enjeux business, et votre capacité à conseiller. Adaptez les mots-clés selon le type de client.',
  },
]

export default function CVTraducteur() {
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
              <span className="text-gray-900">CV traducteur</span>
            </nav>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            CV traducteur : comment rédiger un CV efficace
          </h1>

          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Un CV de traducteur bien rédigé est votre première vitrine professionnelle. Il doit mettre en valeur vos compétences linguistiques, vos spécialisations et votre expérience de manière claire et percutante. Ce guide vous accompagne dans la création d'un CV qui attire l'attention des recruteurs et clients.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Pourquoi un CV efficace est crucial pour un traducteur</h2>
          <p>
            Votre CV est souvent le premier contact avec un client ou un recruteur. Il doit rapidement démontrer votre valeur, vos compétences et votre professionnalisme. Un CV bien structuré augmente vos chances d'être contacté et de décrocher des projets.
          </p>

          <h2>Structure d'un CV de traducteur</h2>
          
          <h3>1. En-tête avec coordonnées</h3>
          <ul>
            <li>Nom et prénom</li>
            <li>Titre professionnel (ex: "Traducteur professionnel FR-EN spécialisé en juridique")</li>
            <li>Adresse (ville, pays)</li>
            <li>Téléphone</li>
            <li>Email professionnel</li>
            <li>Site web / Portfolio (si vous en avez un)</li>
            <li>LinkedIn (recommandé)</li>
          </ul>

          <h3>2. Profil professionnel (3-4 lignes)</h3>
          <p>
            Une accroche courte qui résume votre profil, vos spécialisations et votre valeur ajoutée. Adaptez-la selon le poste ou le type de client visé.
          </p>
          <p>
            <strong>Exemple :</strong> "Traducteur professionnel français-anglais avec 5 ans d'expérience, spécialisé en traduction juridique et technique. Expertise en contrats, documentation technique et contenus marketing. Maîtrise des outils TAO et respect strict des délais."
          </p>

          <h3>3. Spécialisations</h3>
          <p>
            Listez clairement vos domaines d'expertise et vos paires de langues. C'est une section cruciale pour les traducteurs.
          </p>
          <ul>
            <li>Paires de langues (ex: FR → EN, EN → FR, DE → FR)</li>
            <li>Domaines de spécialisation (juridique, médical, technique, marketing, etc.)</li>
            <li>Types de textes (contrats, manuels, sites web, etc.)</li>
          </ul>

          <h3>4. Expérience professionnelle</h3>
          <p>
            Listez vos expériences en ordre antéchronologique (plus récent en premier). Pour chaque expérience, indiquez :
          </p>
          <ul>
            <li>Période (mois/année)</li>
            <li>Type de client ou entreprise</li>
            <li>Description des missions (types de textes traduits, volumes, domaines)</li>
            <li>Résultats ou réalisations marquantes si pertinent</li>
          </ul>

          <h3>5. Formation</h3>
          <ul>
            <li>Diplômes universitaires (traduction, langues, etc.)</li>
            <li>Formations spécialisées (juridique, médical, etc.)</li>
            <li>Certifications professionnelles</li>
            <li>Formations continues pertinentes</li>
          </ul>

          <h3>6. Compétences techniques</h3>
          <ul>
            <li>Outils de traduction assistée (TAO) : SDL Trados, MemoQ, Wordfast, etc.</li>
            <li>Logiciels : suite Office, CAT tools, outils de gestion de projets</li>
            <li>Compétences linguistiques : niveaux de maîtrise pour chaque langue</li>
            <li>Compétences rédactionnelles</li>
          </ul>

          <h3>7. Langues</h3>
          <p>
            Détaillez votre maîtrise de chaque langue avec des niveaux clairs (natif, C2, C1, etc.) ou des descripteurs (courant, bilingue, etc.).
          </p>

          <h3>8. Informations complémentaires (optionnel)</h3>
          <ul>
            <li>Membres d'associations professionnelles</li>
            <li>Publications ou articles</li>
            <li>Récompenses ou distinctions</li>
            <li>Portfolio ou exemples de travaux (avec lien)</li>
          </ul>

          <h2>Mettre en valeur ses spécialisations</h2>
          <p>
            Les spécialisations sont un atout majeur pour un traducteur. Voici comment les mettre en avant :
          </p>
          
          <h3>Dans le titre</h3>
          <p>
            Mentionnez votre spécialisation principale dans le titre : "Traducteur FR-EN spécialisé en juridique" plutôt que simplement "Traducteur".
          </p>

          <h3>Section dédiée</h3>
          <p>
            Créez une section "Spécialisations" en haut du CV, juste après le profil. Listez vos domaines avec vos paires de langues.
          </p>

          <h3>Dans l'expérience</h3>
          <p>
            Détaillez les projets par spécialisation. Par exemple : "Traduction de contrats commerciaux (juridique), documentation technique (technique), contenus marketing (marketing)".
          </p>

          <h3>Avec des mots-clés</h3>
          <p>
            Utilisez des termes techniques propres à chaque spécialisation pour être repéré par les recruteurs et clients qui recherchent ces compétences.
          </p>

          <h2>CV traducteur débutant : conseils spécifiques</h2>
          <p>
            Si vous débutez, voici comment compenser le manque d'expérience :
          </p>
          <ul>
            <li><strong>Valorisez votre formation</strong> : diplômes, stages, projets universitaires</li>
            <li><strong>Mettez en avant vos compétences linguistiques</strong> : séjours à l'étranger, certifications, niveau de langue</li>
            <li><strong>Incluez des projets bénévoles ou personnels</strong> : traductions pour des associations, projets personnels, contributions open source</li>
            <li><strong>Montrez votre motivation</strong> : formations continues, veille professionnelle, participation à des événements</li>
            <li><strong>Créez un portfolio</strong> : même avec peu d'expérience, montrez des exemples de traductions (anonymisées si nécessaire)</li>
          </ul>

          <h2>Exemple de CV traducteur</h2>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
            <h4 className="font-bold text-lg mb-4">MARIE DUPONT</h4>
            <p className="mb-2"><strong>Traductrice professionnelle FR-EN spécialisée en juridique</strong></p>
            <p className="mb-4 text-sm">Paris, France | +33 6 12 34 56 78 | marie.dupont@email.com | www.mariedupont-traduction.fr</p>
            
            <h4 className="font-semibold mb-2">PROFIL</h4>
            <p className="mb-4 text-sm">
              Traductrice professionnelle français-anglais avec 7 ans d'expérience, spécialisée en traduction juridique et commerciale. Expertise en contrats, actes notariés et documentation légale. Maîtrise des outils TAO et respect strict des délais et de la confidentialité.
            </p>
            
            <h4 className="font-semibold mb-2">SPÉCIALISATIONS</h4>
            <ul className="mb-4 text-sm list-disc list-inside">
              <li>Traduction juridique : contrats, actes notariés, CGV, documents légaux</li>
              <li>Traduction commerciale : documents d'entreprise, correspondance professionnelle</li>
              <li>Paires de langues : FR → EN, EN → FR</li>
            </ul>
            
            <h4 className="font-semibold mb-2">EXPÉRIENCE</h4>
            <p className="mb-2 text-sm"><strong>2020 - Présent | Traductrice indépendante</strong></p>
            <ul className="mb-4 text-sm list-disc list-inside">
              <li>Traduction de contrats commerciaux pour cabinets d'avocats</li>
              <li>Traduction de CGV et mentions légales pour entreprises</li>
              <li>Volume moyen : 50 000 mots/mois</li>
            </ul>
            
            <h4 className="font-semibold mb-2">FORMATION</h4>
            <p className="mb-2 text-sm"><strong>Master en Traduction Juridique</strong> - Université Paris Sorbonne (2018)</p>
            <p className="mb-4 text-sm"><strong>Licence LLCE Anglais</strong> - Université Paris Diderot (2016)</p>
            
            <h4 className="font-semibold mb-2">COMPÉTENCES</h4>
            <ul className="mb-4 text-sm list-disc list-inside">
              <li>Outils TAO : SDL Trados Studio, MemoQ</li>
              <li>Suite Office, Adobe Acrobat</li>
              <li>Gestion de projets, respect des délais</li>
            </ul>
            
            <h4 className="font-semibold mb-2">LANGUES</h4>
            <ul className="text-sm list-disc list-inside">
              <li>Français : langue maternelle</li>
              <li>Anglais : niveau C2 (bilingue)</li>
            </ul>
          </div>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>CV trop long</strong> : restez concis, 1-2 pages maximum selon votre expérience</li>
            <li><strong>Manque de spécialisation</strong> : ne pas être "traducteur généraliste" mais montrer vos domaines d'expertise</li>
            <li><strong>Oublier les outils TAO</strong> : c'est souvent un critère de sélection important</li>
            <li><strong>CV non adapté</strong> : adaptez votre CV selon le type de client (agence vs direct)</li>
            <li><strong>Fautes d'orthographe</strong> : un CV de traducteur doit être irréprochable</li>
            <li><strong>Informations obsolètes</strong> : mettez régulièrement à jour votre CV</li>
            <li><strong>Manque de résultats chiffrés</strong> : mentionnez volumes, nombre de projets, satisfaction client si possible</li>
          </ul>

          <h2>Checklist : rédiger un CV de traducteur</h2>
          <ul>
            <li>✓ Inclure toutes les informations de contact</li>
            <li>✓ Rédiger un profil professionnel accrocheur (3-4 lignes)</li>
            <li>✓ Mettre en avant vos spécialisations en haut du CV</li>
            <li>✓ Détaillez votre expérience avec types de textes et volumes</li>
            <li>✓ Mentionner vos outils TAO et compétences techniques</li>
            <li>✓ Préciser votre niveau de maîtrise pour chaque langue</li>
            <li>✓ Adapter le CV selon le type de client visé</li>
            <li>✓ Vérifier l'orthographe et la grammaire (plusieurs relectures)</li>
            <li>✓ Mettre à jour régulièrement</li>
            <li>✓ Créer un portfolio complémentaire si possible</li>
          </ul>

          <h2>Portfolio traducteur : complément au CV</h2>
          <p>
            Un portfolio est un excellent complément à votre CV. Il permet de :
          </p>
          <ul>
            <li>Montrer des exemples concrets de vos traductions</li>
            <li>Démontrer votre style et votre qualité</li>
            <li>Présenter différents types de textes et domaines</li>
            <li>Renforcer votre crédibilité</li>
          </ul>
          <p>
            Vous pouvez créer un portfolio en ligne (site web) ou un document PDF. Assurez-vous d'avoir l'autorisation des clients avant de publier leurs textes (anonymisez si nécessaire).
          </p>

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
              <Link href="/logo-traducteur" className="link-internal">la création d'une identité visuelle</Link>,{' '}
              <Link href="/temoignage-clients" className="link-internal">l'obtention de témoignages clients</Link>, et{' '}
              <Link href="/developper-son-activite/visibilite-en-ligne" className="link-internal">la visibilité en ligne</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


