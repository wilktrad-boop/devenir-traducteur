import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import AuthorBox from '@/components/AuthorBox'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/formation-traducteur-cned')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/formation-traducteur-cned'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Le CNED propose-t-il une formation de traducteur ?',
    answer: 'Non. Le CNED ne propose ni formation au métier de traducteur, ni diplôme de traduction, ni licence LEA ou LLCER : son catalogue n\'en contient aucune. Il propose des cours de langues en ligne et des préparations aux concours de l\'enseignement (CAPES, agrégation) qui comportent des épreuves de traduction. Les sites qui décrivent une « formation traducteur CNED » avec licence et master se trompent.',
  },
  {
    question: 'Où suivre une formation de traduction à distance ?',
    answer: 'Pour un diplôme, auprès des universités : plusieurs proposent une licence LEA (langues étrangères appliquées) en enseignement à distance, par exemple Strasbourg, Paris Nanterre ou Rouen. Pour les masters professionnels de traduction, les listes de l\'AFFUMT et du réseau européen EMT recensent les formations reconnues ; vérifiez auprès de chacune si un parcours à distance existe. Pour se perfectionner une fois en activité, il existe des formations courtes à distance, comme celles de SFT Services.',
  },
  {
    question: 'Les cours de langue du CNED sont-ils utiles pour devenir traducteur ?',
    answer: 'Ils peuvent aider à consolider une langue, mais ils ne forment pas à la traduction et ne délivrent pas de certification. Un traducteur travaille vers sa langue maternelle à partir d\'une langue maîtrisée au niveau C1-C2 : les cours #JeVeuxParler du CNED vont jusqu\'au C1. La préparation au CAPES ou à l\'agrégation de langues, avec ses épreuves de thème et de version, est un entraînement plus proche de la traduction.',
  },
  {
    question: 'Peut-on devenir traducteur sans diplôme ?',
    answer: 'Oui. La profession n\'est pas réglementée, et la norme ISO 17100 appliquée par les agences reconnaît deux profils sans diplôme de traduction : un diplôme dans un autre domaine avec deux ans d\'expérience à temps plein, ou cinq ans d\'expérience professionnelle à temps plein.',
  },
]

