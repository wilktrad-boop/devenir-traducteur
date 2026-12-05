import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import AuthorBox from '@/components/AuthorBox'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/calcul-echeance-facture')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/calcul-echeance-facture'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Comment calculer une échéance « 30 jours fin de mois » ?',
    answer: 'Deux méthodes sont admises. Méthode 1 : on ajoute 30 jours à la date de la facture, puis on va à la fin du mois obtenu (facture du 15 janvier 2027 → 14 février → échéance le 28 février 2027). Méthode 2 : on va à la fin du mois de la facture, puis on ajoute 30 jours (31 janvier + 30 jours → échéance le 2 mars 2027). Les deux sont valables : précisez celle que vous appliquez dans vos conditions générales ou sur la facture.',
  },
  {
    question: 'Quelle est la différence entre « 30 jours » et « 30 jours fin de mois » ?',
    answer: '« 30 jours » (ou « 30 jours date de facture ») signifie 30 jours calendaires à compter de la date d\'émission. « 30 jours fin de mois » ajoute un passage par la fin du mois, ce qui repousse l\'échéance de quelques jours à un mois selon la date de la facture. Pour le traducteur, « 30 jours » est donc toujours plus favorable.',
  },
  {
    question: 'Comment calculer « 45 jours fin de mois » ?',
    answer: 'Même principe, avec deux méthodes admises. Méthode 1 : date de facture + 45 jours, puis fin du mois (15 janvier 2027 → 1er mars → 31 mars 2027). Méthode 2 : fin du mois de la facture + 45 jours (31 janvier → 17 mars 2027). C\'est le délai maximal que l\'on peut convenir entre professionnels en « fin de mois ».',
  },
  {
    question: 'Quel est le délai de paiement maximal entre professionnels ?',
    answer: 'Selon l\'article L. 441-10 du Code de commerce, le délai convenu ne peut pas dépasser 60 jours à compter de la date d\'émission de la facture, ou 45 jours fin de mois si c\'est expressément prévu au contrat. Sans accord, le délai est de 30 jours après l\'exécution de la prestation. Un « 60 jours fin de mois » est donc hors des clous.',
  },
  {
    question: 'Que faire si un client paie en retard ?',
    answer: 'Entre professionnels, les pénalités de retard sont dues de plein droit dès le lendemain de l\'échéance, sans rappel nécessaire, ainsi qu\'une indemnité forfaitaire de 40 € pour frais de recouvrement. Leur taux et l\'indemnité doivent figurer sur vos factures. Ces règles ne s\'appliquent pas aux particuliers.',
  },
]

const exemples = [
  { delai: '15 jours', regle: 'Date de facture + 15 jours', resultat: '30 janvier 2027' },
  { delai: '30 jours', regle: 'Date de facture + 30 jours', resultat: '14 février 2027' },
  { delai: '30 jours fin de mois (méthode 1)', regle: 'Date + 30 jours, puis fin du mois', resultat: '28 février 2027' },
  { delai: '30 jours fin de mois (méthode 2)', regle: 'Fin du mois de facture + 30 jours', resultat: '2 mars 2027' },
  { delai: '45 jours fin de mois (méthode 1)', regle: 'Date + 45 jours, puis fin du mois', resultat: '31 mars 2027' },
  { delai: '45 jours fin de mois (méthode 2)', regle: 'Fin du mois de facture + 45 jours', resultat: '17 mars 2027' },
  { delai: '60 jours', regle: 'Date de facture + 60 jours (maximum légal)', resultat: '16 mars 2027' },
]

