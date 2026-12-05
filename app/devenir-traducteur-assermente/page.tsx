import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import AuthorBox from '@/components/AuthorBox'
import FormationSFT from '@/components/FormationSFT'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/devenir-traducteur-assermente')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/devenir-traducteur-assermente'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Quand déposer son dossier pour devenir traducteur assermenté en 2027 ?',
    answer: 'Le dossier doit être déposé avant le 1er mars 2027, soit au plus tard le 28 février 2027 à 23 h 59, pour une inscription sur la liste qui prendra effet en 2028. En 2026, la démarche en ligne a ouvert le 1er janvier ; la campagne 2027 devrait suivre le même calendrier. Le dépôt se fait uniquement sur demarche.numerique.gouv.fr : le papier n\'est plus accepté depuis le 1er janvier 2026.',
  },
  {
    question: 'Faut-il un diplôme pour devenir traducteur assermenté ?',
    answer: 'Non. Le décret n° 2004-1463 du 23 décembre 2004 n\'impose aucun diplôme de traduction. Son article 2 exige une activité exercée pendant un temps suffisant et dans des conditions conférant une qualification suffisante, des garanties d\'honorabilité et d\'indépendance, un âge inférieur à 72 ans et une formation à l\'expertise. Un candidat sans diplôme mais avec une activité de traduction établie et documentée est recevable.',
  },
  {
    question: 'À quel tribunal envoyer son dossier de traducteur assermenté ?',
    answer: 'Pour la rubrique traduction, l\'article 6 du décret n° 2004-1463 prévoit que la demande est adressée au procureur de la République près le tribunal judiciaire du siège de la cour d\'appel choisie (par exemple, le tribunal judiciaire de Chambéry pour la cour d\'appel de Chambéry, même si vous habitez Annecy). Pour les autres spécialités d\'expertise, c\'est le tribunal du lieu d\'activité ou de résidence. Dans le formulaire en ligne, c\'est vous qui désignez ce tribunal.',
  },
  {
    question: 'Peut-on choisir n\'importe quelle cour d\'appel ?',
    answer: 'Oui pour la traduction : la condition d\'exercer son activité dans le ressort de la cour ne s\'applique pas à cette rubrique (article 2, 8° du décret). Mais vous ne pouvez candidater qu\'auprès d\'une seule cour d\'appel par an, et n\'être inscrit que sur une seule liste (article 5).',
  },
  {
    question: 'Quels documents faut-il fournir ?',
    answer: 'Le formulaire national demande notamment : photo d\'identité, CV, lettre de motivation signée, pièce d\'identité, copies des diplômes (traduits par un expert s\'ils sont étrangers), justificatifs d\'activité (attestation URSSAF, SIRET ou statut), liste des expertises déjà réalisées le cas échéant, attestation de formation à l\'expertise et déclaration sur l\'honneur. Certaines cours demandent des pièces en plus, comme des exemples de traductions.',
  },
  {
    question: 'Combien de temps dure l\'inscription sur la liste ?',
    answer: 'La première inscription vaut trois ans : c\'est une période probatoire. À son terme, une demande de réinscription permet d\'obtenir une inscription de cinq ans, renouvelable (article 10 du décret). La réinscription n\'est pas automatique : il faut justifier de son activité d\'expert et des formations suivies, déclarées chaque année avant le 1er mars (article 23).',
  },
  {
    question: 'Comment se passe la prestation de serment ?',
    answer: 'Après l\'inscription, l\'expert prête serment devant la cour d\'appel de son domicile, en général en décembre ou en début d\'année : il jure d\'apporter son concours à la justice, d\'accomplir sa mission, de faire son rapport et de donner son avis en son honneur et en sa conscience. En cas d\'empêchement, le premier président peut l\'autoriser à prêter serment par écrit. Le serment n\'est pas renouvelé lors des réinscriptions.',
  },
  {
    question: 'Combien est payée une traduction pour la justice ?',
    answer: 'En matière pénale, les tarifs sont fixés par arrêté. Selon le barème publié par le ministère de la Justice pour les missions réalisées depuis le 22 septembre 2023, une page de 250 mots est payée 25 €, ou 38,50 € pour un traducteur qui a exercé son droit d\'option (rattachement au régime des indépendants). Les traductions certifiées pour les particuliers et les entreprises, elles, sont à prix libre.',
  },
]

