import type { Metadata } from 'next'
import Link from 'next/link'
import Breadcrumb from '@/components/Breadcrumb'
import { canonical } from '@/lib/seo'
import { formations } from '@/lib/formations'

export const metadata: Metadata = {
  title: 'À propos : qui écrit Devenir Traducteur',
  description: 'Devenir Traducteur est écrit par Willy Paul, traducteur indépendant depuis 2015 et formateur pour SFT Services, l’organisme de formation de la Société française des traducteurs.',
  alternates: canonical('/a-propos'),
}

export default function APropos() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <Breadcrumb items={[
          { label: 'Accueil', href: '/' },
          { label: 'À propos' },
        ]} />

        <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
          Qui écrit ce site
        </h1>

        <p className="text-xl text-stone-700 mb-8 leading-relaxed">
          Je m&apos;appelle Willy Paul. Je suis traducteur indépendant depuis 2015 et je forme des traducteurs pour SFT Services, l&apos;organisme de formation de la Société française des traducteurs. Ce site rassemble ce que j&apos;aurais voulu trouver quand j&apos;ai commencé.
        </p>
      </div>

      <div className="prose max-w-none">
        <h2>Mon parcours</h2>
        <p>
          Je traduis vers le français, principalement pour des agences de traduction, avec deux spécialités : les jeux en ligne et la traduction orientée référencement (SEO). J&apos;ai aussi fait de la post-édition de traduction automatique une part normale de mon activité, ce qui m&apos;a obligé à apprendre à la chiffrer correctement.
        </p>
        <p>
          À côté de la traduction, je travaille sur le référencement de sites et j&apos;édite plusieurs sites, dont celui-ci, via{' '}
          <a href="https://www.timevo.io/" className="link-internal" target="_blank" rel="noopener">Timevo</a>, l&apos;agence que j&apos;ai cofondée.
        </p>

        <h2>Les formations que j&apos;anime chez SFT Services</h2>
        <p>
          Je ne vends pas de formation sur ce site. Celles que j&apos;anime sont proposées par SFT Services, à distance :
        </p>
        <ul>
          {formations.filter((f) => f.animee).map((f) => (
            <li key={f.id}>
              <a href={f.url} className="link-internal" target="_blank" rel="noopener">{f.titre}</a>{' '}
              — {f.resume}
            </li>
          ))}
        </ul>

        <h2>Comment les pages sont rédigées</h2>
        <ul>
          <li><strong>Les faits juridiques et administratifs sont sourcés</strong> : décrets, Code de commerce, sites officiels (impots.gouv.fr, service-public.fr, cours d&apos;appel). Les liens sont dans les pages.</li>
          <li><strong>Chaque page clé porte sa date de mise à jour.</strong> Les règles changent (procédure dématérialisée des experts judiciaires depuis 2026, facturation électronique…) : une page non datée sur ces sujets ne vaut pas grand-chose.</li>
          <li><strong>Les conseils viennent de la pratique</strong> : tarifs, post-édition, prospection, ce sont des sujets que je vis au quotidien et que j&apos;enseigne.</li>
        </ul>
        <h2>Par où commencer</h2>
        <p>
          Si vous découvrez le métier, commencez par{' '}
          <Link href="/se-former" className="link-internal">se former</Link>. Si vous êtes déjà installé,{' '}
          <Link href="/developper-son-activite" className="link-internal">développer son activité</Link>{' '}
          réunit les guides sur les tarifs, les clients et la gestion. Et pour les démarches précises :{' '}
          <Link href="/devenir-traducteur-assermente" className="link-internal">devenir traducteur assermenté</Link>{' '}
          et{' '}
          <Link href="/devenir-traducteur-sans-diplome" className="link-internal">devenir traducteur sans diplôme</Link>.
        </p>
      </div>
    </div>
  )
}
