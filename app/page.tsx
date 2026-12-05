import type { Metadata } from 'next'
import Link from 'next/link'
import BlogCard from '@/components/BlogCard'
import { getRecentPosts } from '@/lib/blog'
import { canonical } from '@/lib/seo'

// Le titre et la description viennent du layout : seule la canonical est propre à la home.
export const metadata: Metadata = {
  alternates: canonical('/'),
}

const seFormer = [
  { href: '/se-former/decouvrir-le-metier', label: 'Découvrir le métier de traducteur' },
  { href: '/se-former/formations-possibles', label: 'Formations possibles' },
  { href: '/se-former/choisir-specialisation', label: 'Choisir sa spécialisation' },
  { href: '/se-former/competences-cles', label: 'Compétences clés à développer' },
  { href: '/se-former/outils-traducteur', label: 'Outils du traducteur' },
]

const developper = [
  { href: '/developper-son-activite/fixer-ses-tarifs', label: 'Fixer ses tarifs' },
  { href: '/developper-son-activite/rentabilite', label: 'Comprendre la rentabilité' },
  { href: '/developper-son-activite/trouver-clients', label: 'Trouver ses premiers clients' },
  { href: '/developper-son-activite/visibilite-en-ligne', label: 'Visibilité en ligne et réseaux' },
  { href: '/developper-son-activite/organisation-gestion', label: 'Organisation et gestion du quotidien' },
]

// Repères chiffrés tirés des guides eux-mêmes (dates et montants en mono : la signature du site).
const reperes = [
  { href: '/devenir-traducteur-assermente', label: 'Devenir traducteur assermenté', repere: 'dossier avant le 28/02/2027' },
  { href: '/tarif-traducteur', label: 'Tarif traducteur', repere: '0,08 à 0,15 € / mot' },
  { href: '/cfe-traducteur-freelance', label: 'CFE du traducteur freelance', repere: 'échéance le 15/12' },
  { href: '/calcul-echeance-facture', label: 'Calcul de l’échéance d’une facture', repere: '60 jours maximum' },
  { href: '/devenir-interprete-judiciaire', label: 'Devenir interprète judiciaire', repere: '3 voies d’accès' },
]

const audiences = [
  {
    titre: 'En reconversion',
    texte: 'Vous envisagez une nouvelle carrière dans la traduction ? Découvrez les parcours possibles et les compétences à développer.',
  },
  {
    titre: 'Débutant dans le métier',
    texte: 'Vous démarrez votre activité de traduction ? Trouvez des repères concrets pour vous lancer sereinement.',
  },
  {
    titre: 'En développement',
    texte: 'Vous cherchez à mieux gagner votre vie en traduction ? Explorez les stratégies pour développer votre activité.',
  },
]

// Extrait de relecture : le métier montré plutôt que décrit.
function EpreuveRelue() {
  return (
    <figure className="rounded-2xl border border-stone-900/[0.08] bg-white p-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)]">
      <div className="flex items-center justify-between pb-4 mb-5 border-b border-stone-900/[0.06]">
        <span className="chiffre text-xs text-stone-500">Relecture · EN → FR</span>
        <span className="chiffre text-xs text-stone-500">contrat.docx</span>
      </div>

      <div className="space-y-6">
        <div>
          <p className="chiffre text-xs text-stone-500 mb-1">Segment 14</p>
          <p className="text-[15px] leading-6 text-stone-500 mb-2">
            The contract will be effective on March 1.
          </p>
          <p className="text-[15px] leading-6 text-stone-900 mb-3">
            Le contrat sera{' '}
            <del className="text-stone-400 decoration-red-700/70">effectif</del>{' '}
            <ins className="no-underline text-primary-800 font-medium">en vigueur</ins>{' '}
            le 1er mars.
          </p>
          <p className="text-[13px] leading-5 text-stone-600 border-l-2 border-primary-700 pl-3 mb-0">
            « Effective » n&apos;est pas « effectif » : faux ami. Un contrat entre en vigueur.
          </p>
        </div>

        <div className="pt-5 border-t border-stone-900/[0.06]">
          <div className="flex items-center justify-between mb-1">
            <p className="chiffre text-xs text-stone-500 mb-0">Segment 15</p>
            <span className="chiffre text-xs text-stone-500 inline-flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7.5" />
              </svg>
              validé
            </span>
          </div>
          <p className="text-[15px] leading-6 text-stone-500 mb-2">
            Payment is due within 30 days of the invoice date.
          </p>
          <p className="text-[15px] leading-6 text-stone-900 mb-0">
            Le paiement est exigible à 30 jours date de facture.
          </p>
        </div>
      </div>
      <figcaption className="sr-only">Exemple de relecture d&apos;une traduction anglais-français, avec une correction de faux ami.</figcaption>
    </figure>
  )
}

