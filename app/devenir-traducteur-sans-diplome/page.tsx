import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/devenir-traducteur-sans-diplome')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/devenir-traducteur-sans-diplome'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Est-il possible de devenir traducteur sans diplôme ?',
    answer: 'Oui. En France, la traduction est une profession libérale non réglementée : aucun diplôme ni aucune qualification n\'est légalement exigé pour l\'exercer. La SFT (Société française des traducteurs) l\'écrit explicitement : « Dans les faits, le métier de traducteur ou de traductrice peut s\'exercer sans diplôme et sans qualification. » La seule exception concerne les experts judiciaires, et là encore aucun diplôme n\'est requis — c\'est l\'expérience qui est examinée. En revanche, exercer légalement et être choisi par des clients sont deux choses différentes : c\'est là que se situe la vraie difficulté.',
  },
  {
    question: 'Les agences de traduction acceptent-elles les traducteurs sans diplôme ?',
    answer: 'Certaines oui, d\'autres non, et cela dépend largement de la norme ISO 17100 à laquelle beaucoup d\'agences sont certifiées. Cette norme accepte trois profils de traducteur, dont deux sans diplôme de traduction : un diplôme dans un autre domaine plus deux ans d\'expérience professionnelle à temps plein en traduction, ou cinq ans d\'expérience professionnelle à temps plein en traduction. Autrement dit, l\'absence de diplôme n\'est pas une porte fermée : c\'est un chemin plus long, avec un seuil précis à atteindre.',
  },
  {
    question: 'Qu\'est-ce qui remplace le diplôme concrètement ?',
    answer: 'Trois choses, dans cet ordre : la preuve de compétence (réussir le test de traduction que la plupart des agences font passer, qui ne demande jamais votre diplôme), l\'expérience documentée (volumes, types de documents, clients, factures, durée), et la spécialisation dans un domaine où votre parcours antérieur devient un atout. Un ancien juriste ou un ancien infirmier qui traduit dans son domaine d\'origine a souvent plus de valeur qu\'un diplômé généraliste.',
  },
  {
    question: 'Peut-on devenir traducteur assermenté sans diplôme ?',
    answer: 'Oui. Le décret n° 2004-1463 relatif aux experts judiciaires n\'impose aucun diplôme de traduction. Son article 2 exige une qualification et une expérience professionnelle suffisantes, des garanties d\'honorabilité et d\'indépendance, un âge inférieur à 72 ans et une formation à l\'expertise. Le dossier est examiné sur la réalité de votre pratique, pas sur vos titres — un traducteur sans diplôme mais avec une activité établie et documentée est recevable.',
  },
  {
    question: 'Combien de temps faut-il pour devenir traducteur sans diplôme ?',
    answer: 'La norme ISO 17100 donne un repère chiffré : cinq ans d\'expérience professionnelle à temps plein en traduction suffisent à qualifier un traducteur sans aucun diplôme. Si vous détenez déjà un diplôme dans un autre domaine, ce seuil tombe à deux ans. C\'est le seul horizon chiffré disponible dans le secteur, et il vaut mieux le connaître que de naviguer à vue.',
  },
  {
    question: 'Quel statut pour devenir traducteur freelance sans diplôme ?',
    answer: 'La traduction est une activité libérale non réglementée, relevant du code APE/NAF 7430Z (traduction et interprétation), avec des revenus imposés en BNC (bénéfices non commerciaux) et une affiliation à l\'URSSAF. La micro-entreprise est le régime le plus simple pour démarrer. Aucun diplôme n\'est demandé à la création, et aucune assurance responsabilité civile professionnelle n\'est obligatoire pour cette activité — même si elle reste vivement conseillée.',
  },
]

