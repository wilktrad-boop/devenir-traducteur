import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'

const metadataPage = getPageMetadata('/calcul-echeance-facture')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
}

const faqItems: FAQItem[] = [
  {
    question: 'Comment calculer une échéance "30 jours fin de mois" ?',
    answer: 'Pour "30 jours fin de mois", la date d\'échéance est le dernier jour du mois suivant la date de facturation, plus 30 jours. Exemple : facture du 15 janvier → échéance le 30 mars (dernier jour de février + 30 jours = 30 mars). Si la facture est émise le 15, l\'échéance est généralement le 15 du mois suivant + 30 jours, soit le 15 du mois d\'après.',
  },
  {
    question: 'Quelle est la différence entre "30 jours" et "30 jours fin de mois" ?',
    answer: '"30 jours" signifie 30 jours calendaires à compter de la date de facturation. "30 jours fin de mois" signifie que le paiement est dû le dernier jour du mois suivant la date de facturation, plus 30 jours. "30 jours fin de mois" est généralement plus avantageux pour le client car il donne plus de temps.',
  },
  {
    question: 'Comment calculer "45 jours fin de mois" ?',
    answer: 'Pour "45 jours fin de mois", la date d\'échéance est le dernier jour du mois suivant la date de facturation, plus 45 jours. Exemple : facture du 10 janvier → dernier jour de février (29 février) + 45 jours = 15 avril. En pratique, cela signifie souvent le 15 du mois suivant le mois suivant la facturation.',
  },
  {
    question: 'Que signifie "30 jours fin de mois le 15" ?',
    answer: '"30 jours fin de mois le 15" signifie que si la facture est émise avant le 15 du mois, l\'échéance est le dernier jour du mois suivant. Si elle est émise après le 15, l\'échéance est le dernier jour du mois d\'après. C\'est une clause courante qui donne plus de flexibilité au client.',
  },
  {
    question: 'Quel délai de paiement choisir pour mes factures de traduction ?',
    answer: 'Le délai standard est "30 jours fin de mois" ou "30 jours" pour les clients réguliers. Pour les nouveaux clients, vous pouvez exiger "15 jours" ou même "paiement à la commande". Les délais plus longs (45-60 jours) sont généralement réservés aux gros clients ou agences avec lesquelles vous avez une relation établie. Indiquez toujours clairement le délai sur votre facture.',
  },
]

