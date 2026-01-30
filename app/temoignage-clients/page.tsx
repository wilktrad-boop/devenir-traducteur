import type { Metadata } from 'next'
import Link from 'next/link'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'

const metadataPage = getPageMetadata('/temoignage-clients')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
}

const faqItems: FAQItem[] = [
  {
    question: 'Quand est le meilleur moment pour demander un témoignage client ?',
    answer: 'Le meilleur moment est juste après la livraison du projet, lorsque le client est satisfait et que le travail est encore frais dans sa mémoire. Idéalement, demandez le témoignage dans les 24-48h après la livraison, avant que le client ne passe à autre chose. Vous pouvez aussi demander un témoignage après plusieurs projets réussis avec un client régulier.',
  },
  {
    question: 'Comment formuler une demande de témoignage sans être intrusif ?',
    answer: 'Soyez naturel et reconnaissant. Exemple : "Je serais ravi(e) d\'avoir votre retour sur notre collaboration. Si vous êtes satisfait(e) du travail, un court témoignage m\'aiderait beaucoup à développer mon activité. Bien sûr, c\'est totalement optionnel." Proposez de faciliter la tâche en posant des questions spécifiques si le client préfère.',
  },
  {
    question: 'Que faire si un client refuse de donner un témoignage ?',
    answer: 'Respectez sa décision sans insister. Un refus peut avoir plusieurs raisons (politique interne, manque de temps, etc.) qui ne sont pas liées à votre travail. Remerciez-le quand même pour sa collaboration. Vous pouvez réessayer plus tard avec d\'autres clients, ou proposer une alternative comme une recommandation LinkedIn.',
  },
  {
    question: 'Puis-je modifier un témoignage client pour l\'améliorer ?',
    answer: 'Vous pouvez demander au client de reformuler ou préciser certains points, mais ne modifiez jamais un témoignage sans son accord explicite. Si vous corrigez uniquement des fautes d\'orthographe mineures, demandez l\'autorisation. L\'authenticité est cruciale pour la crédibilité des témoignages.',
  },
  {
    question: 'Combien de témoignages clients dois-je afficher sur mon site ?',
    answer: 'La qualité prime sur la quantité. 3 à 5 témoignages bien choisis et variés (différents types de clients, différents domaines) sont plus efficaces que 20 témoignages génériques. Mettez en avant les témoignages les plus pertinents pour votre cible et renouvelez-les régulièrement pour montrer une activité continue.',
  },
]

