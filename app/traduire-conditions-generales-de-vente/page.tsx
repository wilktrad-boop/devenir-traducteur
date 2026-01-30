import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'

const metadataPage = getPageMetadata('/traduire-conditions-generales-de-vente')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
}

const faqItems: FAQItem[] = [
  {
    question: 'Peut-on traduire des CGV sans être spécialisé en traduction juridique ?',
    answer: 'Techniquement oui, mais c\'est fortement déconseillé. Les CGV sont des documents juridiques avec des implications légales importantes. Une erreur de traduction peut avoir des conséquences graves (litiges, problèmes légaux). Il est essentiel d\'avoir une formation en traduction juridique, une connaissance du droit des deux pays concernés, et de travailler avec un juriste pour valider la traduction.',
  },
  {
    question: 'Quels sont les risques de traduire des CGV sans expertise juridique ?',
    answer: 'Les risques sont multiples : erreurs de terminologie juridique pouvant changer le sens, incohérences avec la législation du pays cible, problèmes de responsabilité si la traduction est incorrecte, litiges potentiels, atteinte à votre réputation professionnelle. En cas de problème, vous pourriez être tenu responsable. Il est crucial de sous-traiter à un traducteur juridique certifié ou de faire valider par un juriste.',
  },
  {
    question: 'Comment assurer la cohérence terminologique dans une traduction de CGV ?',
    answer: 'Plusieurs méthodes : créer un glossaire juridique spécifique au projet, utiliser des bases terminologiques (TAO), consulter des CGV déjà traduites et validées dans le même domaine, travailler avec un juriste pour valider les termes, utiliser des ressources juridiques officielles (codes, lois), maintenir la cohérence tout au long du document. La cohérence est cruciale pour éviter les ambiguïtés juridiques.',
  },
  {
    question: 'Faut-il faire valider une traduction de CGV par un juriste ?',
    answer: 'Oui, absolument. Même si vous êtes spécialisé en traduction juridique, une validation par un juriste du pays cible est fortement recommandée. Le juriste vérifiera la conformité avec la législation locale, la cohérence juridique, et la précision des termes. Cette validation protège à la fois le client et vous en tant que traducteur. Certains clients l\'exigent d\'ailleurs.',
  },
  {
    question: 'Quel processus suivre pour traduire des CGV ?',
    answer: 'Processus recommandé : 1) Analyser le document source et identifier les enjeux juridiques, 2) Créer un glossaire terminologique, 3) Traduire en préservant la structure et la numérotation, 4) Vérifier la cohérence terminologique, 5) Faire relire par un pair traducteur juridique, 6) Faire valider par un juriste du pays cible, 7) Intégrer les corrections et finaliser. Documentez chaque étape et conservez les versions pour traçabilité.',
  },
]