export default function CalculEcheanceFacture() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Développer son activité', href: '/developper-son-activite' },
            { label: 'Calcul échéance facture' },
          ]} />

          <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
            Calcul échéance facture : comprendre les délais de paiement
          </h1>

          <p className="text-xl text-stone-700 mb-8 leading-relaxed">
            « 30 jours », « 30 jours fin de mois », « 45 jours fin de mois » : ces formules ne donnent pas la même date, et une partie des explications qui circulent sont fausses. Voici comment calculer une échéance de facture, avec les deux méthodes admises pour les délais « fin de mois », les plafonds légaux et des exemples sur 2027.
          </p>
          <AuthorBox updated="2026-12-04" />
        </div>

        <div className="prose max-w-none">
          <div className="not-prose mb-10 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">L&apos;essentiel</p>
            <ul className="space-y-1.5 text-stone-700 text-sm">
              <li>« X jours » : on compte X jours calendaires à partir de la <strong>date d&apos;émission</strong> de la facture.</li>
              <li>« X jours fin de mois » : <strong>deux méthodes admises</strong>, qui ne donnent pas la même date. Précisez la vôtre.</li>
              <li>Entre professionnels, <strong>60 jours date de facture ou 45 jours fin de mois au maximum</strong>.</li>
              <li>Sans délai convenu : <strong>30 jours</strong> après la réalisation de la prestation.</li>
              <li>Retard de paiement : pénalités dues de plein droit + <strong>indemnité forfaitaire de 40 €</strong>.</li>
            </ul>
          </div>

          <h2>Les délais simples : « X jours »</h2>
          <p>
            Le paiement est dû X jours calendaires après la date d&apos;émission de la facture. Les week-ends et jours fériés comptent. On parle aussi de « 30 jours date de facture » ou « 30 jours nets ».
          </p>
          <p>
            <strong>Exemple</strong> : facture du 15 janvier 2027 à 30 jours → échéance le <strong>14 février 2027</strong>.
          </p>
          <p>
            « Paiement à réception » signifie paiement immédiat, à la réception de la facture — pas « sous 15 jours ». Si vous voulez laisser une semaine, écrivez « 8 jours ».
          </p>

          <h2>Les délais « fin de mois » : deux méthodes</h2>
          <p>
            C&apos;est là que se trouvent la plupart des erreurs. Pour un délai « X jours fin de mois », l&apos;administration admet deux façons de compter. Aucune n&apos;est plus légale que l&apos;autre : ce qui compte, c&apos;est que vous et votre client appliquiez la même.
          </p>

          <h3>Méthode 1 : on ajoute X jours, puis on va à la fin du mois</h3>
          <div className="not-prose bg-stone-50 p-6 rounded-lg border border-stone-200 my-6 text-stone-700">
            <p className="mb-2"><strong>Facture du 15 janvier 2027, « 30 jours fin de mois »</strong></p>
            <p className="mb-2">15 janvier + 30 jours = 14 février → fin de février</p>
            <p>→ Échéance : <strong>28 février 2027</strong></p>
          </div>

          <h3>Méthode 2 : on va à la fin du mois, puis on ajoute X jours</h3>
          <div className="not-prose bg-stone-50 p-6 rounded-lg border border-stone-200 my-6 text-stone-700">
            <p className="mb-2"><strong>Facture du 15 janvier 2027, « 30 jours fin de mois »</strong></p>
            <p className="mb-2">Fin de janvier = 31 janvier → + 30 jours</p>
            <p>→ Échéance : <strong>2 mars 2027</strong></p>
          </div>
          <p>
            Selon la date de la facture, l&apos;écart entre les deux méthodes va de quelques jours à presque un mois. Pour un traducteur qui facture des agences en fin de mois, ce n&apos;est pas un détail de trésorerie.
          </p>

          <h3>Et « 30 jours fin de mois le 10 » (ou « le 15 ») ?</h3>
          <p>
            Certaines agences ajoutent un jour de paiement fixe : on calcule l&apos;échéance « fin de mois », puis le règlement intervient le 10 (ou le 15) du mois suivant. Concrètement, cela allonge encore le délai. Acceptez-le si vous le voulez, mais vérifiez que le total reste dans le plafond légal ci-dessous.
          </p>

          <h2>Tableau récapitulatif (facture du 15 janvier 2027)</h2>
          <div className="overflow-x-auto my-6">
            <table className="min-w-full border border-stone-300">
              <thead className="bg-stone-100">
                <tr>
                  <th className="border border-stone-300 px-4 py-2 text-left">Délai</th>
                  <th className="border border-stone-300 px-4 py-2 text-left">Calcul</th>
                  <th className="border border-stone-300 px-4 py-2 text-left">Échéance</th>
                </tr>
              </thead>
              <tbody>
                {exemples.map((e) => (
                  <tr key={e.delai}>
                    <td className="border border-stone-300 px-4 py-2">{e.delai}</td>
                    <td className="border border-stone-300 px-4 py-2">{e.regle}</td>
                    <td className="border border-stone-300 px-4 py-2">{e.resultat}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Pour faire le calcul sur vos propres dates sans risque d&apos;erreur, le{' '}
            <a href="https://www.outils-traduction.fr/outils/simulateur-delai-paiement/" className="link-internal" target="_blank" rel="noopener">
              simulateur de délai de paiement
            </a>{' '}
            d&apos;outils-traduction.fr calcule la date de paiement et compare les conditions en un coup d&apos;œil.
          </p>

          <h2>Les plafonds légaux entre professionnels</h2>
          <p>
            L&apos;article L. 441-10 du Code de commerce encadre les délais de paiement entre professionnels — donc entre vous et une agence ou une entreprise cliente :
          </p>
          <ul>
            <li><strong>Sans délai convenu</strong> : 30 jours après l&apos;exécution de la prestation.</li>
            <li><strong>Délai convenu</strong> : 60 jours maximum à compter de la date d&apos;émission de la facture.</li>
            <li><strong>Par dérogation</strong> : 45 jours fin de mois, à condition que ce soit expressément prévu au contrat et ne constitue pas un abus manifeste.</li>
          </ul>
          <p>
            Un « 60 jours fin de mois » ou un « 90 jours », que l&apos;on voit encore dans certains contrats d&apos;agence, dépasse ces plafonds. Vous pouvez le refuser, ou au minimum le négocier.
          </p>
          <p>
            Ces règles ne concernent pas les particuliers. Pour une traduction de documents personnels, demandez simplement le paiement à la commande ou à la livraison.
          </p>

          <h2>Les mentions à faire figurer sur la facture</h2>
          <ul>
            <li>la <strong>date d&apos;échéance</strong> (une date, pas seulement « 30 jours fin de mois ») ;</li>
            <li>le <strong>taux des pénalités de retard</strong> ;</li>
            <li>l&apos;<strong>indemnité forfaitaire de 40 €</strong> pour frais de recouvrement, due par un client professionnel en retard ;</li>
            <li>les éventuelles conditions d&apos;escompte pour paiement anticipé (ou « pas d&apos;escompte »).</li>
          </ul>
          <p>
            Écrire la date en clair sur la facture règle la question des deux méthodes : il n&apos;y a plus rien à interpréter. Notre guide sur{' '}
            <Link href="/devis-traduction" className="link-internal">le devis de traduction</Link>{' '}
            montre comment annoncer ces conditions dès le devis.
          </p>

          <h2>Quel délai choisir pour vos factures de traduction</h2>
          <ul>
            <li><strong>Nouveau client direct</strong> : paiement à la commande (acompte) ou à 15 jours.</li>
            <li><strong>Client régulier</strong> : 30 jours date de facture, simple à suivre.</li>
            <li><strong>Agence</strong> : vous subirez souvent son délai standard (30 ou 45 jours fin de mois). Vérifiez qu&apos;il respecte le plafond légal et notez la méthode de calcul.</li>
          </ul>
          <p>
            Avant d&apos;accepter un délai long, regardez qui vous avez en face : notre page sur{' '}
            <Link href="/scammer-traduction" className="link-internal">les arnaques en traduction</Link>{' '}
            et l&apos;outil pour{' '}
            <a href="https://www.outils-traduction.fr/outils/evaluer-client-traduction/" className="link-internal" target="_blank" rel="noopener">
              évaluer un client de traduction
            </a>{' '}
            aident à repérer les mauvais payeurs.
          </p>

          <h2>Formules Excel et Google Sheets</h2>
          <p>Avec la date de facture en A1 :</p>
          <ul>
            <li><strong>30 jours</strong> : <code>=A1+30</code></li>
            <li><strong>30 jours fin de mois, méthode 1</strong> : <code>=FIN.MOIS(A1+30;0)</code></li>
            <li><strong>30 jours fin de mois, méthode 2</strong> : <code>=FIN.MOIS(A1;0)+30</code></li>
            <li><strong>45 jours fin de mois, méthode 1</strong> : <code>=FIN.MOIS(A1+45;0)</code></li>
            <li><strong>45 jours fin de mois, méthode 2</strong> : <code>=FIN.MOIS(A1;0)+45</code></li>
          </ul>
          <p>
            Dans Google Sheets en anglais, la fonction s&apos;appelle <code>EOMONTH</code> et le séparateur est la virgule. Un logiciel de facturation fait ce calcul pour vous : notre sélection de{' '}
            <a href="https://www.outils-traduction.fr/outils-organisation-seo/logiciels-gestion-traducteur/" className="link-internal" target="_blank" rel="noopener">
              logiciels de gestion pour traducteurs
            </a>{' '}
            compare les options.
          </p>

          <h2>FAQ</h2>
          {faqItems.map((item, index) => (
            <div key={index} className="mb-6">
              <h3 className="text-lg font-semibold text-stone-900 mb-2">{item.question}</h3>
              <p className="text-stone-700">{item.answer}</p>
            </div>
          ))}

          <div className="mt-12 pt-8 border-t border-stone-200">
            <h2>Pour aller plus loin</h2>
            <p>
              Pour gérer efficacement votre activité, consultez nos guides sur{' '}
              <Link href="/devis-traduction" className="link-internal">la rédaction de devis</Link>,{' '}
              <Link href="/developper-son-activite/organisation-gestion" className="link-internal">l&apos;organisation et la gestion</Link>, et{' '}
              <Link href="/cfe-traducteur-freelance" className="link-internal">la CFE pour traducteurs freelances</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
