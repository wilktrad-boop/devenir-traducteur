import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import { getPageMetadata } from '@/lib/keyword-map'
import { FAQSchemaScript } from '@/lib/faq-schema'
import { FAQItem } from '@/lib/types'
import { canonical } from '@/lib/seo'

const metadataPage = getPageMetadata('/devis-traduction')!

export const metadata: Metadata = {
  title: metadataPage.title,
  description: metadataPage.description,
  alternates: canonical('/devis-traduction'),
}

const faqItems: FAQItem[] = [
  {
    question: 'Quelles informations doivent figurer obligatoirement sur un devis de traduction ?',
    answer: 'Un devis de traduction doit contenir : vos coordonnées complètes (nom, adresse, SIRET si applicable), les coordonnées du client, la date d\'émission, un numéro de devis unique, la description détaillée du projet (langues, volume, type de texte), le tarif unitaire et le montant total, les conditions de paiement, la durée de validité du devis, et les conditions générales ou un renvoi vers celles-ci.',
  },
  {
    question: 'Combien de temps un devis de traduction reste-t-il valable ?',
    answer: 'La durée de validité d\'un devis est généralement de 30 jours, mais vous pouvez la fixer librement (15, 30, 45 ou 60 jours). Au-delà de cette période, le devis devient caduc et doit être renouvelé. Indiquez clairement la date limite de validité sur votre devis pour éviter tout malentendu.',
  },
  {
    question: 'Dois-je faire signer le devis par le client ?',
    answer: 'Oui, c\'est fortement recommandé. Un devis signé par le client constitue un accord formel sur les conditions (tarifs, délais, livrables). Cela vous protège en cas de litige et clarifie les attentes de part et d\'autre. Vous pouvez demander une signature électronique ou un email de confirmation du client.',
  },
  {
    question: 'Comment calculer le prix sur un devis de traduction ?',
    answer: 'Le calcul dépend de votre mode de tarification. Pour un tarif au mot : nombre de mots source × tarif unitaire = montant HT. Ajoutez les suppléments (urgence, complexité, formatage) et la TVA si applicable. Pour un forfait, estimez le volume et la complexité, puis proposez un montant global. Toujours indiquer si le prix est HT ou TTC.',
  },
  {
    question: 'Que faire si le client demande une modification après acceptation du devis ?',
    answer: 'Si le client demande des modifications significatives (changement de volume, de délai, de type de texte), vous devez établir un avenant au devis ou un nouveau devis. Les modifications mineures peuvent être acceptées, mais documentez-les par email. Ne commencez jamais le travail sans avoir clarifié les modifications et obtenu l\'accord du client sur les nouveaux termes.',
  },
]

