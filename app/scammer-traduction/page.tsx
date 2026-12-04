import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/scammer-traduction')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/scammer-traduction'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Comment reconnaître une arnaque en traduction avant d\'accepter le projet ?',
    answer: 'Plusieurs signaux d\'alerte : offre trop généreuse pour votre niveau, client pressant pour commencer immédiatement, demande de paiement d\'avance de votre part, communication uniquement par email avec adresses suspectes, projet vague ou incohérent, client qui refuse de donner des informations sur son entreprise. Si plusieurs de ces signaux sont présents, méfiez-vous.',
  },
  {
    question: 'Un client qui propose un paiement par chèque est-il forcément un scammer ?',
    answer: 'Non, le paiement par chèque est encore courant, mais soyez vigilant. Les arnaques classiques : chèque d\'un montant supérieur avec demande de remboursement de la différence, chèque qui met du temps à être encaissé puis se révèle faux. Pour sécuriser : attendez l\'encaissement effectif avant de livrer, ou demandez un virement bancaire.',
  },
  {
    question: 'Que faire si j\'ai déjà commencé un projet et que je me rends compte que c\'est une arnaque ?',
    answer: 'Arrêtez immédiatement le travail. Ne livrez rien tant que vous n\'avez pas reçu le paiement. Contactez le client pour clarifier la situation. Si c\'est confirmé comme une arnaque, conservez toutes les preuves (emails, documents) et signalez l\'arnaque aux autorités (cybermalveillance.gouv.fr). Ne payez jamais pour "récupérer" un paiement.',
  },
  {
    question: 'Les agences de traduction peuvent-elles être des arnaques ?',
    answer: 'Oui, certaines "agences" sont en réalité des arnaques. Signaux d\'alerte : agence qui demande un paiement pour vous inscrire, agence qui vous propose un contrat avec des clauses abusives, agence qui ne paie jamais ou paie très tard, agence avec aucune trace en ligne (site web, avis, SIRET). Vérifiez toujours l\'existence légale d\'une agence avant de travailler avec elle.',
  },
  {
    question: 'Comment sécuriser un projet de traduction pour éviter les arnaques ?',
    answer: 'Plusieurs mesures : toujours établir un devis signé avant de commencer, demander un acompte (30-50%) pour les nouveaux clients, vérifier l\'identité du client (SIRET, site web, avis), utiliser des moyens de paiement sécurisés (virement bancaire), ne jamais payer pour recevoir un paiement, livrer progressivement pour les gros projets, conserver toutes les preuves de communication.',
  },
]