export default function CalculEcheanceFacture() {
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
              <span className="text-gray-900">Calcul échéance facture</span>
            </nav>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Calcul échéance facture : comprendre les délais de paiement
          </h1>

          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Calculer correctement les dates d'échéance de vos factures est essentiel pour gérer votre trésorerie et éviter les malentendus avec vos clients. Les formules "30 jours fin de mois", "45 jours", etc. peuvent être source de confusion. Ce guide vous explique comment les calculer précisément.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Pourquoi bien calculer les échéances est important</h2>
          <p>
            Une date d'échéance correcte vous permet de planifier votre trésorerie, d'anticiper vos rentrées d'argent, et d'éviter les litiges avec vos clients. Une erreur de calcul peut créer des malentendus et retarder vos paiements.
          </p>

          <h2>Les différents types de délais de paiement</h2>
          
          <h3>1. "X jours" (délai simple)</h3>
          <p>
            Le paiement est dû X jours calendaires après la date de facturation.
          </p>
          <p>
            <strong>Exemple</strong> : Facture du 15 janvier avec "30 jours" → échéance le 14 février (15 janvier + 30 jours).
          </p>

          <h3>2. "X jours fin de mois"</h3>
          <p>
            Le paiement est dû le dernier jour du mois suivant la date de facturation, plus X jours.
          </p>
          <p>
            <strong>Exemple</strong> : Facture du 15 janvier avec "30 jours fin de mois" → dernier jour de février (29 février) + 30 jours = 30 mars.
          </p>
          <p>
            <strong>Note</strong> : En pratique, "30 jours fin de mois" signifie souvent que si vous facturez avant le 15 du mois, l'échéance est le dernier jour du mois suivant. Si vous facturez après le 15, c'est le dernier jour du mois d'après.
          </p>

          <h3>3. "X jours fin de mois le 15"</h3>
          <p>
            Si la facture est émise avant le 15 du mois, l'échéance est le dernier jour du mois suivant. Si elle est émise après le 15, l'échéance est le dernier jour du mois d'après.
          </p>
          <p>
            <strong>Exemple</strong> : Facture du 10 janvier (avant le 15) → échéance le 29 février (dernier jour de février). Facture du 20 janvier (après le 15) → échéance le 31 mars (dernier jour de mars).
          </p>

          <h3>4. "Paiement à réception"</h3>
          <p>
            Le paiement est dû immédiatement à la réception de la facture, généralement dans les 7 à 15 jours.
          </p>

          <h2>Méthode de calcul : exemples concrets</h2>
          
          <h3>Calcul "30 jours"</h3>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
            <p className="mb-2"><strong>Formule :</strong> Date de facturation + 30 jours calendaires</p>
            <p className="mb-2"><strong>Exemple 1 :</strong> Facture du 15 janvier 2024</p>
            <p className="mb-2">15 janvier + 30 jours = 14 février 2024</p>
            <p className="mb-2"><strong>Exemple 2 :</strong> Facture du 25 janvier 2024</p>
            <p>25 janvier + 30 jours = 24 février 2024</p>
          </div>

          <h3>Calcul "30 jours fin de mois"</h3>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
            <p className="mb-2"><strong>Formule :</strong> Dernier jour du mois suivant + 30 jours</p>
            <p className="mb-2"><strong>Exemple 1 :</strong> Facture du 15 janvier 2024</p>
            <p className="mb-2">Dernier jour de février (29 février) + 30 jours = 30 mars 2024</p>
            <p className="mb-2"><strong>Exemple 2 :</strong> Facture du 5 janvier 2024</p>
            <p>Dernier jour de février (29 février) + 30 jours = 30 mars 2024</p>
            <p className="mt-2 text-sm italic">Note : En pratique, "30 jours fin de mois" donne souvent le 15 du mois suivant le mois suivant.</p>
          </div>

          <h3>Calcul "45 jours fin de mois"</h3>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
            <p className="mb-2"><strong>Formule :</strong> Dernier jour du mois suivant + 45 jours</p>
            <p className="mb-2"><strong>Exemple :</strong> Facture du 10 janvier 2024</p>
            <p>Dernier jour de février (29 février) + 45 jours = 15 avril 2024</p>
          </div>

          <h3>Calcul "30 jours fin de mois le 15"</h3>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
            <p className="mb-2"><strong>Règle :</strong> Si facture avant le 15 → dernier jour du mois suivant. Si après le 15 → dernier jour du mois d'après.</p>
            <p className="mb-2"><strong>Exemple 1 :</strong> Facture du 10 janvier (avant le 15)</p>
            <p className="mb-2">→ Échéance : 29 février 2024 (dernier jour de février)</p>
            <p className="mb-2"><strong>Exemple 2 :</strong> Facture du 20 janvier (après le 15)</p>
            <p>→ Échéance : 31 mars 2024 (dernier jour de mars)</p>
          </div>

          <h2>Tableau récapitulatif des délais courants</h2>
          <div className="overflow-x-auto my-6">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border border-gray-300 px-4 py-2 text-left">Délai</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Signification</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">Exemple (facture du 15 jan)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">15 jours</td>
                  <td className="border border-gray-300 px-4 py-2">15 jours calendaires après facturation</td>
                  <td className="border border-gray-300 px-4 py-2">30 janvier</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">30 jours</td>
                  <td className="border border-gray-300 px-4 py-2">30 jours calendaires après facturation</td>
                  <td className="border border-gray-300 px-4 py-2">14 février</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">30 jours fin de mois</td>
                  <td className="border border-gray-300 px-4 py-2">Dernier jour du mois suivant + 30 jours</td>
                  <td className="border border-gray-300 px-4 py-2">30 mars</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">45 jours fin de mois</td>
                  <td className="border border-gray-300 px-4 py-2">Dernier jour du mois suivant + 45 jours</td>
                  <td className="border border-gray-300 px-4 py-2">15 avril</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 px-4 py-2">60 jours fin de mois</td>
                  <td className="border border-gray-300 px-4 py-2">Dernier jour du mois suivant + 60 jours</td>
                  <td className="border border-gray-300 px-4 py-2">30 avril</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Quel délai choisir pour vos factures</h2>
          
          <h3>Pour les nouveaux clients</h3>
          <ul>
            <li><strong>"15 jours" ou "paiement à réception"</strong> : pour sécuriser vos paiements</li>
            <li><strong>"30 jours"</strong> : délai standard, équilibré</li>
          </ul>

          <h3>Pour les clients réguliers</h3>
          <ul>
            <li><strong>"30 jours fin de mois"</strong> : très courant, donne de la flexibilité au client</li>
            <li><strong>"30 jours"</strong> : plus simple à calculer</li>
          </ul>

          <h3>Pour les gros clients ou agences</h3>
          <ul>
            <li><strong>"45 jours fin de mois"</strong> : délai plus long, souvent négocié</li>
            <li><strong>"60 jours fin de mois"</strong> : pour les très gros comptes</li>
          </ul>

          <h2>Outils pour calculer les échéances</h2>
          <p>
            Plusieurs outils peuvent vous aider à calculer les dates d'échéance :
          </p>
          <ul>
            <li><strong>Calculatrice en ligne</strong> : recherchez "calculateur échéance facture"</li>
            <li><strong>Excel/Google Sheets</strong> : formules de date pour automatiser</li>
            <li><strong>Logiciels de facturation</strong> : calculent automatiquement les échéances</li>
            <li><strong>Calendrier</strong> : méthode manuelle pour vérifier</li>
          </ul>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>Confondre "30 jours" et "30 jours fin de mois"</strong> : ce sont deux formules différentes</li>
            <li><strong>Oublier les années bissextiles</strong> : février peut avoir 28 ou 29 jours</li>
            <li><strong>Ne pas préciser le délai sur la facture</strong> : toujours indiquer clairement la formule utilisée</li>
            <li><strong>Calculer manuellement sans vérifier</strong> : utilisez un outil ou vérifiez avec un calendrier</li>
            <li><strong>Ne pas tenir compte des jours fériés</strong> : les jours fériés ne reportent généralement pas l'échéance</li>
            <li><strong>Oublier de communiquer le délai</strong> : mentionnez-le dans le devis et sur la facture</li>
          </ul>

          <h2>Checklist : calculer les échéances de facture</h2>
          <ul>
            <li>✓ Choisir le délai approprié selon le type de client</li>
            <li>✓ Mentionner le délai dans le devis</li>
            <li>✓ Indiquer clairement le délai sur la facture</li>
            <li>✓ Calculer correctement la date d'échéance</li>
            <li>✓ Vérifier le calcul avec un calendrier ou un outil</li>
            <li>✓ Tenir compte des années bissextiles si nécessaire</li>
            <li>✓ Documenter vos conditions de paiement</li>
            <li>✓ Suivre les échéances pour anticiper les rentrées</li>
            <li>✓ Relancer les clients en cas de retard de paiement</li>
            <li>✓ Utiliser un logiciel de facturation pour automatiser</li>
          </ul>

          <h2>Formules Excel pour calculer les échéances</h2>
          <p>
            Si vous utilisez Excel ou Google Sheets, voici des formules utiles :
          </p>
          <ul>
            <li><strong>"30 jours"</strong> : <code>=A1+30</code> (où A1 contient la date de facturation)</li>
            <li><strong>"30 jours fin de mois"</strong> : <code>=FIN.MOIS(A1;1)+30</code> (Excel) ou <code>=EOMONTH(A1;1)+30</code> (Google Sheets)</li>
            <li><strong>"45 jours fin de mois"</strong> : <code>=FIN.MOIS(A1;1)+45</code></li>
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
              Pour gérer efficacement votre activité, consultez nos guides sur{' '}
              <Link href="/devis-traduction" className="link-internal">la rédaction de devis</Link>,{' '}
              <Link href="/developper-son-activite/organisation-gestion" className="link-internal">l'organisation et la gestion</Link>, et{' '}
              <Link href="/cfe-traducteur-freelance" className="link-internal">la CFE pour traducteurs freelances</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