export default function FormationTraducteurCNED() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Se former', href: '/se-former' },
            { label: 'Formation traducteur CNED' },
          ]} />

          <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
            Formation traducteur CNED : ce qui existe vraiment, et les alternatives
          </h1>

          <p className="text-xl text-stone-700 mb-6 leading-relaxed">
            Beaucoup de sites décrivent une « formation traducteur du CNED », avec licence, master et tarifs. Elle n&apos;existe pas : le CNED ne forme pas au métier de traducteur. Il propose en revanche des cours de langues et des préparations aux concours qui comportent de la traduction. Voici ce que le CNED offre réellement, et où se former à la traduction à distance.
          </p>
          <AuthorBox updated="2026-12-04" />
        </div>

        <div className="prose max-w-none">
          <div className="not-prose mb-10 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">L&apos;essentiel</p>
            <ul className="space-y-1.5 text-stone-700 text-sm">
              <li>Le CNED ne propose <strong>ni formation de traducteur, ni diplôme de traduction, ni licence LEA</strong>.</li>
              <li>Il propose des <strong>cours de langues en ligne</strong> (jusqu&apos;au niveau C1) et des <strong>préparations au CAPES et à l&apos;agrégation</strong>, avec thème et version.</li>
              <li>Pour un <strong>diplôme à distance</strong>, il faut passer par une université (licence LEA à distance, masters de traduction).</li>
              <li>La profession n&apos;étant pas réglementée, on peut aussi devenir traducteur <strong>sans diplôme</strong>.</li>
            </ul>
          </div>

          <h2>Ce que le CNED propose réellement</h2>
          <p>
            Le CNED (Centre national d&apos;enseignement à distance) est un établissement public sous tutelle du ministère de l&apos;Éducation nationale. Nous avons vérifié son catalogue 2025 et ses pages en ligne : aucune formation n&apos;y porte sur le métier de traducteur. Ses cursus universitaires concernent la gestion, l&apos;administration publique, les sciences de l&apos;éducation, le notariat et le français langue étrangère. Côté langues, trois offres peuvent intéresser un futur traducteur.
          </p>

          <h3>Les cours de langues en ligne (#JeVeuxParler)</h3>
          <p>
            Anglais, allemand, espagnol, italien et français, du niveau A1 au C1, 100 % en ligne, avec un tutorat et des séances d&apos;oral en option. D&apos;après le catalogue 2025 : 159 € pour trois mois, 199 € pour six mois, 275 € pour un an (255 €, 405 € et 685 € avec les séances d&apos;oral). D&apos;autres langues (arabe, chinois, japonais, portugais, russe) sont proposées par modules.
          </p>
          <p>
            <strong>Pour un traducteur</strong> : utile pour entretenir une langue, mais il n&apos;y a ni traduction au programme, ni certification délivrée. Et le niveau visé s&apos;arrête au C1, quand un traducteur doit maîtriser sa langue source au plus haut niveau.
          </p>

          <h3>Les préparations aux concours de l&apos;enseignement</h3>
          <p>
            Le CNED prépare au CAPES (839 € la préparation complète au concours externe, d&apos;après le catalogue 2025) et à l&apos;agrégation d&apos;anglais, d&apos;allemand ou d&apos;espagnol. Ces concours comportent des épreuves de <strong>thème et de version</strong>, et un module complémentaire « Anglais : entraînement à la traduction » est proposé avec ces préparations.
          </p>
          <p>
            <strong>Pour un traducteur</strong> : c&apos;est l&apos;offre du CNED la plus proche de la traduction, et un entraînement exigeant. Mais elle prépare à enseigner, pas à exercer : rien sur les outils de traduction assistée, les clients, les tarifs ou la spécialisation.
          </p>

          <h3>Les préparations aux certifications de langue</h3>
          <p>
            TOEIC, Cambridge, Bright pour l&apos;allemand : ces certifications attestent d&apos;un niveau de langue. Elles peuvent rassurer un premier client, mais aucune agence ne recrute un traducteur sur cette seule base.
          </p>

          <h2>Où se former à la traduction à distance</h2>

          <h3>Une licence LEA à distance, par une université</h3>
          <p>
            La licence LEA (langues étrangères appliquées) est la porte d&apos;entrée classique vers les masters de traduction. Plusieurs universités la proposent en enseignement à distance — par exemple Strasbourg, Paris Nanterre ou Rouen. C&apos;est probablement ce que cherchent la plupart des personnes qui tapent « CNED traduction » : un diplôme public, à distance, à coût universitaire.
          </p>

          <h3>Un master professionnel de traduction</h3>
          <p>
            Les agences recrutent volontiers au niveau master. Les formations reconnues sont recensées par l&apos;AFFUMT (Association française des formations universitaires aux métiers de la traduction) et par le réseau européen EMT (European Master&apos;s in Translation). Vérifiez auprès de chaque master si un parcours à distance ou en alternance existe. Notre page sur{' '}
            <Link href="/formation-traduction-en-ligne" className="link-internal">la formation en traduction en ligne</Link>{' '}
            compare les types de formations à distance.
          </p>

          <h3>Les formations courtes, une fois en activité</h3>
          <p>
            Pour un traducteur déjà installé, la formation continue passe surtout par des sessions courtes : outils de traduction, post-édition, spécialisation, prospection. SFT Services, l&apos;organisme de formation de la Société française des traducteurs, en propose à distance ; pour un traducteur en libéral, elles peuvent être prises en charge par le FIF PL.
          </p>

          <h2>Et sans diplôme ?</h2>
          <p>
            C&apos;est possible. La profession n&apos;est pas réglementée, et la norme ISO 17100 que suivent les agences reconnaît deux voies sans diplôme de traduction : un diplôme dans un autre domaine avec deux ans d&apos;expérience à temps plein, ou cinq ans d&apos;expérience professionnelle à temps plein. Notre guide{' '}
            <Link href="/devenir-traducteur-sans-diplome" className="link-internal">devenir traducteur sans diplôme</Link>{' '}
            détaille ces seuils et comment les atteindre.
          </p>

          <h2>Quel parcours choisir</h2>
          <ul>
            <li><strong>Vous partez de zéro et visez un diplôme</strong> : licence LEA (à distance si besoin), puis master de traduction.</li>
            <li><strong>Vous avez déjà un diplôme dans un autre domaine</strong> (droit, médecine, ingénierie) : capitalisez dessus, c&apos;est une spécialisation toute trouvée. Voir{' '}
              <Link href="/se-former/choisir-specialisation" className="link-internal">choisir sa spécialisation</Link>.</li>
            <li><strong>Vous visez l&apos;enseignement des langues</strong> : là, la préparation CNED au CAPES ou à l&apos;agrégation a tout son sens.</li>
            <li><strong>Vous êtes déjà traducteur</strong> : formations courtes ciblées sur vos outils, votre spécialité ou votre prospection.</li>
          </ul>

          <h2>FAQ</h2>
          {faqItems.map((item, index) => (
            <div key={index} className="mb-6">
              <h3 className="text-lg font-semibold text-stone-900 mb-2">{item.question}</h3>
              <p className="text-stone-700">{item.answer}</p>
            </div>
          ))}

          <div className="not-prose mt-12 rounded-2xl border border-stone-200 bg-stone-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">Sources</p>
            <ul className="space-y-1.5 text-sm text-stone-600">
              <li>
                <a href="https://www.cned.fr/cursus-universitaires" className="link-internal" target="_blank" rel="noopener noreferrer">CNED — cursus universitaires</a>
              </li>
              <li>
                <a href="https://www.cned.fr/langues" className="link-internal" target="_blank" rel="noopener noreferrer">CNED — langues</a>
              </li>
              <li>
                <a href="https://www.cned.fr/concours-enseignants/capes-d-anglais" className="link-internal" target="_blank" rel="noopener noreferrer">CNED — préparation au CAPES d&apos;anglais</a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-stone-500">
              Vérifié le 4 décembre 2026 sur le catalogue 2025 du CNED. Les tarifs de la campagne 2026-2027 ne sont visibles qu&apos;après connexion à son site.
            </p>
          </div>

          <div className="mt-12 pt-8 border-t border-stone-200">
            <h2>Pour aller plus loin</h2>
            <p>
              Consultez nos guides sur{' '}
              <Link href="/formation-traduction-en-ligne" className="link-internal">les formations en ligne</Link>,{' '}
              <Link href="/se-former/formations-possibles" className="link-internal">les formations possibles</Link>, et{' '}
              <Link href="/se-former/competences-cles" className="link-internal">les compétences clés</Link>.
            </p>
            <p>
              Si vous visez la traduction officielle, sachez qu&apos;aucun diplôme n&apos;est requis pour{' '}
              <Link href="/devenir-traducteur-assermente" className="link-internal">devenir traducteur assermenté</Link> :
              c&apos;est une candidature annuelle devant une cour d&apos;appel, à déposer avant le 1er mars.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