export default function TraduireConditionsGeneralesDeVente() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <div className="mb-8">
            <nav className="text-sm text-gray-600 mb-4">
              <Link href="/" className="hover:text-primary-600">Accueil</Link>
              <span className="mx-2">/</span>
              <Link href="/se-former" className="hover:text-primary-600">Se former</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">Traduire des conditions générales de vente</span>
            </nav>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Traduire des conditions générales de vente : guide pratique
          </h1>

          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            La traduction de CGV (conditions générales de vente) est une spécialisation exigeante de la traduction juridique. Ces documents ont des implications légales importantes et nécessitent une expertise particulière. Ce guide vous présente les enjeux, le processus, et les bonnes pratiques pour traduire des CGV de manière professionnelle et sécurisée.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Pourquoi la traduction de CGV est spécialisée</h2>
          <p>
            Les conditions générales de vente sont des documents juridiques qui régissent les relations commerciales. Leur traduction nécessite :
          </p>
          <ul>
            <li><strong>Expertise juridique</strong> : connaissance du droit des deux pays concernés</li>
            <li><strong>Précision terminologique</strong> : chaque terme a une portée juridique</li>
            <li><strong>Cohérence</strong> : cohérence terminologique et juridique dans tout le document</li>
            <li><strong>Conformité légale</strong> : la traduction doit être conforme à la législation du pays cible</li>
            <li><strong>Responsabilité</strong> : une erreur peut avoir des conséquences légales graves</li>
          </ul>

          <h2>Spécialisation en traduction juridique : pourquoi c'est essentiel</h2>
          
          <h3>Compétences requises</h3>
          <ul>
            <li><strong>Formation juridique</strong> : formation en droit ou traduction juridique</li>
            <li><strong>Connaissance des systèmes juridiques</strong> : droit français, droit du pays cible</li>
            <li><strong>Terminologie juridique</strong> : maîtrise de la terminologie dans les deux langues</li>
            <li><strong>Expérience</strong> : expérience en traduction juridique</li>
            <li><strong>Ressources</strong> : accès à des ressources juridiques (codes, lois, jurisprudence)</li>
          </ul>

          <h3>Risques sans spécialisation</h3>
          <p>
            Traduire des CGV sans expertise juridique expose à des risques majeurs :
          </p>
          <ul>
            <li><strong>Erreurs de terminologie</strong> : un terme mal traduit peut changer le sens juridique</li>
            <li><strong>Incohérences légales</strong> : la traduction peut ne pas être conforme à la législation du pays cible</li>
            <li><strong>Problèmes de responsabilité</strong> : vous pourriez être tenu responsable en cas d'erreur</li>
            <li><strong>Litiges</strong> : des erreurs peuvent entraîner des litiges pour votre client</li>
            <li><strong>Atteinte à la réputation</strong> : une erreur peut nuire gravement à votre réputation</li>
          </ul>

          <h2>Processus de traduction de CGV : méthode étape par étape</h2>
          
          <h3>Étape 1 : Analyse du document source</h3>
          <ul>
            <li>Lire et comprendre le document source dans son intégralité</li>
            <li>Identifier les enjeux juridiques et les points sensibles</li>
            <li>Repérer la structure et la numérotation</li>
            <li>Identifier les termes juridiques clés</li>
            <li>Vérifier la législation applicable</li>
          </ul>

          <h3>Étape 2 : Création d'un glossaire terminologique</h3>
          <ul>
            <li>Lister tous les termes juridiques importants</li>
            <li>Rechercher les équivalents dans la langue cible</li>
            <li>Consulter des ressources juridiques officielles</li>
            <li>Créer un glossaire avec définitions et contextes</li>
            <li>Valider les termes avec un juriste si nécessaire</li>
          </ul>

          <h3>Étape 3 : Traduction</h3>
          <ul>
            <li>Traduire en préservant la structure et la numérotation</li>
            <li>Respecter la cohérence terminologique (utiliser le glossaire)</li>
            <li>Adapter au système juridique du pays cible si nécessaire</li>
            <li>Préserver le style juridique formel</li>
            <li>Documenter les choix de traduction difficiles</li>
          </ul>

          <h3>Étape 4 : Vérification de la cohérence</h3>
          <ul>
            <li>Vérifier la cohérence terminologique dans tout le document</li>
            <li>Vérifier la cohérence juridique</li>
            <li>Vérifier la numérotation et les renvois</li>
            <li>Vérifier la structure et la mise en forme</li>
          </ul>

          <h3>Étape 5 : Relecture par un pair</h3>
          <ul>
            <li>Faire relire par un autre traducteur juridique</li>
            <li>Vérifier la qualité et la précision</li>
            <li>Corriger les erreurs et incohérences</li>
          </ul>

          <h3>Étape 6 : Validation par un juriste</h3>
          <ul>
            <li>Faire valider la traduction par un juriste du pays cible</li>
            <li>Vérifier la conformité avec la législation locale</li>
            <li>Intégrer les corrections du juriste</li>
          </ul>

          <h3>Étape 7 : Finalisation</h3>
          <ul>
            <li>Intégrer toutes les corrections</li>
            <li>Vérifier la mise en forme finale</li>
            <li>Conserver les versions pour traçabilité</li>
            <li>Livrer avec le glossaire et la documentation</li>
          </ul>

          <h2>Cohérence terminologique : méthodes et outils</h2>
          
          <h3>Création d'un glossaire</h3>
          <p>
            Un glossaire juridique est essentiel pour assurer la cohérence :
          </p>
          <ul>
            <li>Liste des termes source et leurs équivalents cibles</li>
            <li>Définitions et contextes d'utilisation</li>
            <li>Notes sur les choix de traduction</li>
            <li>Références aux sources juridiques</li>
          </ul>

          <h3>Outils TAO (Traduction Assistée par Ordinateur)</h3>
          <p>
            Les outils TAO aident à maintenir la cohérence :
          </p>
          <ul>
            <li>Mémoires de traduction pour réutiliser les traductions</li>
            <li>Bases terminologiques pour gérer le glossaire</li>
            <li>Vérification de cohérence automatique</li>
            <li>Suivi des modifications</li>
          </ul>

          <h3>Ressources juridiques</h3>
          <ul>
            <li>Codes et lois officiels des deux pays</li>
            <li>Jurisprudence et décisions de justice</li>
            <li>Dictionnaires juridiques spécialisés</li>
            <li>CGV déjà traduites et validées (comme référence)</li>
            <li>Ressources en ligne (sites officiels, bases de données juridiques)</li>
          </ul>

          <h2>Risques de traduction juridique : comment les gérer</h2>
          
          <h3>Risques identifiés</h3>
          <ul>
            <li><strong>Erreurs de terminologie</strong> : un terme mal traduit peut changer le sens</li>
            <li><strong>Incohérences légales</strong> : non-conformité avec la législation</li>
            <li><strong>Responsabilité</strong> : responsabilité en cas d'erreur</li>
            <li><strong>Litiges</strong> : erreurs pouvant entraîner des litiges</li>
          </ul>

          <h3>Moyens de protection</h3>
          <ul>
            <li><strong>Assurance responsabilité professionnelle</strong> : couvrir les risques d'erreur</li>
            <li><strong>Clauses contractuelles</strong> : limiter votre responsabilité dans le contrat</li>
            <li><strong>Validation par un juriste</strong> : faire valider par un expert</li>
            <li><strong>Documentation</strong> : documenter vos choix de traduction</li>
            <li><strong>Formation continue</strong> : se tenir à jour en droit</li>
          </ul>

          <h2>Exemples concrets : points d'attention</h2>
          
          <h3>Terminologie sensible</h3>
          <p>
            Certains termes nécessitent une attention particulière :
          </p>
          <ul>
            <li><strong>"Garantie"</strong> : peut avoir des implications légales différentes selon les pays</li>
            <li><strong>"Responsabilité"</strong> : notions différentes selon les systèmes juridiques</li>
            <li><strong>"Clause"</strong> : structure et portée peuvent varier</li>
            <li><strong>"Droit de rétractation"</strong> : délais et conditions varient selon les pays</li>
          </ul>

          <h3>Structure et numérotation</h3>
          <p>
            Préservez la structure et la numérotation pour faciliter les références croisées et la consultation.
          </p>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>Traduire sans expertise juridique</strong> : ne jamais accepter un projet sans les compétences requises</li>
            <li><strong>Ignorer la législation du pays cible</strong> : adapter si nécessaire</li>
            <li><strong>Négliger la cohérence terminologique</strong> : utiliser un glossaire</li>
            <li><strong>Oublier la validation par un juriste</strong> : toujours faire valider</li>
            <li><strong>Modifier la structure</strong> : préserver la numérotation et la structure</li>
            <li><strong>Traduire mot à mot</strong> : adapter au système juridique cible</li>
            <li><strong>Ne pas documenter</strong> : documenter vos choix de traduction</li>
          </ul>

          <h2>Checklist : traduire des CGV</h2>
          <ul>
            <li>✓ Vérifier que vous avez l'expertise juridique requise</li>
            <li>✓ Analyser le document source et identifier les enjeux</li>
            <li>✓ Créer un glossaire terminologique complet</li>
            <li>✓ Consulter des ressources juridiques officielles</li>
            <li>✓ Traduire en préservant structure et cohérence</li>
            <li>✓ Vérifier la cohérence terminologique dans tout le document</li>
            <li>✓ Faire relire par un pair traducteur juridique</li>
            <li>✓ Faire valider par un juriste du pays cible</li>
            <li>✓ Intégrer toutes les corrections</li>
            <li>✓ Documenter vos choix et conserver les versions</li>
            <li>✓ Livrer avec glossaire et documentation</li>
          </ul>

          <h2>Formation en traduction juridique</h2>
          <p>
            Pour se spécialiser en traduction juridique, plusieurs options :
          </p>
          <ul>
            <li><strong>Formations universitaires</strong> : masters en traduction juridique</li>
            <li><strong>Formations spécialisées</strong> : formations courtes en traduction juridique</li>
            <li><strong>Auto-formation</strong> : lectures, ressources, pratique</li>
            <li><strong>Stages</strong> : stages chez des traducteurs juridiques expérimentés</li>
            <li><strong>Certifications</strong> : certifications en traduction juridique si disponibles</li>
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
              Pour approfondir votre formation, consultez nos guides sur{' '}
              <Link href="/se-former/choisir-specialisation" className="link-internal">le choix de spécialisation</Link>,{' '}
              <Link href="/formation-traduction-en-ligne" className="link-internal">les formations en ligne</Link>, et{' '}
              <Link href="/se-former/competences-cles" className="link-internal">les compétences clés du traducteur</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


