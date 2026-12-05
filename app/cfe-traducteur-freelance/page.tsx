import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import AuthorBox from '@/components/AuthorBox'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/cfe-traducteur-freelance')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/cfe-traducteur-freelance'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Quand dois-je payer la CFE en tant que traducteur freelance ?',
    answer: 'Au plus tard le 15 décembre de chaque année. L\'avis n\'est plus envoyé par courrier : il est mis en ligne en novembre dans votre espace professionnel sur impots.gouv.fr. Un acompte en juin n\'est demandé que si la CFE de l\'année précédente dépassait 3 000 €, ce qui ne concerne pas un traducteur indépendant classique.',
  },
  {
    question: 'Paie-t-on la CFE la première année d\'activité ?',
    answer: 'Non. L\'année de création, l\'entreprise est exonérée de CFE. L\'année suivante, la base d\'imposition est réduite de moitié. Il faut en revanche déposer la déclaration initiale 1447-C-SD avant le 31 décembre de l\'année de création, même si l\'on est exonéré.',
  },
  {
    question: 'Un traducteur en micro-entreprise est-il exonéré de CFE ?',
    answer: 'Pas en tant que tel. La micro-entreprise ne dispense pas de CFE. En revanche, tout redevable de la cotisation minimum dont le chiffre d\'affaires (celui de l\'année N-2) ne dépasse pas 5 000 € est exonéré de cette cotisation minimum, sans limite de durée. Cela vaut pour tous les statuts, pas seulement la micro-entreprise.',
  },
  {
    question: 'Combien coûte la CFE pour un traducteur qui travaille à domicile ?',
    answer: 'Sans local professionnel, la CFE est calculée sur la base minimum fixée par votre commune, multipliée par le taux voté localement. Pour 2026, la base minimum est comprise entre 250 et 597 € pour un chiffre d\'affaires jusqu\'à 10 000 €, et entre 250 et 1 194 € jusqu\'à 32 600 €. Le montant à payer dépend donc beaucoup de la commune : seul votre avis donne le chiffre exact.',
  },
  {
    question: 'Les traducteurs littéraires paient-ils la CFE ?',
    answer: 'Les auteurs de traductions d\'œuvres, affiliés au régime des artistes-auteurs et rémunérés en droits d\'auteur, peuvent être exonérés pour cette activité (article 1460 du CGI). L\'exonération ne s\'applique pas aux traductions techniques ou commerciales, ni au travail pour des agences.',
  },
]

const bareme = [
  { ca: "Jusqu'à 10 000 €", base: '250 à 597 €' },
  { ca: '10 001 à 32 600 €', base: '250 à 1 194 €' },
  { ca: '32 601 à 100 000 €', base: '250 à 2 509 €' },
  { ca: '100 001 à 250 000 €', base: '250 à 4 183 €' },
]