function ListeLiens({ items }: { items: { href: string; label: string }[] }) {
  return (
    <ul className="divide-y divide-stone-900/[0.06] border-y border-stone-900/[0.06] mb-6">
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="flex items-center justify-between py-3 text-stone-700 hover:text-stone-900 group">
            {item.label}
            <span className="text-stone-400 group-hover:text-primary-800 transition-colors" aria-hidden="true">→</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function Home() {
  const recentPosts = getRecentPosts(3)
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-stone-900/[0.06]">
        <div className="container-custom py-16 md:py-24">
          <div className="grid md:grid-cols-[1.05fr_1fr] gap-12 md:gap-10 items-center">
            <div>
              <h1 className="text-4xl md:text-[44px] font-semibold font-display text-stone-900 leading-[1.08] tracking-[-0.02em] mb-6">
                Le guide pour devenir traducteur, écrit par un traducteur
              </h1>
              <p className="text-lg text-stone-600 leading-8 mb-8 max-w-xl">
                Se former, obtenir l&apos;assermentation, fixer ses tarifs, payer sa CFE : des guides tenus à jour par{' '}
                <Link href="/a-propos" className="link-internal">Willy Paul</Link>, traducteur depuis 2015 et formateur pour SFT Services.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/se-former" className="btn whitespace-nowrap">
                  Se former au métier
                </Link>
                <Link href="/developper-son-activite" className="btn-secondary whitespace-nowrap">
                  Développer son activité
                </Link>
              </div>
            </div>
            <EpreuveRelue />
          </div>
        </div>
      </section>

      <div className="container-custom py-16 md:py-20">
        {/* Audience */}
        <section className="mb-20">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mt-0 mb-8">
            À qui s&apos;adresse ce site
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {audiences.map((a) => (
              <div key={a.titre} className="border-t border-stone-900/15 pt-4">
                <h3 className="text-lg font-display font-semibold text-stone-900 mt-0 mb-2">{a.titre}</h3>
                <p className="text-stone-600 text-[15px] leading-7 mb-0">{a.texte}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Deux grandes sections */}
        <section className="grid md:grid-cols-2 gap-6 mb-20">
          <div className="rounded-2xl border border-stone-900/[0.08] bg-white p-6 md:p-8">
            <h2 className="text-2xl font-display font-semibold text-stone-900 mt-0 mb-3">Se former</h2>
            <p className="text-stone-600 mb-6">
              Tout ce qu&apos;il faut savoir pour découvrir le métier de traducteur et acquérir les compétences nécessaires.
            </p>
            <ListeLiens items={seFormer} />
            <Link href="/se-former" className="link-internal text-[15px]">
              Toute la section Se former
            </Link>
          </div>

          <div className="rounded-2xl border border-stone-900/[0.08] bg-white p-6 md:p-8">
            <h2 className="text-2xl font-display font-semibold text-stone-900 mt-0 mb-3">Développer son activité</h2>
            <p className="text-stone-600 mb-6">
              Les clés pour transformer votre passion en activité professionnelle viable.
            </p>
            <ListeLiens items={developper} />
            <Link href="/developper-son-activite" className="link-internal text-[15px]">
              Toute la section Développer son activité
            </Link>
          </div>
        </section>

        {/* Repères pratiques (remplace l'ancien bloc « Ce que vous trouverez ici ») */}
        <section className="mb-20">
          <h2 className="text-2xl font-display font-semibold text-stone-900 mt-0 mb-2">Les repères à connaître</h2>
          <p className="text-stone-600 mb-6">Les dates, montants et règles que l&apos;on cherche le plus souvent, chacun détaillé dans son guide.</p>
          <ul className="border-t border-stone-900/15">
            {reperes.map((r) => (
              <li key={r.href} className="border-b border-stone-900/[0.08]">
                <Link href={r.href} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 py-4 group">
                  <span className="font-display text-lg text-stone-900 group-hover:text-primary-800 transition-colors">{r.label}</span>
                  <span className="chiffre text-sm text-stone-500">{r.repere}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Derniers articles */}
        {recentPosts.length > 0 && (
          <section>
            <div className="flex items-baseline justify-between mb-6">
              <h2 className="text-2xl font-display font-semibold text-stone-900 mt-0 mb-0">Derniers articles</h2>
              <Link href="/blog" className="link-internal text-[15px]">
                Tous les articles
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