export default function TemoignageClients() {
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
              <span className="text-gray-900">Témoignage clients</span>
            </nav>
          </div>

          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Témoignage clients : comment obtenir des avis pour votre activité
          </h1>

          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Les témoignages clients sont une preuve sociale puissante qui renforce votre crédibilité et aide les prospects à vous faire confiance. Obtenir des avis positifs nécessite une approche méthodique et respectueuse. Ce guide vous accompagne dans la collecte de témoignages efficaces.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Pourquoi les témoignages clients sont essentiels</h2>
          <p>
            Les témoignages clients constituent une preuve sociale irremplaçable. Ils rassurent les prospects, démontrent votre expertise et votre fiabilité, et différencient votre offre de celle de vos concurrents. Un témoignage authentique vaut mieux qu'une longue description de vos services.
          </p>
          <p>
            Les témoignages sont particulièrement importants pour les traducteurs freelances qui n'ont pas la notoriété d'une grande agence. Ils permettent de construire votre réputation et d'attirer de nouveaux clients.
          </p>

          <h2>Quand demander un témoignage client</h2>
          
          <h3>Le moment idéal</h3>
          <p>
            Le meilleur moment pour demander un témoignage est juste après la livraison d'un projet réussi, lorsque le client est satisfait et que le travail est encore frais dans sa mémoire. Idéalement, demandez dans les 24 à 48 heures après la livraison.
          </p>

          <h3>Autres moments opportuns</h3>
          <ul>
            <li>Après plusieurs projets réussis avec un client régulier</li>
            <li>Lorsqu'un client vous remercie spontanément pour votre travail</li>
            <li>Après avoir résolu un problème complexe ou respecté un délai serré</li>
            <li>Lorsqu'un client vous recommande à un collègue</li>
          </ul>

          <h2>Comment demander un témoignage : méthode étape par étape</h2>
          
          <h3>Étape 1 : Choisir le bon client</h3>
          <p>
            Sélectionnez des clients avec qui vous avez une bonne relation, qui sont satisfaits de votre travail, et qui représentent bien votre cible idéale. Privilégiez la qualité à la quantité.
          </p>

          <h3>Étape 2 : Préparer votre demande</h3>
          <p>
            Rédigez un message personnalisé, court et respectueux. Remerciez le client pour la collaboration, mentionnez brièvement ce qui s'est bien passé, puis demandez poliment le témoignage en expliquant pourquoi c'est important pour vous.
          </p>

          <h3>Étape 3 : Faciliter la tâche</h3>
          <p>
            Proposez de faciliter la rédaction en posant des questions spécifiques si le client préfère. Vous pouvez suggérer des points à aborder : qualité de la traduction, respect des délais, communication, réactivité.
          </p>

          <h3>Étape 4 : Respecter le choix du client</h3>
          <p>
            Si le client refuse ou ne répond pas, respectez sa décision sans insister. Un refus peut avoir plusieurs raisons (politique interne, manque de temps) qui ne sont pas liées à votre travail.
          </p>

          <h2>Exemples de demandes de témoignage</h2>
          
          <h3>Exemple 1 : Email formel</h3>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
            <p className="mb-2"><strong>Objet :</strong> Demande de témoignage - Projet [Nom du projet]</p>
            <p className="mb-2">Bonjour [Nom],</p>
            <p className="mb-2">
              Je vous remercie pour cette collaboration fructueuse sur le projet [Nom du projet]. J'espère que la traduction répond à vos attentes.
            </p>
            <p className="mb-2">
              Si vous êtes satisfait(e) de mon travail, je serais très reconnaissant(e) de recevoir un court témoignage que je pourrais utiliser sur mon site web et mes supports de communication. Cela m'aiderait beaucoup à développer mon activité.
            </p>
            <p className="mb-2">
              Bien sûr, c'est totalement optionnel. Si vous préférez, je peux vous proposer quelques questions pour vous guider.
            </p>
            <p>Merci encore et à bientôt,</p>
            <p>[Votre nom]</p>
          </div>

          <h3>Exemple 2 : Message plus décontracté</h3>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 my-6">
            <p className="mb-2">Bonjour [Nom],</p>
            <p className="mb-2">
              J'espère que vous êtes satisfait(e) de la traduction. Si vous avez un moment, j'aimerais beaucoup avoir votre retour sous forme de témoignage pour mon site web.
            </p>
            <p className="mb-2">
              Voici quelques questions pour vous guider (vous pouvez répondre à celles qui vous inspirent) :
            </p>
            <ul className="mb-2">
              <li>Qu'est-ce qui vous a le plus plu dans notre collaboration ?</li>
              <li>Comment décririez-vous la qualité de la traduction ?</li>
              <li>Recommanderiez-vous mes services ?</li>
            </ul>
            <p>Merci beaucoup !</p>
            <p>[Votre nom]</p>
          </div>

          <h2>Questions à poser pour guider le témoignage</h2>
          <p>
            Si le client accepte mais ne sait pas quoi écrire, proposez-lui ces questions :
          </p>
          <ul>
            <li>Qu'est-ce qui vous a le plus plu dans notre collaboration ?</li>
            <li>Comment décririez-vous la qualité de la traduction ?</li>
            <li>Les délais ont-ils été respectés ?</li>
            <li>La communication était-elle claire et réactive ?</li>
            <li>Recommanderiez-vous mes services à d'autres professionnels ?</li>
            <li>Quel aspect de mon service vous a le plus marqué ?</li>
            <li>Y a-t-il un point particulier que vous souhaitez mettre en avant ?</li>
          </ul>

          <h2>Où afficher les témoignages clients</h2>
          
          <h3>Sur votre site web</h3>
          <ul>
            <li>Page d'accueil : 2-3 témoignages clés</li>
            <li>Page dédiée "Témoignages" ou "Avis clients"</li>
            <li>Page "À propos" ou "Services"</li>
          </ul>

          <h3>Sur les réseaux professionnels</h3>
          <ul>
            <li>LinkedIn : section "Recommandations"</li>
            <li>Profil professionnel avec citations</li>
            <li>Publications partagées avec témoignages</li>
          </ul>

          <h3>Dans vos supports de communication</h3>
          <ul>
            <li>CV et portfolio</li>
            <li>Propositions commerciales</li>
            <li>Email de signature</li>
          </ul>

          <h2>Exemple de témoignage client</h2>
          <div className="bg-primary-50 p-6 rounded-lg border-l-4 border-primary-500 my-6">
            <p className="italic text-gray-700 mb-4">
              "J'ai fait appel à [Nom] pour la traduction de notre documentation technique. Le travail a été livré dans les délais, la qualité est excellente et la terminologie technique parfaitement maîtrisée. La communication était fluide et réactive. Je recommande sans hésitation ses services."
            </p>
            <p className="font-semibold">— [Nom du client], [Fonction], [Entreprise]</p>
          </div>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>Demander trop tôt</strong> : attendre que le projet soit terminé et le client satisfait.</li>
            <li><strong>Être trop insistant</strong> : respecter un refus sans relancer plusieurs fois.</li>
            <li><strong>Modifier un témoignage sans accord</strong> : ne jamais modifier le contenu sans autorisation explicite.</li>
            <li><strong>Inventer des témoignages</strong> : l'authenticité est cruciale, les faux témoignages sont facilement repérables et nuisent à votre crédibilité.</li>
            <li><strong>Afficher uniquement des témoignages parfaits</strong> : des témoignages avec des nuances sont plus crédibles.</li>
            <li><strong>Oublier de remercier</strong> : toujours remercier le client pour son temps et sa contribution.</li>
          </ul>

          <h2>Checklist : obtenir des témoignages clients</h2>
          <ul>
            <li>✓ Identifier les clients satisfaits et représentatifs</li>
            <li>✓ Choisir le bon moment (après livraison réussie)</li>
            <li>✓ Préparer une demande personnalisée et respectueuse</li>
            <li>✓ Proposer de guider avec des questions si nécessaire</li>
            <li>✓ Respecter un refus sans insister</li>
            <li>✓ Demander l'autorisation avant de publier</li>
            <li>✓ Vérifier l'orthographe et la grammaire (avec accord du client)</li>
            <li>✓ Remercier le client pour sa contribution</li>
            <li>✓ Afficher les témoignages sur votre site et réseaux</li>
            <li>✓ Renouveler régulièrement vos témoignages</li>
          </ul>

          <h2>Alternatives aux témoignages écrits</h2>
          <p>
            Si un client ne souhaite pas écrire un témoignage, proposez des alternatives :
          </p>
          <ul>
            <li><strong>Recommandation LinkedIn</strong> : plus rapide et visible</li>
            <li><strong>Citation courte</strong> : une phrase extraite d'un email de remerciement (avec autorisation)</li>
            <li><strong>Logo client</strong> : afficher le logo des entreprises pour qui vous travaillez (avec autorisation)</li>
            <li><strong>Cas client</strong> : présenter un projet réussi sans citer le client</li>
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
              Pour développer votre activité, consultez nos guides sur la{' '}
              <Link href="/developper-son-activite/visibilite-en-ligne" className="link-internal">visibilité en ligne</Link>,{' '}
              <Link href="/cv-traducteur" className="link-internal">la rédaction de votre CV</Link>, et{' '}
              <Link href="/developper-son-activite/trouver-clients" className="link-internal">comment trouver des clients</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


