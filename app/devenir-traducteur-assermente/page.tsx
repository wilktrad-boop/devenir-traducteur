import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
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
    question: 'Comment puis-je candidater pour devenir traducteur assermenté ?',
    answer: 'Depuis janvier 2026, la candidature est entièrement dématérialisée : elle se dépose en ligne sur demarche.numerique.gouv.fr, sur la démarche « Experts judiciaires - Inscription initiale » gérée par le service des expertises du ministère de la Justice. Le dossier papier n\'est en principe plus accepté. Le dossier doit être envoyé avant le 1er mars de chaque année. Attention : pour la rubrique traduction, la demande est adressée au procureur de la République près le tribunal judiciaire du siège de la cour d\'appel, et non à celui de votre tribunal judiciaire local.',
  },
  {
    question: 'Faut-il un diplôme pour devenir traducteur assermenté ?',
    answer: 'Non. Le décret n° 2004-1463 du 23 décembre 2004 n\'impose aucun diplôme de traduction pour figurer sur une liste d\'experts. Son article 2 exige en revanche une expérience professionnelle suffisante dans la spécialité, des garanties d\'honorabilité et d\'indépendance, et un âge inférieur à 72 ans. Dans les faits, le dossier est examiné sur la réalité de votre pratique : un candidat sans diplôme mais avec une activité de traduction établie et documentée est recevable, alors qu\'un diplômé sans expérience réelle ne l\'est pas.',
  },
  {
    question: 'À quel tribunal envoyer son dossier de traducteur assermenté ?',
    answer: 'C\'est le piège le plus fréquent. L\'article 6 du décret n° 2004-1463 prévoit une règle particulière pour la traduction : la demande est adressée au procureur de la République près le tribunal judiciaire du siège de la cour d\'appel. Pour les autres spécialités d\'expertise, le dossier va au tribunal judiciaire du ressort où le candidat exerce ou réside. Beaucoup de pages en ligne indiquent la règle générale sans mentionner l\'exception applicable aux traducteurs.',
  },
  {
    question: 'Combien de temps dure la procédure ?',
    answer: 'Environ dix mois entre le dépôt et la réponse. Le dossier se prépare en janvier et s\'envoie avant le 1er mars. Une enquête de moralité peut intervenir entre mars et octobre, avec une éventuelle convocation au commissariat ou au tribunal judiciaire. La cour d\'appel répond individuellement en novembre-décembre, puis publie la nouvelle liste. La prestation de serment a lieu en décembre ou en début d\'année suivante.',
  },
  {
    question: 'Combien de temps dure l\'inscription sur la liste ?',
    answer: 'La première inscription est accordée pour une durée de trois ans (article 6 du décret n° 2004-1463). Il s\'agit d\'une période probatoire. À son terme, une demande de réinscription permet d\'obtenir une inscription pour cinq ans, renouvelable (article 10). La réinscription n\'est pas automatique : elle suppose de justifier de son activité expertale et de sa formation sur la période écoulée.',
  },
  {
    question: 'Peut-on être inscrit sur plusieurs listes de cours d\'appel ?',
    answer: 'Non. Vous ne pouvez être inscrit que sur une seule liste de cour d\'appel à la fois. Une candidature refusée peut en revanche être représentée l\'année suivante. Depuis l\'arrêt Peñarroja de la Cour de justice de l\'Union européenne, les décisions de refus doivent être motivées, ce qui vous permet de savoir ce qui a manqué à votre dossier et de le corriger.',
  },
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

          <h1 className="text-4xl font-bold font-display text-stone-900 mb-6">
            Devenir traducteur assermenté : la procédure complète
          </h1>

          <p className="text-xl text-stone-700 mb-8 leading-relaxed">
            Devenir traducteur assermenté ne dépend ni d&apos;un diplôme ni d&apos;un examen : c&apos;est une candidature administrative, déposée une fois par an, devant une cour d&apos;appel. La procédure est précise, entièrement dématérialisée depuis janvier 2026, et se joue sur une date limite unique — le 1er mars. Ce guide détaille chaque étape, avec les textes applicables.
          </p>
        </div>

        <div className="prose max-w-none">
          <div className="not-prose mb-10 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">L&apos;essentiel</p>
            <ul className="space-y-1.5 text-stone-700 text-sm">
              <li>Le terme officiel est <strong>expert traducteur-interprète</strong>, inscrit sur la liste d&apos;une cour d&apos;appel.</li>
              <li><strong>Aucun diplôme n&apos;est exigé</strong> — c&apos;est l&apos;expérience réelle qui est examinée.</li>
              <li>Dossier <strong>en ligne uniquement</strong> depuis janvier 2026 ; le papier n&apos;est plus accepté.</li>
              <li>Date limite : <strong>avant le 1er mars</strong>, chaque année, sans exception.</li>
              <li>Pour la traduction, le dossier va au <strong>tribunal judiciaire du siège de la cour d&apos;appel</strong> — pas au vôtre.</li>
              <li>Première inscription : <strong>3 ans probatoires</strong>, puis réinscription pour 5 ans.</li>
            </ul>
          </div>

          <h2>« Traducteur assermenté » : un abus de langage</h2>
          <p>
            L&apos;expression n&apos;existe pas dans les textes. Le titre officiel est <strong>expert traducteur-interprète</strong> (ETI), c&apos;est-à-dire un expert judiciaire inscrit dans la rubrique traduction sur la liste dressée par une cour d&apos;appel. On parle aussi d&apos;expert près la cour d&apos;appel de X.
          </p>
          <p>
            Ce n&apos;est pas qu&apos;une question de vocabulaire : cela détermine le texte qui s&apos;applique. Vous ne relevez pas d&apos;un statut de traducteur, mais du régime des <strong>experts judiciaires</strong>, fixé par le décret n° 2004-1463 du 23 décembre 2004. Tout le reste en découle — les conditions, le tribunal destinataire, les délais.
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
            <li>justifier d&apos;une <strong>qualification et d&apos;une expérience professionnelle suffisantes</strong> dans la spécialité demandée ;</li>
            <li>exercer son activité dans des conditions garantissant une <strong>indépendance</strong> suffisante pour des missions judiciaires ;</li>
            <li>être <strong>âgé de moins de 72 ans</strong> ;</li>
            <li>justifier d&apos;une <strong>formation à l&apos;expertise</strong>.</li>
          </ul>
          <p>
            Autrement dit, le dossier est jugé sur la <strong>réalité de votre pratique</strong>, pas sur vos titres. Un traducteur sans diplôme mais avec une activité établie, documentée, avec des clients et un volume réel, est recevable. Un titulaire de master sans aucune pratique professionnelle ne l&apos;est pas. C&apos;est exactement l&apos;inverse de ce que la plupart des candidats supposent.
          </p>
          <p>
            Cette logique n&apos;est pas propre à l&apos;expertise judiciaire : c&apos;est celle de tout le secteur. Notre guide{' '}
            <Link href="/devenir-traducteur-sans-diplome" className="link-internal">devenir traducteur sans diplôme</Link>{' '}
            détaille les deux voies reconnues par la norme ISO 17100, que les agences appliquent.
          </p>
          <p>
            Notez une exception qui vous concerne directement : la condition d&apos;exercer son activité principale dans le ressort de la cour d&apos;appel, applicable aux autres spécialités, <strong>ne s&apos;applique pas à la traduction</strong>. Vous pouvez donc candidater auprès d&apos;une cour d&apos;appel dans le ressort de laquelle vous n&apos;exercez pas.
          </p>

          <h2>Le point que presque toutes les pages ratent : à quel tribunal envoyer son dossier</h2>
          <p>
            C&apos;est l&apos;erreur la plus coûteuse, parce qu&apos;elle est invisible : un dossier envoyé au mauvais parquet est un an de perdu. Beaucoup de guides en ligne énoncent la règle générale des experts judiciaires sans mentionner l&apos;exception qui vise précisément les traducteurs.
          </p>
          <p>
            L&apos;article 6 du décret n° 2004-1463 est explicite :
          </p>
          <blockquote>
            « Les demandes d&apos;inscription initiale sur une liste dressée par une cour d&apos;appel pour une durée de trois ans sont envoyées avant le 1er mars de chaque année au procureur de la République près le tribunal judiciaire dans le ressort duquel le candidat exerce son activité professionnelle ou possède sa résidence ou, <strong>pour les demandes d&apos;inscription dans la rubrique traduction, au procureur de la République près le tribunal judiciaire du siège de la cour d&apos;appel</strong>. »
          </blockquote>
          <p>
            Retenez la distinction :
          </p>
          <ul>
            <li><strong>Rubrique traduction</strong> : procureur près le tribunal judiciaire <strong>du siège de la cour d&apos;appel</strong>.</li>
            <li><strong>Toutes les autres spécialités</strong> : procureur près le tribunal judiciaire du ressort où le candidat exerce ou réside.</li>
          </ul>
          <p>
            Si vous traduisez à Chambéry, votre dossier ne part pas au tribunal judiciaire de Chambéry mais à celui du siège de la cour d&apos;appel dont vous relevez. Vérifiez le siège de votre cour d&apos;appel avant toute chose.
          </p>

          <h2>Une procédure dématérialisée depuis janvier 2026</h2>
          <p>
            C&apos;est le changement récent le plus important, et beaucoup de contenus en ligne ne l&apos;ont pas intégré. <strong>Depuis janvier 2026, la procédure d&apos;inscription est entièrement dématérialisée pour l&apos;ensemble des cours d&apos;appel.</strong> Le dossier papier n&apos;est en principe plus accepté.
          </p>
          <p>
            Le dépôt se fait sur{' '}
            <a href="https://demarche.numerique.gouv.fr/commencer/experts-judiciaires-inscription-initiale-campagne-" className="link-internal" target="_blank" rel="noopener noreferrer">
              la démarche « Experts judiciaires — Inscription initiale »
            </a>{' '}
            sur demarche.numerique.gouv.fr, gérée par le service des expertises du ministère de la Justice. Le lien est également relayé sur la page « Partenaires de justice &gt; Experts » du site de chaque cour d&apos;appel. Le formulaire est unique et vaut pour toutes les cours d&apos;appel : c&apos;est vous qui désignez le tribunal judiciaire compétent.
          </p>
          <p>
            La plateforme permet de suivre l&apos;avancement du dossier et de recevoir les décisions. Si vous étiez inscrit dans une logique de dossier papier envoyé en recommandé, oubliez : ce n&apos;est plus la procédure.
          </p>

          <h2>La date limite : avant le 1er mars, et c&apos;est tout</h2>
          <p>
            L&apos;article 6 fixe une date limite unique : <strong>avant le 1er mars de chaque année</strong>. Il n&apos;y a pas de session de rattrapage. Un dossier hors délai n&apos;est pas traité — il est écarté, sans examen au fond.
          </p>
          <p>
            <strong>Où en est-on aujourd&apos;hui ?</strong> La campagne nationale 2026 est close depuis le 1er mars 2026. La prochaine fenêtre est donc le <strong>1er mars 2027</strong>. Concrètement, cela vous laisse le second semestre 2026 pour faire ce qui compte vraiment : constituer un dossier d&apos;expérience solide, suivre votre formation à l&apos;expertise, et rassembler vos justificatifs. Le dépôt lui-même ne prend que quelques heures ; c&apos;est sa préparation qui prend des mois.
          </p>

          <h2>Le calendrier réel, du dépôt au serment</h2>
          <p>
            Comptez environ <strong>dix mois</strong> entre votre candidature et la réponse. Le déroulé d&apos;une campagne :
          </p>
          <ol>
            <li><strong>Janvier</strong> — création du dossier en ligne, en désignant le tribunal judiciaire compétent.</li>
            <li><strong>Février, avant le 1er mars</strong> — envoi du dossier complet. Date de rigueur.</li>
            <li><strong>Mars à octobre</strong> — instruction et éventuelle <strong>enquête de moralité</strong> : vous pouvez être convoqué au commissariat, ou au tribunal judiciaire par un greffier ou un magistrat du parquet. C&apos;est une étape normale, pas un mauvais signe.</li>
            <li><strong>Novembre-décembre</strong> — réponse individuelle de la cour d&apos;appel, puis publication de la nouvelle liste des experts inscrits.</li>
            <li><strong>Décembre ou début d&apos;année suivante</strong> — prestation de serment, en audience solennelle ou par écrit selon les cours.</li>
          </ol>
          <p>
            Ce calendrier explique pourquoi on ne « devient pas » traducteur assermenté dans l&apos;année : entre la préparation du dossier et le serment, il s&apos;écoule facilement dix-huit mois.
          </p>

          <h2>Trois ans probatoires, puis cinq ans</h2>
          <p>
            La première inscription est accordée <strong>pour une durée de trois ans</strong> (article 6). C&apos;est une période probatoire : vous êtes expert, avec toutes les prérogatives, mais votre maintien sur la liste n&apos;est pas acquis.
          </p>
          <p>
            À l&apos;issue de ces trois ans, une demande de <strong>réinscription pour cinq ans</strong> est examinée (article 10), renouvelable ensuite. Elle n&apos;a rien d&apos;automatique : la cour d&apos;appel vérifie que vous avez effectivement accepté des missions, et que vous vous êtes formé. Un expert inscrit qui n&apos;a rien fait pendant trois ans n&apos;est pas réinscrit.
          </p>
          <p>
            Autre règle à connaître : <strong>vous ne pouvez être inscrit que sur une seule liste de cour d&apos;appel</strong> à la fois.
          </p>

          <h2>La formation à l&apos;expertise, condition souvent oubliée</h2>
          <p>
            L&apos;article 2 exige de justifier d&apos;une <strong>formation à l&apos;expertise</strong>. Beaucoup de candidats l&apos;ignorent et déposent un dossier centré sur leurs compétences de traducteur — qui n&apos;est pas ce que l&apos;on vous demande de prouver ici. Être un bon traducteur et savoir conduire une mission expertale sont deux métiers distincts : procédure, rédaction du rapport, relations avec les magistrats, déontologie, facturation des missions.
          </p>
          <p>
            La{' '}
            <a href="https://www.sft.fr/fr/faq/inscription-cour-appel" className="link-internal" target="_blank" rel="noopener noreferrer">
              SFT (Société française des traducteurs)
            </a>{' '}
            documente la procédure et{' '}
            <a href="https://sft-services.fr/formation/expert-traducteur-interprete-inscription-justice/" className="link-internal" target="_blank" rel="noopener noreferrer">
              SFT Services propose une filière de formation dédiée aux ETI
            </a>{' '}
            : postuler à l&apos;inscription, fondamentaux du métier d&apos;expert traducteur-interprète, spécificités des missions expertales, apostille et légalisation. C&apos;est la voie la plus directe pour cocher cette condition tout en apprenant le métier.
          </p>

          <h2>Combien gagne un traducteur assermenté ?</h2>
          <p>
            Il faut distinguer deux sources de revenus, et c&apos;est là que beaucoup se trompent.
          </p>
          <p>
            Les <strong>missions judiciaires</strong> (réquisitions des tribunaux, de la police, des douanes) sont rémunérées selon des tarifs fixés par les textes, que vous ne négociez pas. Les délais de paiement de l&apos;État sont par ailleurs longs. Personne ne vit confortablement de ces seules missions.
          </p>
          <p>
            Les <strong>traductions certifiées pour des particuliers et des entreprises</strong> — actes d&apos;état civil, diplômes, permis de conduire, statuts de société — relèvent en revanche de votre activité libérale : vous fixez librement vos prix. C&apos;est là que se trouve l&apos;essentiel du revenu d&apos;un expert traducteur, et c&apos;est ce que l&apos;assermentation vous ouvre réellement : un marché où vous êtes l&apos;un des rares habilités.
          </p>
          <p>
            Pour construire vos tarifs sur cette part libérale, notre guide sur{' '}
            <Link href="/tarif-traducteur" className="link-internal">le tarif du traducteur</Link>{' '}
            détaille la méthode, et le{' '}
            <a href="https://outils-traduction.fr/calculateur-tarif-traduction/" className="link-internal" target="_blank" rel="noopener noreferrer">
              calculateur de tarif de traduction
            </a>{' '}
            permet de partir de votre objectif de revenu plutôt que du prix du marché.
          </p>
          <p>
            Vérifiez toujours les tarifs judiciaires en vigueur auprès de votre cour d&apos;appel : ils sont révisés et varient selon la nature de la mission.
          </p>

          <h2>Traducteur ou interprète assermenté ?</h2>
          <p>
            Les deux fonctions relèvent de la même liste et de la même procédure, mais ce ne sont pas les mêmes missions :
          </p>
          <ul>
            <li>l&apos;<strong>expert traducteur</strong> traduit des documents écrits et les certifie conformes ;</li>
            <li>l&apos;<strong>expert interprète</strong> intervient à l&apos;oral, en garde à vue, à l&apos;audience, lors d&apos;expertises.</li>
          </ul>
          <p>
            On peut être inscrit dans l&apos;une, l&apos;autre, ou les deux. Réfléchissez-y avant de candidater : l&apos;interprétariat judiciaire suppose une disponibilité forte, y compris la nuit et le week-end, et une résistance à des contextes difficiles. Beaucoup de candidats demandent les deux par réflexe, sans avoir mesuré ce qu&apos;implique la seconde.
          </p>

          <h2>Les erreurs qui font recaler un dossier</h2>
          <ul>
            <li><strong>Le mauvais parquet</strong> — envoyer au tribunal judiciaire de son domicile au lieu de celui du siège de la cour d&apos;appel. Une année perdue.</li>
            <li><strong>Le hors délai</strong> — un dossier arrivé le 1er mars n&apos;est pas traité. Visez la mi-février.</li>
            <li><strong>Un dossier de traducteur, pas d&apos;expert</strong> — vous devez démontrer une expérience professionnelle vérifiable et une formation à l&apos;expertise, pas seulement un bon niveau de langue.</li>
            <li><strong>L&apos;expérience non documentée</strong> — « je traduis depuis dix ans » ne vaut rien sans volumes, clients, factures, références.</li>
            <li><strong>Une langue hors nomenclature</strong> — les dossiers qui ne visent pas une langue de la nomenclature ne sont pas traités.</li>
            <li><strong>Abandonner après un refus</strong> — les refus sont motivés depuis l&apos;arrêt Peñarroja. Lisez la motivation, corrigez, représentez-vous l&apos;année suivante. Beaucoup d&apos;experts en exercice ont été refusés une première fois.</li>
          </ul>

          <h2>Par où commencer concrètement</h2>
          <ol>
            <li>Identifiez le <strong>siège de votre cour d&apos;appel</strong> et le tribunal judiciaire correspondant.</li>
            <li>Vérifiez que votre <strong>langue figure dans la nomenclature</strong> de la rubrique traduction.</li>
            <li>Constituez votre <strong>preuve d&apos;expérience</strong> : volumes traduits, types de documents, clients, factures, durée d&apos;activité.</li>
            <li>Suivez une <strong>formation à l&apos;expertise</strong> et conservez l&apos;attestation.</li>
            <li>En janvier, créez le dossier en ligne ; <strong>déposez avant le 1er mars</strong>.</li>
            <li>Restez joignable de mars à octobre pour l&apos;enquête de moralité.</li>
          </ol>
          <p>
            Si vous démarrez tout juste en traduction, l&apos;assermentation n&apos;est pas votre prochaine étape : c&apos;est l&apos;expérience professionnelle qui conditionne le dossier. Construisez d&apos;abord une activité réelle — nos guides sur{' '}
            <Link href="/se-former/formations-possibles" className="link-internal">les formations possibles</Link>{' '}
            et{' '}
            <Link href="/developper-son-activite/trouver-clients" className="link-internal">la recherche de clients</Link>{' '}
            sont le bon point de départ. Côté équipement, les{' '}
            <a href="https://outils-traduction.fr/outils-tao/" className="link-internal" target="_blank" rel="noopener noreferrer">
              outils de TAO
            </a>{' '}
            et un{' '}
            <a href="https://outils-traduction.fr/outils-organisation-seo/lsp-expert/" className="link-internal" target="_blank" rel="noopener noreferrer">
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
                — articles 2, 6 et 10 (Légifrance)
              </li>
              <li>
                <a href="https://demarche.numerique.gouv.fr/commencer/experts-judiciaires-inscription-initiale-campagne-" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Experts judiciaires — Inscription initiale
                </a>{' '}
                — service des expertises, ministère de la Justice
              </li>
              <li>
                <a href="https://www.sft.fr/fr/faq/inscription-cour-appel" className="link-internal" target="_blank" rel="noopener noreferrer">
                  SFT — Qui peut s&apos;inscrire sur une liste d&apos;experts traducteurs et/ou interprètes près une cour d&apos;appel ?
                </a>
              </li>
            </ul>
            <p className="mt-4 text-sm text-stone-500">
              Procédure vérifiée en juillet 2026. Les modalités et la nomenclature évoluant chaque année, confirmez toujours les informations auprès de votre cour d&apos;appel avant de déposer votre dossier.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