export default function ScammerTraduction() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Développer son activité', href: '/developper-son-activite' },
            { label: 'Scammer traduction' },
          ]} />

          <h1 className="text-4xl font-bold font-display text-stone-900 mb-6">
            Scammer traduction : comment repérer et éviter les arnaques
          </h1>

          <p className="text-xl text-stone-700 mb-8 leading-relaxed">
            Malheureusement, les traducteurs freelances sont parfois la cible d'arnaques. Reconnaître les signaux d'alerte et sécuriser vos projets est essentiel pour protéger votre activité. Ce guide vous aide à identifier les arnaques et à vous protéger efficacement.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Pourquoi les traducteurs sont ciblés par les arnaques</h2>
          <p>
            Les traducteurs freelances sont des cibles privilégiées car ils travaillent souvent à distance, avec des clients qu'ils ne rencontrent pas physiquement, et acceptent parfois des projets urgents. Les arnaqueurs exploitent ces caractéristiques pour créer des situations frauduleuses.
          </p>

          <h2>Les types d'arnaques courantes en traduction</h2>
          
          <h3>1. L'arnaque du chèque en trop</h3>
          <p>
            <strong>Scénario</strong> : Un client vous envoie un chèque d'un montant supérieur à celui convenu, puis vous demande de rembourser la différence. Le chèque est ensuite déclaré faux ou sans provision.
          </p>
          <p>
            <strong>Comment l'éviter</strong> : Ne remboursez jamais de différence. Attendez toujours l'encaissement effectif du chèque avant de livrer ou de rembourser quoi que ce soit.
          </p>

          <h3>2. L'arnaque du paiement d'avance</h3>
          <p>
            <strong>Scénario</strong> : Un client vous demande de payer des frais (frais de transfert, taxes, etc.) pour recevoir votre paiement. Une fois payé, le client disparaît.
          </p>
          <p>
            <strong>Comment l'éviter</strong> : Un vrai client ne vous demandera jamais de payer pour recevoir votre paiement. Refusez catégoriquement toute demande de ce type.
          </p>

          <h3>3. L'arnaque du projet urgent</h3>
          <p>
            <strong>Scénario</strong> : Un client vous contacte pour un projet urgent, vous presse de commencer immédiatement, puis disparaît après la livraison sans payer.
          </p>
          <p>
            <strong>Comment l'éviter</strong> : Exigez toujours un devis signé et un acompte avant de commencer, même pour les projets urgents. Ne commencez jamais sans accord formel.
          </p>

          <h3>4. L'arnaque de l'agence fictive</h3>
          <p>
            <strong>Scénario</strong> : Une "agence" vous contacte, vous propose des projets, mais ne paie jamais ou paie très tard. L'agence n'existe pas réellement ou est une coquille vide.
          </p>
          <p>
            <strong>Comment l'éviter</strong> : Vérifiez toujours l'existence légale de l'agence (SIRET, site web, avis en ligne). Méfiez-vous des agences sans trace numérique.
          </p>

          <h3>5. L'arnaque du vol de travail</h3>
          <p>
            <strong>Scénario</strong> : Un client vous demande un échantillon de traduction "pour tester", utilise votre travail sans vous payer, puis disparaît.
          </p>
          <p>
            <strong>Comment l'éviter</strong> : Ne fournissez jamais d'échantillons de traduction réels. Proposez plutôt de traduire un extrait d'un texte que vous choisissez, ou montrez des exemples de travaux déjà publiés (avec autorisation).
          </p>

          <h2>Signaux d'alerte : comment repérer une arnaque</h2>
          
          <h3>Signaux liés à la communication</h3>
          <ul>
            <li>Email avec adresse suspecte (Gmail, Yahoo pour une "entreprise")</li>
            <li>Communication uniquement par email, refus de téléphoner ou de se rencontrer</li>
            <li>Français ou anglais approximatif dans les communications</li>
            <li>Client pressant, qui veut commencer immédiatement</li>
            <li>Client qui refuse de donner des informations sur son entreprise</li>
          </ul>

          <h3>Signaux liés au projet</h3>
          <ul>
            <li>Offre trop généreuse pour votre niveau d'expérience</li>
            <li>Projet vague, mal défini, ou incohérent</li>
            <li>Demande d'échantillon de traduction avant de signer un devis</li>
            <li>Projet urgent sans justification valable</li>
            <li>Volume de mots suspect (très élevé ou très faible)</li>
          </ul>

          <h3>Signaux liés au paiement</h3>
          <ul>
            <li>Demande de paiement d'avance de votre part</li>
            <li>Paiement par chèque d'un montant supérieur</li>
            <li>Demande de coordonnées bancaires avant même d'avoir signé un devis</li>
            <li>Paiement proposé par des moyens suspects (cryptomonnaie, virement international suspect)</li>
            <li>Refus de payer un acompte</li>
          </ul>

          <h3>Signaux liés à l'identité du client</h3>
          <ul>
            <li>Entreprise sans site web ou avec un site web suspect</li>
            <li>Pas de SIRET ou SIRET invalide</li>
            <li>Aucune trace en ligne (avis, réseaux sociaux, mentions)</li>
            <li>Adresse ou téléphone qui ne correspondent pas</li>
            <li>Client qui refuse de donner son adresse complète</li>
          </ul>

          <h2>Comment sécuriser un projet de traduction</h2>
          
          <h3>Avant d'accepter le projet</h3>
          <ul>
            <li><strong>Vérifier l'identité du client</strong> : SIRET, site web, avis en ligne, présence sur LinkedIn</li>
            <li><strong>Établir un devis signé</strong> : toujours avoir un accord écrit avant de commencer</li>
            <li><strong>Demander un acompte</strong> : 30 à 50% pour les nouveaux clients, surtout pour les gros projets</li>
            <li><strong>Vérifier les références</strong> : demander des références ou des exemples de projets précédents</li>
            <li><strong>Ne pas fournir d'échantillons gratuits</strong> : montrez des travaux déjà publiés si nécessaire</li>
          </ul>
          <p>
            Pour objectiver votre jugement, l&apos;outil gratuit{' '}
            <a href="https://www.outils-traduction.fr/outils/evaluer-client-traduction/" className="link-internal" target="_blank" rel="noopener">évaluer un client de traduction</a>{' '}
            note un client sur six critères, dont les délais de paiement et la clarté des briefs.
          </p>

          <h3>Pendant le projet</h3>
          <ul>
            <li><strong>Livrer progressivement</strong> : pour les gros projets, livrez par étapes et facturez au fur et à mesure</li>
            <li><strong>Conserver toutes les preuves</strong> : emails, devis, factures, fichiers échangés</li>
            <li><strong>Rester vigilant</strong> : si le client devient suspect pendant le projet, arrêtez et clarifiez</li>
            <li><strong>Ne jamais payer pour recevoir un paiement</strong> : c'est toujours une arnaque</li>
          </ul>

          <h3>Pour le paiement</h3>
          <ul>
            <li><strong>Utiliser des moyens sécurisés</strong> : virement bancaire de préférence</li>
            <li><strong>Pour les chèques</strong> : attendre l'encaissement effectif avant de livrer</li>
            <li><strong>Éviter les moyens suspects</strong> : cryptomonnaie, virements internationaux suspects</li>
            <li><strong>Facturer régulièrement</strong> : ne laissez pas s'accumuler les factures impayées</li>
          </ul>

          <h2>Que faire si vous êtes victime d'une arnaque</h2>
          
          <h3>Actions immédiates</h3>
          <ul>
            <li><strong>Arrêter le travail</strong> : ne livrez rien de plus</li>
            <li><strong>Conserver toutes les preuves</strong> : emails, documents, captures d'écran</li>
            <li><strong>Contacter le client</strong> : tenter de clarifier la situation (parfois c'est un malentendu)</li>
            <li><strong>Ne pas payer</strong> : ne payez jamais pour "récupérer" un paiement ou "débloquer" une situation</li>
          </ul>

          <h3>Signaler l'arnaque</h3>
          <ul>
            <li><strong>Cybermalveillance.gouv.fr</strong> : portail officiel pour signaler les cyber-arnaques</li>
            <li><strong>Police/Gendarmerie</strong> : déposer une plainte si vous avez subi un préjudice financier</li>
            <li><strong>Forums professionnels</strong> : alerter la communauté (avec preuves) pour protéger d'autres traducteurs</li>
          </ul>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>Accepter un projet sans devis signé</strong> : toujours avoir un accord écrit</li>
            <li><strong>Commencer sans acompte</strong> : surtout pour les nouveaux clients</li>
            <li><strong>Faire confiance trop rapidement</strong> : vérifiez toujours l'identité du client</li>
            <li><strong>Livrer avant paiement</strong> : pour les nouveaux clients, exigez un paiement avant livraison</li>
            <li><strong>Payer pour recevoir un paiement</strong> : c'est toujours une arnaque</li>
            <li><strong>Ignorer les signaux d'alerte</strong> : si plusieurs signaux sont présents, méfiez-vous</li>
            <li><strong>Ne pas documenter</strong> : conservez toujours toutes les preuves de communication</li>
          </ul>

          <h2>Checklist : sécuriser un projet de traduction</h2>
          <ul>
            <li>✓ Vérifier l'identité du client (SIRET, site web, avis)</li>
            <li>✓ Établir un devis signé avant de commencer</li>
            <li>✓ Demander un acompte (30-50%) pour les nouveaux clients</li>
            <li>✓ Ne pas fournir d'échantillons gratuits de traduction</li>
            <li>✓ Utiliser des moyens de paiement sécurisés (virement bancaire)</li>
            <li>✓ Pour les chèques, attendre l'encaissement effectif</li>
            <li>✓ Livrer progressivement pour les gros projets</li>
            <li>✓ Conserver toutes les preuves (emails, documents)</li>
            <li>✓ Ne jamais payer pour recevoir un paiement</li>
            <li>✓ Rester vigilant aux signaux d'alerte</li>
          </ul>

          <h2>Exemples concrets d'arnaques</h2>
          
          <h3>Exemple 1 : L'arnaque du chèque en trop</h3>
          <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500 my-6">
            <p className="mb-2"><strong>Scénario :</strong></p>
            <p className="mb-2">
              Un client vous contacte pour un projet de 1000€. Il vous envoie un chèque de 2000€ en expliquant qu'il s'est trompé, et vous demande de rembourser les 1000€ de différence par virement. Vous remboursez, puis le chèque se révèle faux.
            </p>
            <p className="font-semibold">Solution : Ne jamais rembourser de différence. Attendez l'encaissement effectif.</p>
          </div>

          <h3>Exemple 2 : L'arnaque du paiement d'avance</h3>
          <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500 my-6">
            <p className="mb-2"><strong>Scénario :</strong></p>
            <p className="mb-2">
              Un client vous dit qu'il a envoyé votre paiement, mais qu'il est "bloqué" et que vous devez payer 200€ de "frais de déblocage" pour le recevoir. Une fois payé, le client disparaît.
            </p>
            <p className="font-semibold">Solution : Un vrai client ne vous demandera jamais de payer pour recevoir votre paiement. Refusez catégoriquement.</p>
          </div>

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
              Pour sécuriser votre activité, consultez nos guides sur{' '}
              <Link href="/devis-traduction" className="link-internal">la rédaction de devis</Link>,{' '}
              <Link href="/developper-son-activite/organisation-gestion" className="link-internal">l'organisation et la gestion</Link>, et{' '}
              <Link href="/calcul-echeance-facture" className="link-internal">le calcul des échéances de facture</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