// Cours d'appel (liste de cours-appel.justice.fr). Pour la rubrique traduction,
// le dossier va au procureur près le tribunal du siège de la cour.
const coursMetropole = [
  'Agen', 'Aix-en-Provence', 'Amiens', 'Angers', 'Bastia', 'Besançon', 'Bordeaux', 'Bourges',
  'Caen', 'Chambéry', 'Colmar', 'Dijon', 'Douai', 'Grenoble', 'Limoges', 'Lyon', 'Metz',
  'Montpellier', 'Nancy', 'Nîmes', 'Orléans', 'Paris', 'Pau', 'Poitiers', 'Reims', 'Rennes',
  'Riom', 'Rouen', 'Toulouse', 'Versailles',
]
const coursOutreMer = [
  'Basse-Terre', 'Cayenne', 'Fort-de-France', 'Nouméa', 'Papeete', 'Saint-Denis (La Réunion)',
]

const tarifsPenal = [
  { mission: 'Traduction écrite, par page de 250 mots', sans: '25 €', avec: '38,50 €' },
  { mission: 'Interprétariat, semaine 7 h – 22 h (1re heure / heure suivante)', sans: '42 € / 30 €', avec: '65 € / 46,50 €' },
  { mission: 'Interprétariat, semaine 22 h – 7 h', sans: '49,50 € / 37,50 €', avec: '76,80 € / 58 €' },
  { mission: 'Interprétariat, week-end et jours fériés 7 h – 22 h', sans: '49,50 € / 37,50 €', avec: '76,80 € / 58 €' },
  { mission: 'Interprétariat, week-end et jours fériés 22 h – 7 h', sans: '57 € / 45 €', avec: '88,50 € / 69,80 €' },
]