export default function CFETraducteurFreelance() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Développer son activité', href: '/developper-son-activite' },
            { label: 'CFE traducteur freelance' },
          ]} />

          <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
            CFE traducteur freelance : comprendre et calculer la cotisation foncière
          </h1>

          <p className="text-xl text-stone-700 mb-8 leading-relaxed">
            La cotisation foncière des entreprises (CFE) surprend chaque année des traducteurs installés à domicile, qui pensaient ne pas être concernés. Voici qui la paie, quand, combien, et dans quels cas on en est exonéré — avec les règles en vigueur pour 2026.
          </p>
          <AuthorBox updated="2026-12-04" />
        </div>

        <div className="prose max-w-none">
          <div className="not-prose mb-10 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">L&apos;essentiel</p>
            <ul className="space-y-1.5 text-stone-700 text-sm">
              <li>Échéance : <strong>15 décembre</strong>. L&apos;avis est uniquement en ligne, dans votre espace professionnel.</li>
              <li><strong>Année de création exonérée</strong>, base réduite de moitié l&apos;année suivante.</li>
              <li>Chiffre d&apos;affaires de N-2 <strong>≤ 5 000 €</strong> : exonération de la cotisation minimum, quel que soit le statut.</li>
              <li>À domicile, la CFE est calculée sur la <strong>base minimum</strong> de la commune.</li>
              <li>Pas d&apos;exonération propre aux traducteurs, sauf les <strong>traducteurs littéraires</strong> payés en droits d&apos;auteur.</li>
            </ul>
          </div>

          <h2>Qu&apos;est-ce que la CFE ?</h2>
          <p>
            La CFE est un impôt local dû par les entreprises et les indépendants qui exercent une activité professionnelle non salariée, au 1er janvier de l&apos;année. Elle a remplacé la taxe professionnelle en 2010. Elle est due même si vous ne faites pas de bénéfice : elle ne dépend pas de votre résultat, mais de la valeur locative de vos locaux ou, à défaut, d&apos;une base minimum fixée par la commune.
          </p>

          <h2>Qui la paie ?</h2>
          <p>
            Tout traducteur indépendant, quel que soit son statut : micro-entreprise, entreprise individuelle au réel, EURL, SASU. La micro-entreprise <strong>n&apos;exonère pas</strong> de CFE — c&apos;est la confusion la plus répandue, entretenue par de nombreux sites.
          </p>
          <p>
            La seule exonération liée au métier concerne les <strong>auteurs de traductions d&apos;œuvres</strong> (article 1460 du Code général des impôts) : un traducteur littéraire affilié au régime des artistes-auteurs et payé en droits d&apos;auteur peut être exonéré pour cette activité. La doctrine fiscale exclut explicitement les traductions techniques et commerciales (brochures, catalogues, dépliants). Un traducteur qui travaille pour des agences ou des entreprises paie donc la CFE normalement.
          </p>

          <h2>Les cas où vous ne payez pas (ou moins)</h2>

          <h3>L&apos;année de création</h3>
          <p>
            L&apos;entreprise est exonérée de CFE pour l&apos;année de sa création. L&apos;année suivante, la base d&apos;imposition est <strong>réduite de 50 %</strong>. Exemple : installé en juin 2026, vous ne payez rien en 2026 et une CFE réduite de moitié en décembre 2027.
          </p>
          <p>
            Attention, l&apos;exonération ne dispense pas de la déclaration : la <strong>déclaration initiale 1447-C-SD</strong> doit être déposée auprès de votre service des impôts des entreprises avant le 31 décembre de l&apos;année de création.
          </p>

          <h3>Un chiffre d&apos;affaires jusqu&apos;à 5 000 €</h3>
          <p>
            Depuis 2019, tout redevable de la cotisation minimum dont le chiffre d&apos;affaires ne dépasse pas <strong>5 000 €</strong> en est exonéré. Ce n&apos;est ni limité à trois ans ni réservé aux micro-entrepreneurs, contrairement à ce qu&apos;on lit souvent. Le chiffre d&apos;affaires retenu est celui de l&apos;année N-2 (ramené à douze mois si l&apos;entreprise a été créée en cours d&apos;année).
          </p>
          <p>
            Concrètement, un traducteur qui démarre doucement, ou qui traduit en complément d&apos;un salaire, peut ne jamais payer de CFE tant qu&apos;il reste sous ce seuil.
          </p>

          <h2>Comment est calculé le montant</h2>
          <p>
            <strong>CFE = base d&apos;imposition × taux voté par la commune (ou l&apos;intercommunalité)</strong>
          </p>
          <p>
            Si vous disposez d&apos;un local professionnel, la base est sa valeur locative. Si vous travaillez à domicile, ce qui est le cas de la plupart des traducteurs, c&apos;est la <strong>base minimum</strong> qui s&apos;applique. Chaque commune la fixe dans une fourchette qui dépend de votre chiffre d&apos;affaires de N-2. Barème 2026 :
          </p>
          <div className="overflow-x-auto my-6">
            <table className="min-w-full border border-stone-300">
              <thead className="bg-stone-100">
                <tr>
                  <th className="border border-stone-300 px-4 py-2 text-left">Chiffre d&apos;affaires HT de N-2</th>
                  <th className="border border-stone-300 px-4 py-2 text-left">Base minimum (fixée par la commune)</th>
                </tr>
              </thead>
              <tbody>
                {bareme.map((b) => (
                  <tr key={b.ca}>
                    <td className="border border-stone-300 px-4 py-2">{b.ca}</td>
                    <td className="border border-stone-300 px-4 py-2">{b.base}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Ces montants sont des <strong>bases</strong>, pas la somme à payer : on leur applique ensuite le taux local, qui varie fortement d&apos;une commune à l&apos;autre. Deux traducteurs au même chiffre d&apos;affaires peuvent ainsi payer du simple au triple selon leur adresse. Seul votre avis d&apos;imposition donne le chiffre exact ; pour budgéter, partez du montant de l&apos;année précédente ou demandez une estimation à votre service des impôts des entreprises.
          </p>

          <h2>Quand et comment payer</h2>
          <ul>
            <li><strong>Avis</strong> : mis en ligne en novembre dans votre espace professionnel sur impots.gouv.fr. Il n&apos;est plus envoyé par courrier : si vous n&apos;allez pas le chercher, personne ne vous préviendra.</li>
            <li><strong>Échéance</strong> : 15 décembre (reportée au jour ouvrable suivant si elle tombe un week-end ou un jour férié).</li>
            <li><strong>Paiement</strong> : en ligne ou par prélèvement (mensuel ou à l&apos;échéance). Le chèque n&apos;est plus la voie normale.</li>
            <li><strong>Retard</strong> : majoration de 5 %.</li>
            <li><strong>Acompte de juin</strong> : seulement si la CFE de l&apos;année précédente dépassait 3 000 €. Un traducteur indépendant n&apos;est en pratique jamais concerné.</li>
          </ul>
          <p>
            Le plus simple : adhérer au prélèvement mensuel, qui étale la charge sur l&apos;année et supprime le risque d&apos;oubli.
          </p>

          <h2>La CFE parmi vos autres charges</h2>
          <p>
            En micro-entreprise, la CFE est la principale charge qui ne dépend pas de votre chiffre d&apos;affaires du mois. Elle s&apos;ajoute :
          </p>
          <ul>
            <li>aux <strong>cotisations sociales</strong> : 25,6 % du chiffre d&apos;affaires en 2026 pour une activité libérale non réglementée comme la traduction ;</li>
            <li>à l&apos;<strong>impôt sur le revenu</strong>, ou au versement libératoire si vous l&apos;avez choisi ;</li>
            <li>à la <strong>contribution à la formation professionnelle</strong>, qui ouvre droit au financement de formations par le FIF PL.</li>
          </ul>
          <p>
            Intégrez-la dans le calcul de votre tarif : notre guide sur{' '}
            <Link href="/tarif-traducteur" className="link-internal">le tarif du traducteur</Link>{' '}
            montre comment partir de vos charges réelles, et le{' '}
            <a href="https://www.outils-traduction.fr/calculateur-tarif-traduction/" className="link-internal" target="_blank" rel="noopener">
              calculateur de tarif de traduction
            </a>{' '}
            fait le calcul pour vous.
          </p>

          <h2>Erreurs fréquentes</h2>
          <ul>
            <li><strong>Croire que la micro-entreprise exonère de CFE</strong> : faux, seul le seuil de 5 000 € de chiffre d&apos;affaires exonère de la cotisation minimum.</li>
            <li><strong>Oublier la déclaration 1447-C-SD</strong> l&apos;année de création, au motif qu&apos;on est exonéré.</li>
            <li><strong>Attendre un courrier</strong> : l&apos;avis n&apos;existe plus qu&apos;en ligne.</li>
            <li><strong>Prendre la base minimum pour le montant dû</strong> : il faut lui appliquer le taux de la commune.</li>
            <li><strong>Payer en retard</strong> : 5 % de majoration, pour un oubli.</li>
          </ul>

          <h2>Sources</h2>
          <ul>
            <li>
              <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F23547" className="link-internal" target="_blank" rel="noopener">
                Service-public : CFE, calcul et paiement
              </a>
            </li>
            <li>
              <a href="https://entreprendre.service-public.gouv.fr/vosdroits/F32389" className="link-internal" target="_blank" rel="noopener">
                Service-public : CFE des micro-entrepreneurs et des entreprises sans local
              </a>
            </li>
            <li>
              <a href="https://bofip.impots.gouv.fr/doctrine/BOI-IF-CFE-20-20-40-10" className="link-internal" target="_blank" rel="noopener">
                BOFiP : cotisation minimum et exonération sous 5 000 €
              </a>
            </li>
          </ul>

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
              Pour mieux gérer votre activité, consultez nos guides sur{' '}
              <Link href="/developper-son-activite/rentabilite" className="link-internal">la rentabilité</Link>,{' '}
              <Link href="/calcul-echeance-facture" className="link-internal">le calcul des échéances de facture</Link>, et{' '}
              <Link href="/developper-son-activite/organisation-gestion" className="link-internal">l&apos;organisation et la gestion</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