export default function DevenirTraducteurSansDiplome() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Se former', href: '/se-former' },
            { label: 'Devenir traducteur sans diplôme' },
          ]} />

          <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
            Devenir traducteur sans diplôme : les deux voies reconnues
          </h1>

          <p className="text-xl text-stone-700 mb-8 leading-relaxed">
            Oui, on peut devenir traducteur sans diplôme : la profession n&apos;est pas réglementée. Mais cette réponse, servie seule, ne vous avance à rien — parce que le vrai obstacle n&apos;est pas la loi, c&apos;est le marché. La bonne nouvelle : la norme que suivent les agences chiffre précisément ce qui remplace un diplôme. Deux voies existent, et elles ont un seuil.
          </p>
        </div>

        <div className="prose max-w-none">
          <div className="not-prose mb-10 rounded-2xl border border-primary-100 bg-primary-50 p-6">
            <p className="font-semibold text-stone-900 mb-2">L&apos;essentiel</p>
            <ul className="space-y-1.5 text-stone-700 text-sm">
              <li>La traduction est une <strong>profession libérale non réglementée</strong> : aucun diplôme légalement exigé.</li>
              <li>Mais les agences se durcissent, et beaucoup demandent un master.</li>
              <li>La norme <strong>ISO 17100</strong>, que ces agences appliquent, ouvre <strong>deux voies sans diplôme de traduction</strong>.</li>
              <li>Voie 1 : diplôme d&apos;un autre domaine + <strong>2 ans</strong> d&apos;expérience à temps plein.</li>
              <li>Voie 2 : <strong>5 ans</strong> d&apos;expérience professionnelle à temps plein.</li>
              <li>Même l&apos;<strong>assermentation</strong> n&apos;exige aucun diplôme.</li>
            </ul>
          </div>

          <h2>La réponse légale : oui, sans ambiguïté</h2>
          <p>
            En France, la traduction est une <strong>profession libérale non réglementée</strong>. Aucun diplôme, aucune certification, aucune autorisation préalable n&apos;est nécessaire pour exercer. Vous pouvez vous déclarer traducteur demain matin.
          </p>
          <p>
            Ce n&apos;est pas une interprétation : la SFT, la Société française des traducteurs, l&apos;écrit noir sur blanc.
          </p>
          <blockquote>
            « Dans les faits, le métier de traducteur ou de traductrice peut s&apos;exercer sans diplôme et sans qualification. »
          </blockquote>
          <p>
            La seule activité encadrée du secteur est celle d&apos;<strong>expert judiciaire</strong> — et, paradoxalement, elle n&apos;exige pas non plus de diplôme. Nous y revenons plus bas.
          </p>
          <p>
            Voilà pour la loi. Le problème, c&apos;est que presque toutes les pages qui traitent ce sujet s&apos;arrêtent ici, ajoutent un « mais c&apos;est difficile » et vous laissent sur le trottoir. Or exercer légalement et être choisi par un client sont deux questions totalement distinctes.
          </p>

          <h2>La réponse honnête : le marché s&apos;est durci</h2>
          <p>
            La même SFT, dans la même page, ne s&apos;arrête pas à la première phrase :
          </p>
          <blockquote>
            « Cependant, les exigences au sein du secteur de la traduction se faisant plus strictes, il n&apos;est pas rare, sur le marché des agences ou entreprises de traduction, qu&apos;un master soit exigé. »
          </blockquote>
          <p>
            C&apos;est vrai, et il faut l&apos;entendre. Beaucoup d&apos;agences filtrent au diplôme. Certaines refusent de vous inscrire à leur base sans Bac+5. Si vous démarrez sans diplôme, vous serez recalé — parfois sans réponse, souvent sans explication.
          </p>
          <p>
            Mais ce filtre n&apos;est ni universel ni arbitraire : il vient d&apos;un texte précis. Et ce texte, quand on le lit vraiment, dit l&apos;inverse de ce que les candidats croient.
          </p>

          <h2>ISO 17100 : la norme qui chiffre ce qui remplace un diplôme</h2>
          <p>
            Si une agence vous demande un master, c&apos;est le plus souvent qu&apos;elle est certifiée <strong>ISO 17100</strong>, la norme internationale des services de traduction. Cette norme l&apos;oblige à ne travailler qu&apos;avec des traducteurs dont la qualification est démontrable.
          </p>
          <p>
            Sauf qu&apos;elle accepte <strong>trois profils</strong>, et que deux d&apos;entre eux ne comportent aucun diplôme de traduction :
          </p>
          <ol>
            <li>un <strong>diplôme d&apos;études supérieures en traduction</strong> ;</li>
            <li>un <strong>diplôme dans un autre domaine</strong>, plus <strong>deux ans d&apos;expérience professionnelle à temps plein</strong> en traduction ;</li>
            <li><strong>cinq ans d&apos;expérience professionnelle à temps plein</strong> en traduction.</li>
          </ol>
          <p>
            Relisez la troisième. La norme même qui sert à vous refuser aujourd&apos;hui prévoit noir sur blanc une voie <strong>entièrement sans diplôme</strong>. Une agence certifiée ISO 17100 peut parfaitement vous recruter sans master : elle a juste besoin que vous cochiez le critère 2 ou le critère 3, et que vous puissiez le prouver.
          </p>
          <p>
            C&apos;est là que tout bascule. « Devenir traducteur sans diplôme » n&apos;est pas une zone grise où il faudrait espérer passer entre les mailles : c&apos;est un <strong>parcours balisé, avec un seuil chiffré</strong>. Vous ne cherchez plus à contourner une exigence, vous visez une date.
          </p>
          <p>
            Deux précisions qui comptent. L&apos;expérience demandée est <strong>à temps plein</strong> — traduire le week-end pendant cinq ans ne vous amène pas au seuil. Et elle doit être <strong>démontrable</strong> : sans traces, elle n&apos;existe pas. D&apos;où la section suivante.
          </p>

          <h2>Ce qui remplace le diplôme, concrètement</h2>

          <h3>1. La preuve de compétence : le test de traduction</h3>
          <p>
            La plupart des agences font passer un <strong>test de traduction</strong> avant toute collaboration. C&apos;est votre meilleure arme, pour une raison simple : <strong>un test ne demande pas votre diplôme</strong>. Il est corrigé sur le rendu, souvent à l&apos;aveugle.
          </p>
          <p>
            C&apos;est le seul moment du processus où un autodidacte joue à armes égales avec un diplômé. Votre objectif n&apos;est donc pas de convaincre sur CV — vous perdrez — mais d&apos;<strong>arriver jusqu&apos;au test</strong>. Ciblez en priorité les agences qui en proposent un, et les clients directs, qui n&apos;ont ni norme à respecter ni service RH.
          </p>

          <h3>2. L&apos;expérience documentée</h3>
          <p>
            « Je traduis depuis des années » ne vaut rien. Ce qui vaut : des volumes, des types de documents, des noms de clients, des factures, des dates. Tenez ce registre <strong>dès votre première mission</strong>, pas le jour où on vous le demandera — c&apos;est ce qui matérialisera vos deux ou cinq ans le moment venu, et c&apos;est aussi ce que la cour d&apos;appel examinera si vous visez l&apos;assermentation.
          </p>

          <h3>3. La spécialisation, où votre parcours devient un atout</h3>
          <p>
            C&apos;est le renversement le plus utile de cette page. Sans diplôme de traduction, vous avez presque toujours <strong>autre chose</strong> : un métier antérieur, un domaine, un vocabulaire. Un ancien juriste qui traduit du contrat, un ancien infirmier qui traduit du médical, un développeur qui traduit de la documentation technique valent souvent mieux qu&apos;un diplômé généraliste — parce qu&apos;ils comprennent ce qu&apos;ils traduisent.
          </p>
          <p>
            Et ce n&apos;est pas qu&apos;un argument commercial : c&apos;est exactement le <strong>critère 2 de l&apos;ISO 17100</strong>. Un diplôme dans un autre domaine plus deux ans d&apos;expérience vous qualifie. Votre parcours « hors sujet » est en réalité la voie la plus rapide.
          </p>
          <p>
            Notre guide sur{' '}
            <Link href="/se-former/choisir-specialisation" className="link-internal">le choix d&apos;une spécialisation</Link>{' '}
            détaille comment identifier ce domaine, et celui sur{' '}
            <Link href="/se-former/competences-cles" className="link-internal">les compétences clés</Link>{' '}
            recense ce qu&apos;il faut maîtriser au-delà des langues.
          </p>

          <h2>Agences ou clients directs : deux marchés, deux exigences</h2>
          <p>
            Cette distinction décide de votre stratégie de départ.
          </p>
          <ul>
            <li>
              <strong>Les agences</strong> appliquent des normes et filtrent en amont. C&apos;est le marché le plus difficile à ouvrir sans diplôme, mais il offre du volume régulier une fois entré.
            </li>
            <li>
              <strong>Les clients directs</strong> (entreprises, cabinets, éditeurs) n&apos;ont pas de norme à respecter. Ils achètent un résultat. Beaucoup ne vous demanderont jamais votre parcours — seulement des références et un essai concluant.
            </li>
          </ul>
          <p>
            Sans diplôme, commencez donc par les <strong>clients directs</strong> : c&apos;est là que vous construirez les deux à cinq ans d&apos;expérience qui vous ouvriront ensuite les agences par la porte de l&apos;ISO 17100. Nos guides sur{' '}
            <Link href="/developper-son-activite/trouver-clients" className="link-internal">la recherche de clients</Link>{' '}
            et sur{' '}
            <Link href="/developper-son-activite/visibilite-en-ligne" className="link-internal">la visibilité en ligne</Link>{' '}
            couvrent cette phase.
          </p>

          <h2>Devenir traducteur assermenté sans diplôme</h2>
          <p>
            C&apos;est la seule activité encadrée du secteur, et pourtant : <strong>aucun diplôme n&apos;y est exigé non plus</strong>. Le décret n° 2004-1463 relatif aux experts judiciaires n&apos;en mentionne aucun. Son article 2 demande une expérience professionnelle suffisante, de l&apos;honorabilité, de l&apos;indépendance, un âge inférieur à 72 ans et une formation à l&apos;expertise.
          </p>
          <p>
            Le dossier est examiné sur la <strong>réalité de votre pratique</strong>. Un traducteur sans diplôme mais avec une activité établie et documentée est recevable ; un titulaire de master sans pratique réelle ne l&apos;est pas. La logique est rigoureusement la même que celle de l&apos;ISO 17100 — et elle vous est favorable.
          </p>
          <p>
            Le détail de la procédure, la date limite du 1er mars et le tribunal à saisir sont dans notre guide{' '}
            <Link href="/devenir-traducteur-assermente" className="link-internal">devenir traducteur assermenté</Link>.
          </p>

          <h2>Se déclarer : aucun diplôme demandé non plus</h2>
          <p>
            Personne ne vous réclamera un diplôme à la création de votre activité. Concrètement :
          </p>
          <ul>
            <li><strong>Activité</strong> : libérale non réglementée.</li>
            <li><strong>Code APE/NAF</strong> : 7430Z — traduction et interprétation.</li>
            <li><strong>Fiscalité</strong> : BNC (bénéfices non commerciaux).</li>
            <li><strong>Organisme</strong> : URSSAF.</li>
            <li><strong>Régime</strong> : la micro-entreprise est le plus simple pour démarrer.</li>
            <li><strong>Assurance</strong> : aucune RC professionnelle n&apos;est obligatoire pour cette activité — ce qui ne veut pas dire qu&apos;elle soit inutile.</li>
          </ul>
          <p>
            Pour la suite — fixer vos prix, facturer, suivre votre rentabilité — voyez nos guides sur{' '}
            <Link href="/tarif-traducteur" className="link-internal">le tarif du traducteur</Link>{' '}
            et sur{' '}
            <Link href="/developper-son-activite/rentabilite" className="link-internal">la rentabilité</Link>. Le{' '}
            <a href="https://www.outils-traduction.fr/calculateur-tarif-traduction/" className="link-internal" target="_blank" rel="noopener noreferrer">
              calculateur de tarif de traduction
            </a>{' '}
            permet de partir de votre objectif de revenu plutôt que du prix du marché.
          </p>

          <h2>Le plan réaliste, avec son échéance</h2>
          <p>
            Puisque la norme donne un seuil, autant s&apos;en servir comme feuille de route :
          </p>
          <ol>
            <li><strong>Identifiez votre domaine</strong> — celui de votre parcours antérieur, pas celui qui vous fait envie.</li>
            <li><strong>Ouvrez votre activité</strong> (micro-entreprise, 7430Z). Rien ne vous en empêche.</li>
            <li><strong>Visez les clients directs</strong> et les agences qui font passer un test. Ignorez celles qui filtrent au CV.</li>
            <li><strong>Documentez tout, dès la première mission</strong> : volumes, clients, factures, dates.</li>
            <li><strong>Équipez-vous</strong> comme un professionnel — les{' '}
              <a href="https://www.outils-traduction.fr/outils-tao/" className="link-internal" target="_blank" rel="noopener noreferrer">
                outils de TAO
              </a>{' '}
              ne s&apos;improvisent pas et les agences les exigent.
            </li>
            <li><strong>Formez-vous en continu</strong> : la formation compense l&apos;absence de diplôme initial, et se prouve.</li>
            <li><strong>À 2 ans</strong> (si vous avez un diplôme d&apos;un autre domaine) ou <strong>à 5 ans</strong> : vous cochez l&apos;ISO 17100. Les agences certifiées vous sont ouvertes.</li>
          </ol>
          <p>
            Ce n&apos;est pas rapide. C&apos;est simplement <strong>vrai</strong>, et daté — ce qu&apos;aucune page ne vous dira à la place d&apos;un vague « c&apos;est possible mais difficile ».
          </p>

          <h2>Les erreurs qui coûtent des années</h2>
          <ul>
            <li><strong>Postuler en masse aux agences par CV</strong> — c&apos;est le seul terrain où l&apos;absence de diplôme est éliminatoire d&apos;office. Cherchez le test.</li>
            <li><strong>Ne pas documenter son expérience</strong> — cinq ans non prouvés valent zéro au regard de l&apos;ISO 17100.</li>
            <li><strong>Rester généraliste</strong> — sans diplôme et sans spécialité, vous n&apos;avez aucun argument. Votre ancien métier est votre atout.</li>
            <li><strong>Traduire en amateur</strong> — le temps partiel ne compte pas comme expérience à temps plein.</li>
            <li><strong>Casser ses prix pour compenser</strong> — cela ne prouve rien et installe une clientèle qui partira au premier moins cher.</li>
            <li><strong>Croire qu&apos;un diplôme réglerait tout</strong> — un diplômé sans expérience est refusé partout aussi. C&apos;est l&apos;expérience qui décide, dans les deux cas.</li>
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
                <a href="https://www.sft.fr/la-sft-et-vous/se-former-aux-metiers/formation-initiale-1404" className="link-internal" target="_blank" rel="noopener noreferrer">
                  SFT — Formation initiale
                </a>{' '}
                : profession non réglementée, exigences du marché des agences
              </li>
              <li>
                <a href="https://iso17100.com/professional-translators/" className="link-internal" target="_blank" rel="noopener noreferrer">
                  ISO 17100 — qualifications des traducteurs professionnels
                </a>{' '}
                : les trois profils acceptés
              </li>
              <li>
                <a href="https://www.legifrance.gouv.fr/loda/id/LEGITEXT000005983254" className="link-internal" target="_blank" rel="noopener noreferrer">
                  Décret n° 2004-1463 du 23 décembre 2004 relatif aux experts judiciaires
                </a>{' '}
                — article 2 (Légifrance)
              </li>
            </ul>
            <p className="mt-4 text-sm text-stone-500">
              Informations vérifiées en juillet 2026. Les critères de qualification de l&apos;ISO 17100 sont ceux publiés par les organismes de certification ; vérifiez les exigences propres à chaque agence, qui peuvent aller au-delà de la norme.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