export default function DevenirTraducteurAssermente() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Se former', href: '/se-former' },
            { label: 'Devenir traducteur assermenté' },
          ]} />

          <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
            Devenir traducteur assermenté : la procédure complète
          </h1>

          <p className="text-xl text-stone-700 mb-6 leading-relaxed">
            Devenir traducteur assermenté ne dépend ni d&apos;un diplôme ni d&apos;un examen : c&apos;est une candidature déposée une fois par an, en ligne, auprès d&apos;une cour d&apos;appel. La prochaine date limite est le <strong>28 février 2027 à minuit</strong>. Ce guide détaille chaque étape, avec les textes applicables : à quel tribunal s&apos;adresser, quelles pièces fournir, la formation obligatoire, le serment et ce que rapportent les missions.
          </p>
          <AuthorBox updated="2026-12-04" />
        </div>

        <div className="prose max-w-none">
          <div className="not-prose mb-10 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">L&apos;essentiel</p>
            <ul className="space-y-1.5 text-stone-700 text-sm">
              <li>Le terme officiel est <strong>expert traducteur-interprète</strong> (ETI), inscrit sur la liste d&apos;une cour d&apos;appel.</li>
              <li><strong>Aucun diplôme n&apos;est exigé</strong> — c&apos;est l&apos;expérience réelle qui est examinée.</li>
              <li>Campagne 2027 : dossier <strong>en ligne uniquement</strong>, à déposer <strong>avant le 1er mars 2027</strong>.</li>
              <li>Pour la traduction, le dossier va au <strong>tribunal judiciaire du siège de la cour d&apos;appel</strong> — pas forcément le vôtre.</li>
              <li>Une <strong>formation à l&apos;expertise</strong> est obligatoire depuis 2024.</li>
              <li>Première inscription : <strong>3 ans probatoires</strong>, puis réinscription pour 5 ans.</li>
            </ul>
          </div>

          <h2>« Traducteur assermenté » : un abus de langage</h2>
          <p>
            L&apos;expression n&apos;existe pas dans les textes. Le titre officiel est <strong>expert traducteur-interprète</strong> (ETI), c&apos;est-à-dire un expert judiciaire inscrit dans la rubrique traduction ou interprétariat sur la liste dressée par une cour d&apos;appel. On parle aussi d&apos;expert près la cour d&apos;appel de X.
          </p>
          <p>
            Ce n&apos;est pas qu&apos;une question de vocabulaire : cela détermine le texte qui s&apos;applique. Vous ne relevez pas d&apos;un statut de traducteur, mais du régime des <strong>experts judiciaires</strong>, fixé par la loi n° 71-498 du 29 juin 1971 et le décret n° 2004-1463 du 23 décembre 2004. Tout le reste en découle — les conditions, le tribunal destinataire, les délais.
          </p>
          <p>
            L&apos;assermentation n&apos;est pas non plus une qualification que l&apos;on « passe ». C&apos;est une <strong>nomination</strong> : la cour d&apos;appel vous inscrit, ou non, sur sa liste. Il n&apos;y a ni examen, ni concours, ni note.
          </p>

          <h2>Faut-il un diplôme ?</h2>
          <p>
            Non. C&apos;est la question la plus posée, et la réponse est franche : <strong>aucun diplôme de traduction n&apos;est requis</strong>. Le décret n&apos;en mentionne aucun, et la profession de traducteur n&apos;est pas réglementée à l&apos;entrée.
          </p>
          <p>
            Ce que l&apos;article 2 du décret exige, en revanche :
          </p>
          <ul>
            <li>ne pas avoir commis de faits contraires à l&apos;honneur, à la probité ou aux bonnes mœurs ;</li>
            <li>ne pas avoir fait l&apos;objet d&apos;une sanction disciplinaire ou administrative de destitution, radiation, révocation ou retrait d&apos;agrément ;</li>
            <li>ne pas être en état de faillite personnelle ;</li>
            <li>exercer ou avoir exercé <strong>pendant un temps suffisant</strong> une activité en rapport avec la spécialité, dans des conditions conférant une <strong>qualification suffisante</strong> ;</li>
            <li>n&apos;exercer aucune activité incompatible avec l&apos;<strong>indépendance</strong> nécessaire aux missions judiciaires ;</li>
            <li>être <strong>âgé de moins de 72 ans</strong> ;</li>
            <li>justifier d&apos;une <strong>formation à l&apos;expertise</strong>.</li>
          </ul>
          <p>
            Autrement dit, le dossier est jugé sur la <strong>réalité de votre pratique</strong>, pas sur vos titres. Un traducteur sans diplôme mais avec une activité établie, documentée, avec des clients et un volume réel, est recevable. Un titulaire de master sans aucune pratique professionnelle ne l&apos;est pas.
          </p>
          <p>
            Cette logique n&apos;est pas propre à l&apos;expertise judiciaire : c&apos;est celle de tout le secteur. Notre guide{' '}
            <Link href="/devenir-traducteur-sans-diplome" className="link-internal">devenir traducteur sans diplôme</Link>{' '}
            détaille les deux voies reconnues par la norme ISO 17100, que les agences appliquent.
          </p>

          <h2>Quelle cour d&apos;appel choisir, et à quel tribunal envoyer le dossier</h2>
          <p>
            C&apos;est le point que la plupart des guides ratent, et il est double.
          </p>
          <p>
            <strong>Premièrement, vous choisissez votre cour d&apos;appel.</strong> La condition d&apos;exercer son activité dans le ressort de la cour, imposée aux autres experts, <strong>ne s&apos;applique pas à la traduction</strong> (article 2, 8°). Vous pouvez donc candidater auprès de n&apos;importe quelle cour — mais d&apos;une seule par an, et vous ne pouvez être inscrit que sur une seule liste (article 5). En pratique, la cour proche de chez vous reste souvent le bon choix : c&apos;est là que vous prêterez serment, et ce sont les juridictions et services d&apos;enquête de ce ressort qui vous solliciteront.
          </p>
          <p>
            <strong>Deuxièmement, le dossier va au tribunal du siège de cette cour.</strong> L&apos;article 6 du décret n° 2004-1463 est explicite :
          </p>
          <blockquote>
            « Les demandes d&apos;inscription initiale sur une liste dressée par une cour d&apos;appel pour une durée de trois ans sont envoyées avant le 1er mars de chaque année au procureur de la République près le tribunal judiciaire dans le ressort duquel le candidat exerce son activité professionnelle ou possède sa résidence ou, <strong>pour les demandes d&apos;inscription dans la rubrique traduction, au procureur de la République près le tribunal judiciaire du siège de la cour d&apos;appel</strong>. »
          </blockquote>
          <p>
            Si vous traduisez à Annecy et visez la cour d&apos;appel de Chambéry, votre dossier n&apos;est pas adressé au tribunal judiciaire d&apos;Annecy mais à celui de <strong>Chambéry</strong>. Dans le formulaire en ligne, c&apos;est vous qui désignez ce tribunal : une erreur à cette étape, et le dossier part au mauvais parquet.
          </p>

          <h3>Les 36 cours d&apos;appel et leur siège</h3>
          <p>
            Dans presque tous les cas, le tribunal à viser porte le nom de la ville siège de la cour :
          </p>
          <div className="not-prose my-6 rounded-2xl border border-stone-200 bg-white p-6">
            <p className="text-sm font-semibold text-stone-900 mb-3">Métropole (30)</p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1 text-sm text-stone-700 mb-6">
              {coursMetropole.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="text-sm font-semibold text-stone-900 mb-3">Outre-mer (6)</p>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-1 text-sm text-stone-700">
              {coursOutreMer.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>
          <p>Les cas particuliers à connaître :</p>
          <ul>
            <li><strong>Riom</strong> : il n&apos;y a pas de tribunal judiciaire à Riom. Demandez à la cour quel parquet désigner avant de déposer.</li>
            <li><strong>Nouméa et Papeete</strong> : ce sont des <strong>tribunaux de première instance</strong>, pas des tribunaux judiciaires.</li>
            <li><strong>Mayotte</strong> dépend de la cour d&apos;appel de Saint-Denis, avec une chambre d&apos;appel détachée à Mamoudzou ; <strong>Saint-Pierre-et-Miquelon</strong> a un tribunal supérieur d&apos;appel.</li>
            <li><strong>Bastia</strong> : la cour accepte que les candidats domiciliés en Corse choisissent le tribunal d&apos;Ajaccio ou de Bastia.</li>
            <li><strong>Versailles et Grenoble</strong> présentent dans leurs dossiers un choix entre le tribunal du lieu d&apos;activité et celui du siège. En cas de doute, le tribunal du siège est celui que vise le texte.</li>
          </ul>

          <h2>La campagne 2027 : en ligne, avant le 1er mars</h2>
          <p>
            <strong>Depuis le 1er janvier 2026, la candidature est entièrement dématérialisée</strong> pour toutes les cours d&apos;appel. Les dossiers papier ne sont plus pris en compte. Le dépôt se fait sur demarche.numerique.gouv.fr, dans la démarche « Experts judiciaires — Inscription initiale » du service des expertises du ministère de la Justice. Un seul formulaire, valable pour toutes les cours et toutes les spécialités.
          </p>
          <p>
            <strong>Où en est-on ?</strong> La campagne 2026 (inscription sur les listes de 2027) est close depuis le 1er mars 2026. La campagne suivante, pour les listes qui prendront effet en 2028, a une date limite fixée par le texte : <strong>avant le 1er mars 2027, soit le 28 février 2027 à 23 h 59</strong>. En 2026, la démarche avait ouvert le 1er janvier ; au moment où ces lignes sont mises à jour, le formulaire de la campagne 2027 n&apos;est pas encore publié. Le lien est relayé dès son ouverture sur la page « Experts » du site de chaque cour d&apos;appel (rubrique{' '}
            <a href="https://www.cours-appel.justice.fr/accueil/plan-site" className="link-internal" target="_blank" rel="noopener">
              cours-appel.justice.fr
            </a>
            ).
          </p>
          <p>
            Il n&apos;y a pas de session de rattrapage : un dossier hors délai est écarté sans examen. Visez la mi-février, pas le dernier soir. En cas de difficulté technique, le ministère indique un support au 0 805 81 55 55.
          </p>

          <h2>Les pièces du dossier</h2>
          <p>
            Le formulaire national de 2026 demandait les pièces suivantes ; attendez-vous aux mêmes en 2027 :
          </p>
          <ul>
            <li>photo d&apos;identité, <strong>CV</strong> et <strong>lettre de motivation</strong> signée ;</li>
            <li>copie de la carte d&apos;identité ou du passeport (et du titre de séjour le cas échéant) ;</li>
            <li><strong>copies des diplômes</strong> — un diplôme étranger doit être traduit par un expert inscrit et accompagné de son équivalence ;</li>
            <li><strong>justificatifs d&apos;activité</strong> : attestation URSSAF, SIRET, justificatif de votre statut ; pour un salarié ou un agent public, autorisation de l&apos;employeur ;</li>
            <li>justificatifs de publications ou de travaux ;</li>
            <li>liste des expertises déjà réalisées pour une juridiction, s&apos;il y en a ;</li>
            <li>copie de la dernière décision de rejet, si ce n&apos;est pas votre première candidature ;</li>
            <li><strong>attestation de formation à l&apos;expertise</strong> ;</li>
            <li>déclaration sur l&apos;honneur.</li>
          </ul>
          <p>
            Des pièces libres peuvent s&apos;ajouter : attestations de clients ou de confrères, inscription sur la liste des interprètes du parquet. Certaines cours demandent davantage : Grenoble conseille de joindre des exemples de traductions, Versailles exige une attestation URSSAF et un Kbis de moins de trois mois. Lisez la page de votre cour avant de déposer.
          </p>
          <p>
            Le casier judiciaire n&apos;est pas à fournir : c&apos;est le parquet qui vérifie votre honorabilité, notamment par l&apos;enquête de moralité.
          </p>

          <h2>La formation à l&apos;expertise, obligatoire depuis 2024</h2>
          <p>
            Depuis le 1er janvier 2024 (décret n° 2023-468 du 16 juin 2023), l&apos;article 2 impose aux candidats de <strong>justifier d&apos;une formation à l&apos;expertise</strong>. Aucune exception n&apos;est prévue pour la traduction. Beaucoup de candidats l&apos;ignorent et déposent un dossier centré sur leurs compétences de traducteur — qui n&apos;est pas ce que l&apos;on vous demande de prouver ici.
          </p>
          <p>
            Le texte ne fixe ni durée, ni contenu, ni organisme agréé. Les cours attendent en pratique une formation sur les principes directeurs du procès, les règles de procédure applicables aux missions d&apos;expertise et la déontologie de l&apos;expert ; certaines déclarent le dossier irrecevable sans elle. Sur le calendrier, les consignes divergent : le formulaire national 2026 acceptait une attestation transmise jusqu&apos;au 31 octobre, d&apos;autres cours la veulent au dépôt. Le plus sûr est de l&apos;avoir <strong>avant de déposer</strong> — donc de vous former dès maintenant pour la campagne de février 2027.
          </p>
          <p>
            Les compagnies d&apos;experts de chaque ressort organisent ce type de formation. Côté traducteurs, la{' '}
            <a href="https://www.sft.fr/faq/inscription-cour-appel" className="link-internal" target="_blank" rel="noopener noreferrer">
              SFT (Société française des traducteurs)
            </a>{' '}
            documente la procédure, et son organisme de formation SFT Services programme des sessions pour les candidats à l&apos;inscription.
          </p>

          <FormationSFT id="eti" />

          <h2>Le calendrier réel, du dépôt au serment</h2>
          <p>
            Comptez environ <strong>dix mois</strong> entre votre candidature et la réponse. Le déroulé d&apos;une campagne :
          </p>
          <ol>
            <li><strong>Janvier</strong> — ouverture de la démarche en ligne ; création du dossier en désignant le tribunal compétent.</li>
            <li><strong>Février, avant le 1er mars</strong> — dépôt du dossier complet. Date de rigueur.</li>
            <li><strong>Mars à octobre</strong> — instruction par le parquet et <strong>enquête de moralité</strong> : vous pouvez être convoqué au commissariat, à la gendarmerie ou au tribunal. C&apos;est une étape normale, pas un mauvais signe. Ne pas y répondre est en revanche un motif de rejet.</li>
            <li><strong>Première quinzaine de novembre</strong> — l&apos;assemblée générale de la cour d&apos;appel dresse la liste (article 8), puis vous recevez une réponse individuelle.</li>
            <li><strong>Décembre ou début d&apos;année suivante</strong> — prestation de serment ; l&apos;inscription prend effet au 1er janvier.</li>
          </ol>
          <p>
            Ce calendrier explique pourquoi on ne « devient pas » traducteur assermenté dans l&apos;année : entre la préparation du dossier, la formation et le serment, il s&apos;écoule facilement dix-huit mois.
          </p>

          <h2>La prestation de serment</h2>
          <p>
            Une fois inscrit, l&apos;expert prête serment devant la <strong>cour d&apos;appel de son domicile</strong> (article 22 du décret). Le serment consiste à jurer d&apos;apporter son concours à la justice, d&apos;accomplir sa mission, de faire son rapport et de donner son avis en son honneur et en sa conscience.
          </p>
          <p>
            Il a lieu en audience, le plus souvent en décembre. En cas d&apos;empêchement, le premier président de la cour peut autoriser l&apos;expert à prêter serment <strong>par écrit</strong>. Le serment n&apos;est pas renouvelé à chaque réinscription, seulement en cas de nouvelle inscription après une radiation.
          </p>

          <h2>Trois ans probatoires, puis cinq ans</h2>
          <p>
            La première inscription est accordée <strong>pour une durée de trois ans</strong>. C&apos;est une période probatoire : vous êtes expert, avec toutes les prérogatives, mais votre maintien sur la liste n&apos;est pas acquis.
          </p>
          <p>
            À l&apos;issue de ces trois ans, une demande de <strong>réinscription pour cinq ans</strong> est examinée (article 10), renouvelable ensuite. Elle n&apos;a rien d&apos;automatique : la cour vérifie que vous avez effectivement accepté des missions et que vous vous êtes formé. Chaque année, avant le 1er mars, l&apos;expert déclare d&apos;ailleurs le nombre de rapports déposés et les formations suivies (article 23).
          </p>

          <h2>Combien gagne un traducteur assermenté ?</h2>
          <p>
            Il faut distinguer deux sources de revenus, et c&apos;est là que beaucoup se trompent.
          </p>
          <p>
            Les <strong>missions judiciaires</strong> (réquisitions des tribunaux, de la police, des douanes) sont rémunérées selon un barème fixé par arrêté, que vous ne négociez pas. En matière pénale, la traduction écrite est payée à la page de 250 mots, l&apos;interprétariat à l&apos;heure de présence (toute heure commencée est due). Barème publié par le ministère de la Justice pour les missions réalisées depuis le 22 septembre 2023 :
          </p>
          <div className="overflow-x-auto my-6">
            <table className="min-w-full border border-stone-300 text-sm">
              <thead className="bg-stone-100">
                <tr>
                  <th className="border border-stone-300 px-3 py-2 text-left">Mission pénale</th>
                  <th className="border border-stone-300 px-3 py-2 text-left">Tarif de base</th>
                  <th className="border border-stone-300 px-3 py-2 text-left">Avec droit d&apos;option</th>
                </tr>
              </thead>
              <tbody>
                {tarifsPenal.map((t) => (
                  <tr key={t.mission}>
                    <td className="border border-stone-300 px-3 py-2">{t.mission}</td>
                    <td className="border border-stone-300 px-3 py-2">{t.sans}</td>
                    <td className="border border-stone-300 px-3 py-2">{t.avec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Le « droit d&apos;option » permet à l&apos;expert de se rattacher au régime des travailleurs indépendants plutôt qu&apos;aux cotisations prélevées par l&apos;État : il touche alors le tarif majoré, mais paie lui-même ses cotisations. Le barème est vérifiable sur le site du{' '}
            <a href="https://www.justice.gouv.fr/sites/default/files/2025-03/TI_penal_sdo_22092023.pdf" className="link-internal" target="_blank" rel="noopener">
              ministère de la Justice
            </a>
            . Les délais de paiement de l&apos;État sont longs : personne ne vit confortablement de ces seules missions.
          </p>
          <p>
            Les <strong>traductions certifiées pour des particuliers et des entreprises</strong> — actes d&apos;état civil, diplômes, permis de conduire, statuts de société — relèvent en revanche de votre activité libérale : vous fixez librement vos prix. C&apos;est là que se trouve l&apos;essentiel du revenu d&apos;un expert traducteur, et c&apos;est ce que l&apos;assermentation vous ouvre réellement : un marché où vous êtes l&apos;un des rares habilités.
          </p>
          <p>
            Pour construire vos tarifs sur cette part libérale, notre guide sur{' '}
            <Link href="/tarif-traducteur" className="link-internal">le tarif du traducteur</Link>{' '}
            détaille la méthode, et le{' '}
            <a href="https://www.outils-traduction.fr/calculateur-tarif-traduction/" className="link-internal" target="_blank" rel="noopener noreferrer">
              calculateur de tarif de traduction
            </a>{' '}
            permet de partir de votre objectif de revenu plutôt que du prix du marché.
          </p>

          <h2>Traducteur ou interprète assermenté ?</h2>
          <p>
            Les deux relèvent de la même liste et de la même procédure, dans deux spécialités distinctes de la nomenclature (traduction écrite, interprétariat oral) :
          </p>
          <ul>
            <li>l&apos;<strong>expert traducteur</strong> traduit des documents écrits et les certifie conformes ;</li>
            <li>l&apos;<strong>expert interprète</strong> intervient à l&apos;oral, en garde à vue, à l&apos;audience, lors d&apos;auditions.</li>
          </ul>
          <p>
            On peut être inscrit dans l&apos;une, l&apos;autre, ou les deux. L&apos;interprétariat judiciaire suppose une disponibilité forte, y compris la nuit et le week-end, et une résistance à des contextes difficiles. Beaucoup de candidats demandent les deux par réflexe, sans avoir mesuré ce qu&apos;implique la seconde. Et il existe d&apos;autres voies pour interpréter pour la police sans être expert : notre guide{' '}
            <Link href="/devenir-interprete-judiciaire" className="link-internal">devenir interprète judiciaire</Link>{' '}
            les détaille.
          </p>

          <h2>Les erreurs qui font recaler un dossier</h2>
          <ul>
            <li><strong>Le mauvais parquet</strong> — désigner le tribunal de son domicile au lieu de celui du siège de la cour d&apos;appel. Une année perdue.</li>
            <li><strong>Le hors délai</strong> — un dossier déposé le 1er mars n&apos;est pas traité. Visez la mi-février.</li>
            <li><strong>Pas de formation à l&apos;expertise</strong> — obligatoire depuis 2024, et certaines cours déclarent le dossier irrecevable sans attestation.</li>
            <li><strong>Un dossier de traducteur, pas d&apos;expert</strong> — vous devez démontrer une expérience professionnelle vérifiable, pas seulement un bon niveau de langue.</li>
            <li><strong>L&apos;expérience non documentée</strong> — « je traduis depuis dix ans » ne vaut rien sans volumes, clients, factures, références.</li>
            <li><strong>Une langue hors nomenclature</strong> — la spécialité demandée doit figurer dans la nomenclature des experts.</li>
            <li><strong>Deux candidatures la même année</strong> — une seule cour d&apos;appel par campagne.</li>
            <li><strong>Abandonner après un refus</strong> — les refus sont motivés, et un recours est possible devant la Cour de cassation dans le mois. Lisez la motivation, corrigez, représentez-vous l&apos;année suivante.</li>
          </ul>

          <h2>Par où commencer concrètement</h2>
          <ol>
            <li><strong>Décembre</strong> : choisissez votre cour d&apos;appel et repérez le tribunal de son siège.</li>
            <li>Vérifiez que votre <strong>langue figure dans la nomenclature</strong> de la spécialité traduction.</li>
            <li>Suivez une <strong>formation à l&apos;expertise</strong> et conservez l&apos;attestation.</li>
            <li>Constituez votre <strong>preuve d&apos;expérience</strong> : volumes traduits, types de documents, clients, factures, durée d&apos;activité.</li>
            <li><strong>Janvier</strong> : dès l&apos;ouverture de la démarche en ligne, créez votre dossier et téléversez les pièces.</li>
            <li><strong>Mi-février 2027</strong> : déposez. Date limite : le 28 février à 23 h 59.</li>
            <li>Restez joignable de mars à octobre pour l&apos;enquête de moralité.</li>
          </ol>
          <p>
            Si vous démarrez tout juste en traduction, l&apos;assermentation n&apos;est pas votre prochaine étape : c&apos;est l&apos;expérience professionnelle qui conditionne le dossier. Construisez d&apos;abord une activité réelle — nos guides sur{' '}
            <Link href="/se-former/formations-possibles" className="link-internal">les formations possibles</Link>{' '}
            et{' '}
            <Link href="/developper-son-activite/trouver-clients" className="link-internal">la recherche de clients</Link>{' '}
            sont le bon point de départ. Côté équipement, les{' '}
            <a href="https://www.outils-traduction.fr/outils-tao/" className="link-internal" target="_blank" rel="noopener noreferrer">
              outils de TAO
            </a>{' '}
            et un{' '}
            <a href="https://www.outils-traduction.fr/outils-organisation-seo/lsp-expert/" className="link-internal" target="_blank" rel="noopener noreferrer">
              outil de gestion et de facturation
            </a>{' '}
            vous serviront autant pour vos missions expertales que pour votre activité libérale.
          </p>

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
                <a href="https://www.legifrance.gouv.fr/loda/id/LEGITEXT000005983254" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Décret n° 2004-1463 du 23 décembre 2004 relatif aux experts judiciaires
                </a>{' '}
                — articles 2, 5, 6, 8, 10, 22 et 23 (Légifrance)
              </li>
              <li>
                <a href="https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000874942" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Loi n° 71-498 du 29 juin 1971 relative aux experts judiciaires
                </a>{' '}
                (Légifrance)
              </li>
              <li>
                <a href="https://www.cours-appel.justice.fr/accueil/plan-site" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Sites des cours d&apos;appel
                </a>{' '}
                — pages « Experts » de chaque cour
              </li>
              <li>
                <a href="https://www.justice.gouv.fr/sites/default/files/2025-03/TI_penal_sdo_22092023.pdf" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Barème des interprètes-traducteurs en matière pénale
                </a>{' '}
                — ministère de la Justice, missions depuis le 22 septembre 2023
              </li>
              <li>
                <a href="https://www.sft.fr/faq/inscription-cour-appel" className="link-internal" target="_blank" rel="noopener noreferrer">
                  SFT — Qui peut s&apos;inscrire sur une liste d&apos;experts traducteurs et/ou interprètes près une cour d&apos;appel ?
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-stone-500">
              Procédure vérifiée le 4 décembre 2026. Les modalités évoluant chaque année, confirmez toujours les informations auprès de votre cour d&apos;appel avant de déposer votre dossier.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
