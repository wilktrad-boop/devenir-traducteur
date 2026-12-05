import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import AuthorBox from '@/components/AuthorBox'
import FormationSFT from '@/components/FormationSFT'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/devenir-interprete-judiciaire')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/devenir-interprete-judiciaire'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Comment devenir interprète pour la police ?',
    answer: 'Il n\'existe pas de recrutement propre à la police ou à la gendarmerie. Les enquêteurs choisissent l\'interprète dans un ordre fixé par l\'article D594-16 du Code de procédure pénale : d\'abord parmi les experts inscrits sur une liste de cour d\'appel, ensuite sur la liste des interprètes tenue par le procureur de chaque tribunal judiciaire, et en cas de nécessité, une personne majeure inscrite sur aucune liste. Pour être sollicité régulièrement, il faut donc figurer sur l\'une des deux listes.',
  },
  {
    question: 'Faut-il un diplôme pour devenir interprète judiciaire ?',
    answer: 'Non. Pour la liste de la cour d\'appel, c\'est l\'expérience professionnelle suffisante qui est examinée. Pour la liste du procureur (dite liste CESEDA), le candidat doit justifier de sa compétence par un diplôme ou par son expérience. Une langue rare, maîtrisée et pratiquée, est un vrai atout.',
  },
  {
    question: 'Quelle différence entre interprète expert et interprète de la liste du procureur ?',
    answer: 'L\'expert interprète est inscrit sur la liste d\'une cour d\'appel après une procédure annuelle exigeante (dossier avant le 1er mars, formation à l\'expertise, enquête de moralité). L\'interprète de la liste du procureur est inscrit par le tribunal judiciaire de son ressort, avec des conditions plus légères. Seul l\'expert peut se présenter comme expert et réaliser des traductions certifiées pour les particuliers.',
  },
  {
    question: 'Combien est payé un interprète en garde à vue ?',
    answer: 'En matière pénale, l\'interprétariat est payé à l\'heure de présence, toute heure commencée étant due. Selon le barème du ministère de la Justice pour les missions depuis le 22 septembre 2023 : 42 € la première heure et 30 € les suivantes en semaine de 7 h à 22 h, davantage la nuit, le week-end et les jours fériés. Les montants sont plus élevés pour l\'interprète qui a exercé son droit d\'option (65 € puis 46,50 €).',
  },
  {
    question: 'Peut-on être interprète pour la police sans être sur une liste ?',
    answer: 'Oui, ponctuellement : en cas de nécessité, l\'enquêteur peut requérir une personne majeure inscrite sur aucune liste, à condition qu\'elle ne soit ni enquêteur, ni magistrat, ni greffier dans le dossier, ni partie, ni témoin. Elle prête alors serment à chaque mission. C\'est une solution de dépannage, pas une voie pour exercer régulièrement.',
  },
]

const tarifs = [
  { creneau: 'Semaine, 7 h – 22 h', base: '42 € / 30 €', option: '65 € / 46,50 €' },
  { creneau: 'Semaine, 22 h – 7 h', base: '49,50 € / 37,50 €', option: '76,80 € / 58 €' },
  { creneau: 'Week-end et jours fériés, 7 h – 22 h', base: '49,50 € / 37,50 €', option: '76,80 € / 58 €' },
  { creneau: 'Week-end et jours fériés, 22 h – 7 h', base: '57 € / 45 €', option: '88,50 € / 69,80 €' },
]

