import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'

const metadataPage = getPageMetadata('/cfe-traducteur-freelance')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
}

const faqItems: FAQItem[] = [
  {
    question: 'Quand dois-je payer la CFE en tant que traducteur freelance ?',
    answer: 'La CFE est due chaque année, généralement entre le 1er janvier et le 15 mai. La date exacte dépend de votre département. Vous recevrez un avis d\'imposition de l\'administration fiscale avec la date limite de paiement. Pour les nouveaux créateurs d\'entreprise, la première CFE est due l\'année suivant la création.',
  },
  {
    question: 'Suis-je exonéré de CFE en tant qu\'auto-entrepreneur traducteur ?',
    answer: 'Oui, les auto-entrepreneurs (micro-entrepreneurs) sont exonérés de CFE pendant les 3 premières années d\'activité si leur chiffre d\'affaires annuel est inférieur à 5 000€. Au-delà de ce seuil ou après 3 ans, la CFE devient due, mais son montant est généralement faible pour les micro-entreprises.',
  },
  {
    question: 'Comment est calculé le montant de la CFE pour un traducteur ?',
    answer: 'Le calcul de la CFE est complexe et varie selon votre département et votre commune. Il prend en compte la valeur locative de vos locaux professionnels (ou une base forfaitaire si vous travaillez à domicile), multipliée par un taux voté par votre commune. Pour un traducteur travaillant à domicile, la CFE est généralement faible (souvent moins de 200€ par an).',
  },
  {
    question: 'Dois-je payer la CFE si je travaille à domicile ?',
    answer: 'Oui, même si vous travaillez à domicile, vous devez payer la CFE si vous êtes en entreprise individuelle ou société (hors micro-entreprise exonérée). Cependant, la base de calcul est généralement réduite pour un travail à domicile, ce qui donne un montant de CFE plus faible.',
  },
  {
    question: 'Comment anticiper le montant de ma CFE pour budgétiser mes charges ?',
    answer: 'Pour anticiper votre CFE, contactez votre service des impôts des entreprises (SIE) ou consultez le site impots.gouv.fr. Vous pouvez aussi vous baser sur les montants moyens pour votre secteur (généralement 100-300€ par an pour un traducteur à domicile). La CFE est due même si vous n\'avez pas d\'activité ou si vous réalisez des pertes.',
  },
]