export default function DevisTraduction() {
  return (
    <>
      <FAQSchemaScript faqItems={faqItems} />
      <div className="container-custom py-12">
        <div className="hero-section">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Développer son activité', href: '/developper-son-activite' },
            { label: 'Devis traduction' },
          ]} />

          <h1 className="text-4xl font-bold font-display text-stone-900 mb-6">
            Devis traduction : comment rédiger un devis professionnel
          </h1>

          <p className="text-xl text-stone-700 mb-8 leading-relaxed">
            Un devis de traduction bien rédigé est la base d'une relation professionnelle saine avec vos clients. Il protège vos intérêts, clarifie les attentes et évite les malentendus. Ce guide vous accompagne dans la rédaction d'un devis complet et professionnel.
          </p>
        </div>

        <div className="prose max-w-none">
          <h2>Pourquoi un devis professionnel est essentiel</h2>
          <p>
            Le devis est bien plus qu'une simple proposition de prix. C'est un document contractuel qui définit les conditions de votre prestation : volume, délais, tarifs, livrables. Un devis clair et complet vous protège en cas de litige et rassure le client sur votre professionnalisme.
          </p>

          <h2>Les éléments obligatoires d'un devis de traduction</h2>
          
          <h3>Informations sur le prestataire</h3>
          <ul>
            <li>Nom complet ou raison sociale</li>
            <li>Adresse complète</li>
            <li>Numéro SIRET (si vous êtes en entreprise)</li>
            <li>Numéro de TVA intracommunautaire (si applicable)</li>
            <li>Coordonnées (téléphone, email)</li>
          </ul>

          <h3>Informations sur le client</h3>
          <ul>
            <li>Nom ou raison sociale du client</li>
            <li>Adresse du client</li>
            <li>Personne contact (si différente)</li>
          </ul>

          <h3>Informations sur le devis</h3>
          <ul>
            <li>Numéro de devis unique (ex: DEV-2027-001)</li>
            <li>Date d'émission</li>
            <li>Date de validité (généralement 30 jours)</li>
          </ul>

          <h3>Description détaillée de la prestation</h3>
          <ul>
            <li>Langue source et langue cible</li>
            <li>Type de texte (technique, juridique, marketing, etc.)</li>
            <li>Volume estimé (nombre de mots source)</li>
            <li>Format des fichiers (Word, PDF, etc.)</li>
            <li>Délai de livraison</li>
            <li>Livrables attendus (fichier traduit, révision, formatage)</li>
          </ul>

          <h3>Conditions tarifaires</h3>
          <ul>
            <li>Tarif unitaire (par mot, par heure, ou forfait)</li>
            <li>Volume (nombre de mots ou heures)</li>
            <li>Montant HT</li>
            <li>Taux de TVA (si applicable)</li>
            <li>Montant TTC</li>
            <li>Supplements éventuels (urgence, complexité, formatage)</li>
          </ul>

          <h3>Conditions de paiement</h3>
          <ul>
            <li>Modalités de paiement (virement, chèque, etc.)</li>
            <li>Délai de paiement (30 jours fin de mois, 45 jours, etc.)</li>
            <li>Conditions d'acompte (si applicable)</li>
          </ul>

          <h2>Les clauses essentielles à inclure</h2>
          
          <h3>Clause de propriété intellectuelle</h3>
          <p>
            Précisez que la traduction reste votre propriété intellectuelle jusqu'au paiement intégral. Le client n'obtient les droits d'utilisation qu'après règlement complet.
          </p>

          <h3>Clause de révision et corrections</h3>
          <p>
            Définissez clairement ce qui est inclus dans votre prestation. Les corrections mineures post-livraison sont généralement incluses, mais les modifications substantielles peuvent être facturées en supplément. Précisez un délai pour les demandes de révision (généralement 7 à 15 jours après livraison).
          </p>

          <h3>Clause de confidentialité</h3>
          <p>
            Si vous traitez des documents confidentiels, mentionnez votre engagement de confidentialité. Vous pouvez aussi proposer de signer un NDA (Non-Disclosure Agreement) si nécessaire.
          </p>

          <h3>Clause d'annulation</h3>
          <p>
            Prévoyez les conditions en cas d'annulation du projet par le client. Généralement, le travail déjà effectué est facturé au prorata, avec un minimum de 50% du montant total si l'annulation intervient après le début du travail.
          </p>

          <h3>Clause de responsabilité</h3>
          <p>
            Limitez votre responsabilité au montant de la prestation. Pour les traductions à usage juridique ou médical, vous pouvez ajouter une clause spécifique sur l'usage prévu de la traduction.
          </p>

          <h2>Méthode : rédiger un devis étape par étape</h2>
          
          <h3>Étape 1 : Analyser la demande</h3>
          <p>
            Avant de rédiger le devis, analysez précisément la demande : consultez les fichiers sources, estimez le volume exact (utilisez un compteur de mots), identifiez la complexité, vérifiez les délais demandés.
          </p>

          <h3>Étape 2 : Calculer le prix</h3>
          <p>
            Appliquez votre tarif selon le mode choisi (au mot, horaire, forfait). Ajoutez les suppléments si nécessaire (urgence, complexité, formatage). Calculez le montant HT puis TTC.
          </p>

          <h3>Étape 3 : Rédiger la description</h3>
          <p>
            Décrivez précisément la prestation : langues, volume, type de texte, format, délai, livrables. Plus c'est détaillé, moins il y a de risques de malentendu.
          </p>

          <h3>Étape 4 : Ajouter les clauses</h3>
          <p>
            Incluez les clauses essentielles mentionnées ci-dessus. Vous pouvez créer un modèle de devis avec ces clauses pour gagner du temps, et renvoyer vers vos conditions générales : le{' '}
            <a href="https://www.outils-traduction.fr/outils-organisation-seo/modele-cgv-traducteur/" className="link-internal" target="_blank" rel="noopener">
              modèle de CGV pour traducteur freelance
            </a>{' '}
            d&apos;outils-traduction.fr couvre le paiement, les révisions, la propriété intellectuelle et l&apos;annulation.
          </p>

          <h3>Étape 5 : Vérifier et envoyer</h3>
          <p>
            Relisez attentivement votre devis : vérifiez les calculs, l'orthographe, la cohérence. Envoyez-le au client avec un message professionnel et courtois.
          </p>

          <h2>Exemple de devis de traduction</h2>
          
          <div className="bg-stone-50 p-6 rounded-lg border border-stone-200 my-6">
            <h4 className="font-semibold mb-4">DEVIS N° DEV-2027-001</h4>
            <p className="mb-2"><strong>Date d&apos;émission :</strong> 15 janvier 2027</p>
            <p className="mb-2"><strong>Date de validité :</strong> 15 février 2027</p>
            <p className="mb-4"><strong>Client :</strong> [Nom du client]</p>
            
            <h4 className="font-semibold mb-2">PRESTATION</h4>
            <ul className="mb-4">
              <li>Traduction de français vers anglais</li>
              <li>Type : documentation technique</li>
              <li>Volume estimé : 5 000 mots source</li>
              <li>Format : fichier Word (.docx)</li>
              <li>Délai de livraison : 10 jours ouvrés</li>
              <li>Livrable : fichier Word traduit, formatage préservé</li>
            </ul>
            
            <h4 className="font-semibold mb-2">TARIFICATION</h4>
            <ul className="mb-4">
              <li>Tarif : 0,12€ par mot source</li>
              <li>Volume : 5 000 mots</li>
              <li>Montant HT : 600,00€</li>
              <li>TVA (20%) : 120,00€</li>
              <li><strong>Montant TTC : 720,00€</strong></li>
            </ul>
            <p className="mb-4 text-sm italic">En micro-entreprise sous le seuil de franchise, pas de TVA : le montant HT est le montant dû, avec la mention « TVA non applicable, art. 293 B du CGI ».</p>
            
            <h4 className="font-semibold mb-2">CONDITIONS DE PAIEMENT</h4>
            <p className="mb-4">Paiement par virement bancaire à 30 jours à compter de la date de facture. Pénalités de retard au taux de [X] % et indemnité forfaitaire de 40 € pour frais de recouvrement (clients professionnels).</p>
            
            <h4 className="font-semibold mb-2">CONDITIONS GÉNÉRALES</h4>
            <p className="text-sm">[Renvoi vers vos conditions générales ou clauses essentielles]</p>
          </div>

          <h2>Erreurs fréquentes à éviter</h2>
          <ul>
            <li><strong>Devis trop vague</strong> : ne pas préciser le volume exact, le type de texte, ou les livrables attendus.</li>
            <li><strong>Oublier la date de validité</strong> : un devis sans date de validité peut créer des problèmes si le client l'accepte plusieurs mois plus tard.</li>
            <li><strong>Ne pas mentionner les suppléments</strong> : si vous facturez un supplément d'urgence ou de complexité, mentionnez-le clairement.</li>
            <li><strong>Erreurs de calcul</strong> : vérifiez toujours vos calculs avant d'envoyer le devis.</li>
            <li><strong>Oublier les clauses essentielles</strong> : propriété intellectuelle, révision, annulation.</li>
            <li><strong>Ne pas faire signer le devis</strong> : demandez toujours une confirmation écrite (signature ou email) avant de commencer le travail.</li>
          </ul>

          <h2>Checklist : rédiger un devis de traduction</h2>
          <ul>
            <li>✓ Inclure toutes les informations obligatoires (coordonnées, numéro, dates)</li>
            <li>✓ Décrire précisément la prestation (langues, volume, type, délai)</li>
            <li>✓ Calculer correctement le prix (HT et TTC)</li>
            <li>✓ Mentionner les suppléments éventuels</li>
            <li>✓ Préciser les conditions de paiement</li>
            <li>✓ Ajouter les clauses essentielles (propriété intellectuelle, révision, annulation)</li>
            <li>✓ Indiquer la date de validité du devis</li>
            <li>✓ Vérifier les calculs et l'orthographe</li>
            <li>✓ Demander une signature ou confirmation écrite</li>
            <li>✓ Conserver une copie du devis signé</li>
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
              Pour compléter votre connaissance, consultez nos guides sur les{' '}
              <Link href="/tarif-traducteur" className="link-internal">tarifs de traduction</Link>,{' '}
              <Link href="/calcul-echeance-facture" className="link-internal">le calcul des échéances de facture</Link>, et{' '}
              <Link href="/developper-son-activite/organisation-gestion" className="link-internal">l'organisation et la gestion de votre activité</Link>.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}