export default function DevenirInterpreteJudiciaire() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Se former', href: '/se-former' },
            { label: 'Devenir interprète judiciaire' },
          ]} />

          <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
            Devenir interprète judiciaire ou interprète pour la police
          </h1>

          <p className="text-xl text-stone-700 mb-6 leading-relaxed">
            Gardes à vue, auditions, audiences : la police, la gendarmerie et les tribunaux ont besoin d&apos;interprètes tous les jours, à toute heure, et en manquent dans de nombreuses langues. Il n&apos;existe pourtant aucun concours ni recrutement « interprète de police ». Il existe trois voies, avec des exigences très différentes. Voici lesquelles, comment y entrer, et ce que paie une mission.
          </p>
          <AuthorBox updated="2026-12-04" />
        </div>

        <div className="prose max-w-none">
          <div className="not-prose mb-10 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">L&apos;essentiel</p>
            <ul className="space-y-1.5 text-stone-700 text-sm">
              <li>Pas de recrutement propre à la police : l&apos;enquêteur choisit l&apos;interprète selon un <strong>ordre fixé par le Code de procédure pénale</strong>.</li>
              <li>Voie 1 : <strong>expert interprète</strong> sur la liste d&apos;une cour d&apos;appel — la plus exigeante, la plus reconnue.</li>
              <li>Voie 2 : <strong>liste des interprètes du procureur</strong> de votre tribunal judiciaire — plus accessible.</li>
              <li>Voie 3 : la réquisition <strong>ponctuelle, hors liste</strong> — un dépannage, pas un métier.</li>
              <li>Aucun diplôme n&apos;est exigé ; le paiement suit un <strong>barème horaire</strong> national.</li>
            </ul>
          </div>

          <h2>Qui choisit l&apos;interprète, et dans quel ordre</h2>
          <p>
            Quand une personne gardée à vue, entendue ou jugée ne comprend pas le français, elle a droit à un interprète. L&apos;article D594-16 du Code de procédure pénale fixe l&apos;ordre dans lequel l&apos;interprète est choisi :
          </p>
          <ol>
            <li>parmi les <strong>experts inscrits</strong> sur la liste nationale ou sur la liste d&apos;une cour d&apos;appel ;</li>
            <li>à défaut, sur la <strong>liste des interprètes traducteurs</strong> tenue par le procureur de la République (prévue par le Code de l&apos;entrée et du séjour des étrangers, d&apos;où son surnom de « liste CESEDA ») ;</li>
            <li>en cas de nécessité, une <strong>personne majeure inscrite sur aucune liste</strong>.</li>
          </ol>
          <p>
            Devenir interprète pour la police, c&apos;est donc entrer dans l&apos;une de ces trois cases. Dans les faits, les services d&apos;enquête appellent les interprètes qu&apos;ils connaissent et qui répondent : la disponibilité compte autant que l&apos;inscription.
          </p>

          <h2>Voie 1 : expert interprète près une cour d&apos;appel</h2>
          <p>
            C&apos;est la voie royale. L&apos;expert interprète est inscrit, dans la spécialité interprétariat, sur la liste dressée chaque année par une cour d&apos;appel. Il est sollicité en priorité, peut se présenter comme expert et, s&apos;il est aussi inscrit en traduction, réaliser des traductions certifiées.
          </p>
          <p>
            La procédure est la même que pour les traducteurs :
          </p>
          <ul>
            <li>dossier déposé <strong>en ligne, avant le 1er mars</strong> (le 28 février 2027 à 23 h 59 pour la prochaine campagne) ;</li>
            <li>adressé au procureur près le <strong>tribunal judiciaire du siège de la cour d&apos;appel</strong> choisie ;</li>
            <li><strong>aucun diplôme exigé</strong>, mais une expérience suffisante, documentée ;</li>
            <li>une <strong>formation à l&apos;expertise</strong> obligatoire ;</li>
            <li>une enquête de moralité, puis le serment ;</li>
            <li>une première inscription probatoire de trois ans, puis cinq ans renouvelables.</li>
          </ul>
          <p>
            Tout le détail est dans notre guide{' '}
            <Link href="/devenir-traducteur-assermente" className="link-internal">devenir traducteur assermenté</Link>, qui s&apos;applique à l&apos;identique aux interprètes.
          </p>

          <h2>Voie 2 : la liste des interprètes du procureur</h2>
          <p>
            Chaque procureur de la République tient une liste d&apos;interprètes traducteurs, prévue par les articles R141-1 et suivants du Code de l&apos;entrée et du séjour des étrangers et du droit d&apos;asile. Elle sert d&apos;abord aux procédures concernant les étrangers (zones d&apos;attente, rétention), et en second rang dans les enquêtes pénales, quand aucun expert n&apos;est disponible.
          </p>
          <p>Les conditions sont plus légères que pour l&apos;expertise :</p>
          <ul>
            <li><strong>exercer ou être domicilié</strong> dans le ressort du tribunal judiciaire ;</li>
            <li>justifier de sa <strong>compétence par un diplôme ou par son expérience</strong> ;</li>
            <li>ne pas avoir commis de faits contraires à l&apos;honneur, à la probité ou aux bonnes mœurs.</li>
          </ul>
          <p>
            La liste est dressée chaque année au cours de la <strong>première quinzaine de janvier</strong>, l&apos;inscription vaut cinq ans, et l&apos;interprète prête serment devant le tribunal judiciaire. Le texte ne fixe pas de date limite de candidature : renseignez-vous auprès du parquet de votre tribunal judiciaire, en visant l&apos;automne pour la liste de janvier. Un expert de cour d&apos;appel peut y être inscrit de droit s&apos;il le demande.
          </p>
          <p>
            Deux limites à connaître. L&apos;interprète de cette liste ne peut pas se présenter comme expert — l&apos;usage du titre sans inscription est puni par la loi du 29 juin 1971. Et il ne peut pas certifier de traductions pour des particuliers. La{' '}
            <a href="https://www.sft.fr/nos-metiers/fiches/assermentation-traduction-interpretation/designe/ceseda" className="link-internal" target="_blank" rel="noopener">
              SFT détaille ces différences
            </a>
            .
          </p>

          <h2>Voie 3 : la réquisition hors liste</h2>
          <p>
            En cas de nécessité, l&apos;enquêteur peut faire appel à une <strong>personne majeure inscrite sur aucune liste</strong>, à condition qu&apos;elle ne soit ni enquêteur, ni magistrat, ni greffier dans le dossier, ni partie, ni témoin. Elle prête serment à chaque mission, consigné par procès-verbal, et est tenue à la confidentialité.
          </p>
          <p>
            C&apos;est ainsi que beaucoup d&apos;interprètes en langues rares commencent : un appel un soir, parce que personne d&apos;autre ne parle la langue. Mais c&apos;est une solution de dépannage. Pour être appelé régulièrement, l&apos;inscription sur une liste s&apos;impose — et ces premières missions constituent justement l&apos;expérience à faire valoir dans le dossier.
          </p>

          <h2>Ce que paie une mission</h2>
          <p>
            En matière pénale, l&apos;interprétariat est payé <strong>à l&apos;heure de présence</strong>, toute heure commencée étant due, selon un barème fixé par arrêté. Barème du ministère de la Justice pour les missions réalisées depuis le 22 septembre 2023 (première heure / heures suivantes) :
          </p>
          <div className="overflow-x-auto my-6">
            <table className="min-w-full border border-stone-300 text-sm">
              <thead className="bg-stone-100">
                <tr>
                  <th className="border border-stone-300 px-3 py-2 text-left">Créneau</th>
                  <th className="border border-stone-300 px-3 py-2 text-left">Tarif de base</th>
                  <th className="border border-stone-300 px-3 py-2 text-left">Avec droit d&apos;option</th>
                </tr>
              </thead>
              <tbody>
                {tarifs.map((t) => (
                  <tr key={t.creneau}>
                    <td className="border border-stone-300 px-3 py-2">{t.creneau}</td>
                    <td className="border border-stone-300 px-3 py-2">{t.base}</td>
                    <td className="border border-stone-300 px-3 py-2">{t.option}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Le <strong>droit d&apos;option</strong>, ouvert aux interprètes-traducteurs depuis fin 2020, permet de se rattacher au régime des travailleurs indépendants : le tarif est plus élevé, mais l&apos;interprète paie lui-même ses cotisations (il fournit pour cela une attestation de vigilance URSSAF). Les frais de déplacement sont remboursés selon un forfait. La traduction écrite est payée à la page de 250 mots : 25 €, ou 38,50 € avec droit d&apos;option. Source :{' '}
            <a href="https://www.justice.gouv.fr/sites/default/files/2025-03/TI_penal_sdo_22092023.pdf" className="link-internal" target="_blank" rel="noopener">
              barème des interprètes-traducteurs en matière pénale
            </a>
            .
          </p>
          <p>
            Ces tarifs ne suffisent pas à en vivre pour la plupart des interprètes, d&apos;autant que les délais de paiement de l&apos;État sont longs. L&apos;interprétariat judiciaire se combine en général avec une activité de traduction ou d&apos;interprétariat libérale.
          </p>

          <h2>Les qualités qu&apos;on attend vraiment</h2>
          <ul>
            <li><strong>La disponibilité</strong> : gardes à vue la nuit, le week-end, avec des délais de quelques heures. C&apos;est le premier critère de rappel.</li>
            <li><strong>La neutralité</strong> : vous traduisez tout, fidèlement, sans conseiller, résumer ni prendre parti.</li>
            <li><strong>La solidité</strong> : violences, détresse, mineurs — les contextes sont parfois très durs.</li>
            <li><strong>La terminologie</strong> : vocabulaire pénal et procédural dans les deux langues (droits notifiés, qualification des faits, mesures).</li>
            <li><strong>La confidentialité</strong>, absolue.</li>
          </ul>
          <p>
            Côté statut, sans droit d&apos;option, vos cotisations sont prélevées directement par l&apos;État sur la rémunération des missions. Avec le droit d&apos;option, ou dès que vous exercez aussi en libéral, il vous faut un statut d&apos;indépendant — la micro-entreprise suffit pour commencer. Nos guides sur{' '}
            <Link href="/devenir-traducteur-sans-diplome" className="link-internal">l&apos;exercice sans diplôme</Link>{' '}
            et sur{' '}
            <Link href="/cfe-traducteur-freelance" className="link-internal">la CFE</Link>{' '}
            couvrent les aspects administratifs.
          </p>

          <h2>Par où commencer</h2>
          <ol>
            <li>Évaluez votre <strong>langue</strong> : les langues rares ou peu couvertes (selon les ressorts) sont les plus demandées.</li>
            <li>Contactez le <strong>parquet de votre tribunal judiciaire</strong> pour la liste des interprètes, et demandez le calendrier.</li>
            <li>Constituez une <strong>expérience documentée</strong> : missions, attestations, interprétariat associatif ou médical.</li>
            <li>Quand cette expérience est solide, visez la <strong>liste de la cour d&apos;appel</strong>, après une formation à l&apos;expertise.</li>
          </ol>

          <FormationSFT id="eti" />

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
                <a href="https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000045584827" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Article D594-16 du Code de procédure pénale
                </a>{' '}
                — choix de l&apos;interprète (Légifrance)
              </li>
              <li>
                <a href="https://www.legifrance.gouv.fr/codes/section_lc/LEGITEXT000006070158/LEGISCTA000042799896/" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Articles R141-1 et suivants du CESEDA
                </a>{' '}
                — liste des interprètes traducteurs du procureur (Légifrance)
              </li>
              <li>
                <a href="https://www.justice.gouv.fr/sites/default/files/2025-03/TI_penal_sdo_22092023.pdf" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Barème des interprètes-traducteurs en matière pénale
                </a>{' '}
                — ministère de la Justice
              </li>
              <li>
                <a href="https://www.sft.fr/nos-metiers/fiches/assermentation-traduction-interpretation/designe/ceseda" className="link-internal" target="_blank" rel="noopener noreferrer">
                  SFT — Interprètes désignés au titre du CESEDA
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-stone-500">
              Vérifié le 4 décembre 2026. Les pratiques varient d&apos;un tribunal à l&apos;autre : confirmez auprès du parquet ou de la cour d&apos;appel de votre ressort.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