export default function CFETraducteurFreelance() {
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
              <span className="text-gray-900">CFE traducteur freelance</span>
            </nav>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            CFE traducteur freelance : comprendre et calculer la cotisation foncière
          </h1>

          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            La CFE (Cotisation Foncière des Entreprises) est une taxe due par les entreprises, y compris les traducteurs freelances. Comprendre son fonctionnement, son calcul et ses exonérations vous permet d'anticiper cette charge et de mieux gérer votre trésorerie. Ce guide vous explique tout ce qu'il faut savoir sur la CFE.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Qu'est-ce que la CFE ?</h2>
          <p>
            La CFE (Cotisation Foncière des Entreprises) est une taxe locale due par toutes les entreprises, quel que soit leur statut (entreprise individuelle, société, auto-entrepreneur sous conditions). Elle remplace l'ancienne taxe professionnelle depuis 2010.
          </p>
          <p>
            La CFE est due même si votre entreprise ne réalise pas de bénéfices ou est en perte. C'est une taxe forfaitaire basée sur la valeur locative de vos locaux professionnels.
          </p>

          <h2>Qui doit payer la CFE ?</h2>
          
          <h3>Entreprises concernées</h3>
          <ul>
            <li><strong>Entreprises individuelles</strong> : toutes les entreprises individuelles doivent payer la CFE</li>
            <li><strong>Sociétés</strong> : EURL, SARL, SAS, etc.</li>
            <li><strong>Auto-entrepreneurs (micro-entrepreneurs)</strong> : sous certaines conditions (voir exonérations)</li>
          </ul>

          <h3>Entreprises exonérées</h3>
          <ul>
            <li><strong>Auto-entrepreneurs</strong> : exonérés pendant les 3 premières années si CA &lt; 5 000€/an</li>
            <li><strong>Entreprises nouvellement créées</strong> : exonération possible la première année selon les communes</li>
            <li><strong>Certaines activités spécifiques</strong> : selon la législation en vigueur</li>
          </ul>

          <h2>Comment est calculée la CFE ?</h2>
          
          <h3>Base de calcul</h3>
          <p>
            La CFE est calculée sur la base de la valeur locative de vos locaux professionnels :
          </p>
          <ul>
            <li><strong>Si vous travaillez dans des locaux professionnels</strong> : valeur locative réelle des locaux</li>
            <li><strong>Si vous travaillez à domicile</strong> : base forfaitaire (généralement faible, souvent moins de 1 000€)</li>
            <li><strong>Si vous n'avez pas de locaux</strong> : base minimale forfaitaire</li>
          </ul>

          <h3>Formule de calcul</h3>
          <p>
            <strong>CFE = Valeur locative × Taux voté par la commune</strong>
          </p>
          <p>
            Le taux varie selon votre commune et peut être consulté sur le site de votre mairie ou des impôts.
          </p>

          <h3>Montant minimum</h3>
          <p>
            Il existe un montant minimum de CFE, généralement autour de 200€ par an, même si le calcul donne un montant inférieur.
          </p>

          <h2>CFE pour traducteur à domicile</h2>
          <p>
            Si vous travaillez à domicile (ce qui est le cas de nombreux traducteurs freelances), la base de calcul de la CFE est généralement réduite :
          </p>
          <ul>
            <li>Base forfaitaire faible (souvent moins de 1 000€)</li>
            <li>CFE généralement entre 100€ et 300€ par an</li>
            <li>Montant variable selon votre commune</li>
          </ul>
          <p>
            <strong>Important</strong> : même à domicile, vous devez déclarer votre activité et payer la CFE si vous n'êtes pas exonéré.
          </p>

          <h2>Exonérations de CFE pour traducteurs</h2>
          
          <h3>Exonération auto-entrepreneur</h3>
          <p>
            Les auto-entrepreneurs (micro-entrepreneurs) sont exonérés de CFE pendant les 3 premières années d'activité si leur chiffre d'affaires annuel est inférieur à 5 000€.
          </p>
          <p>
            <strong>Conditions</strong> :
          </p>
          <ul>
            <li>Statut auto-entrepreneur (micro-entreprise)</li>
            <li>Chiffre d'affaires annuel &lt; 5 000€</li>
            <li>Pendant les 3 premières années d'activité</li>
          </ul>

          <h3>Exonération première année</h3>
          <p>
            Certaines communes accordent une exonération de CFE pour la première année d'activité. Renseignez-vous auprès de votre mairie ou du service des impôts.
          </p>

          <h3>Exonération en cas de faibles revenus</h3>
          <p>
            Si votre valeur locative est très faible, vous pouvez être exonéré. Le seuil varie selon les communes.
          </p>

          <h2>Quand payer la CFE ?</h2>
          
          <h3>Échéance annuelle</h3>
          <p>
            La CFE est due chaque année, généralement entre le 1er janvier et le 15 mai. La date exacte dépend de votre département.
          </p>

          <h3>Première année d'activité</h3>
          <p>
            Pour les entreprises nouvellement créées, la première CFE est due l'année suivant la création de l'entreprise.
          </p>
          <p>
            <strong>Exemple</strong> : Si vous créez votre entreprise en juin 2024, la première CFE sera due en 2025.
          </p>

          <h3>Avis d'imposition</h3>
          <p>
            Vous recevrez un avis d'imposition de l'administration fiscale avec :
          </p>
          <ul>
            <li>Le montant de la CFE due</li>
            <li>La date limite de paiement</li>
            <li>Les modalités de paiement</li>
          </ul>

          <h2>Comment déclarer et payer la CFE ?</h2>
          
          <h3>Déclaration</h3>
          <p>
            La déclaration de CFE se fait généralement en ligne sur le site impots.gouv.fr, dans votre espace professionnel. Vous devez déclarer :
          </p>
          <ul>
            <li>Vos locaux professionnels (ou travail à domicile)</li>
            <li>La valeur locative</li>
            <li>Vos activités</li>
          </ul>

          <h3>Paiement</h3>
          <p>
            Le paiement peut se faire :
          </p>
          <ul>
            <li>En ligne sur impots.gouv.fr</li>
            <li>Par virement bancaire</li>
            <li>Par chèque (envoyé avec le talon de l'avis)</li>
            <li>En espèces dans certains cas (limites)</li>
          </ul>

          <h2>Anticiper le montant de la CFE</h2>
          <p>
            Pour budgétiser vos charges, vous pouvez anticiper votre CFE de plusieurs façons :
          </p>
          
          <h3>Consulter les montants moyens</h3>
          <p>
            Pour un traducteur travaillant à domicile, la CFE est généralement entre 100€ et 300€ par an. Ce montant peut varier selon votre commune.
          </p>

          <h3>Contacter le service des impôts</h3>
          <p>
            Vous pouvez contacter votre Service des Impôts des Entreprises (SIE) pour obtenir une estimation de votre CFE.
          </p>

          <h3>Consulter le site des impôts</h3>
          <p>
            Le site impots.gouv.fr propose des simulateurs et des informations sur les taux de CFE par commune.
          </p>

          <h2>CFE et autres charges pour traducteurs</h2>
          <p>
            La CFE s'ajoute aux autres charges que vous devez payer en tant que traducteur freelance :
          </p>
          <ul>
            <li><strong>Cotisations sociales</strong> : URSSAF (si auto-entrepreneur) ou charges sociales (si entreprise individuelle)</li>
            <li><strong>Impôts</strong> : impôt sur le revenu ou impôt sur les sociétés</li>
            <li><strong>Autres taxes</strong> : CVAE (Cotisation sur la Valeur Ajoutée des Entreprises) si votre CA dépasse certains seuils</li>
          </ul>
          <p>
            Anticipez toutes ces charges pour bien gérer votre trésorerie.
          </p>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>Oublier de déclarer la CFE</strong> : même si vous travaillez à domicile, vous devez déclarer</li>
            <li><strong>Ne pas anticiper le paiement</strong> : la CFE est due même en cas de pertes, prévoyez-la dans votre budget</li>
            <li><strong>Confondre exonération et dispense</strong> : vérifiez si vous êtes vraiment exonéré</li>
            <li><strong>Oublier de mettre à jour votre déclaration</strong> : si vous changez de locaux ou d'activité</li>
            <li><strong>Ne pas consulter les taux de votre commune</strong> : les taux varient, renseignez-vous</li>
            <li><strong>Oublier la première année</strong> : la CFE est due dès la première année (sauf exonération)</li>
          </ul>

          <h2>Checklist : gérer sa CFE</h2>
          <ul>
            <li>✓ Vérifier si vous êtes exonéré (auto-entrepreneur, première année)</li>
            <li>✓ Déclarer votre activité et vos locaux professionnels</li>
            <li>✓ Consulter les taux de CFE de votre commune</li>
            <li>✓ Anticiper le montant de votre CFE (budget 100-300€/an pour travail à domicile)</li>
            <li>✓ Surveiller la réception de l'avis d'imposition (janvier-mai)</li>
            <li>✓ Payer la CFE avant la date limite</li>
            <li>✓ Conserver les justificatifs de paiement</li>
            <li>✓ Mettre à jour votre déclaration en cas de changement</li>
            <li>✓ Intégrer la CFE dans votre budget annuel</li>
            <li>✓ Consulter un expert-comptable si nécessaire</li>
          </ul>

          <h2>Ressources utiles</h2>
          <ul>
            <li><strong>impots.gouv.fr</strong> : site officiel des impôts, simulateurs, déclarations</li>
            <li><strong>Service des Impôts des Entreprises (SIE)</strong> : contactez votre SIE pour des questions spécifiques</li>
            <li><strong>Mairie</strong> : renseignements sur les taux de CFE de votre commune</li>
            <li><strong>Expert-comptable</strong> : conseil personnalisé pour optimiser vos charges</li>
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
              Pour mieux gérer votre activité, consultez nos guides sur{' '}
              <Link href="/developper-son-activite/rentabilite" className="link-internal">la rentabilité</Link>,{' '}
              <Link href="/calcul-echeance-facture" className="link-internal">le calcul des échéances de facture</Link>, et{' '}
              <Link href="/developper-son-activite/organisation-gestion" className="link-internal">l'organisation et la gestion</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


