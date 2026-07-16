import type { Metadata } from 'next'
import Link from 'next/link'
import BlogCard from '@/components/BlogCard'
import { getRecentPosts } from '@/lib/blog'
import { canonical } from '@/lib/seo'

// Le titre et la description viennent du layout : seule la canonical est propre à la home.
export const metadata: Metadata = {
  alternates: canonical('/'),
}

export default function Home() {
  const recentPosts = getRecentPosts(3)
  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="container-custom py-20 md:py-28">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-display text-stone-900 mb-6 leading-tight">
              Le guide pour devenir traducteur
            </h1>
            <p className="text-lg md:text-xl text-stone-600 mb-10 leading-relaxed">
              Votre ressource complète pour découvrir le métier de traducteur,
              vous former et développer votre activité professionnelle.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/se-former" className="btn text-center">
                Se former au métier
              </Link>
              <Link href="/developper-son-activite" className="inline-block px-6 py-3 bg-white text-primary-700 font-semibold rounded-xl border-2 border-primary-200 hover:border-primary-400 hover:bg-primary-50 transition-all text-center">
                Développer son activité
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-16">
        {/* Audience */}
        <div className="mb-20">
          <h2 className="text-3xl font-display font-semibold text-stone-900 mb-8 text-center">
            À qui s&apos;adresse ce site ?
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card border-t-4 border-primary-400">
              <h3 className="text-xl font-display font-semibold text-stone-900 mb-3">
                En reconversion
              </h3>
              <p className="text-stone-600 mb-0">
                Vous envisagez une nouvelle carrière dans la traduction ?
                Découvrez les parcours possibles et les compétences à développer.
              </p>
            </div>
            <div className="card border-t-4 border-secondary-400">
              <h3 className="text-xl font-display font-semibold text-stone-900 mb-3">
                Débutant dans le métier
              </h3>
              <p className="text-stone-600 mb-0">
                Vous démarrez votre activité de traduction ?
                Trouvez des repères concrets pour vous lancer sereinement.
              </p>
            </div>
            <div className="card border-t-4 border-primary-300">
              <h3 className="text-xl font-display font-semibold text-stone-900 mb-3">
                En développement
              </h3>
              <p className="text-stone-600 mb-0">
                Vous cherchez à mieux gagner votre vie en traduction ?
                Explorez les stratégies pour développer votre activité.
              </p>
            </div>
          </div>
        </div>

        {/* Two main sections */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 border-l-4 border-l-primary-400 hover:shadow-md transition-all">
            <h2 className="text-2xl font-display font-bold text-stone-900 mb-4">
              Se former
            </h2>
            <p className="text-stone-600 mb-6">
              Tout ce qu&apos;il faut savoir pour découvrir le métier de traducteur
              et acquérir les compétences nécessaires.
            </p>
            <ul className="space-y-2 mb-6 text-stone-600">
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">&#9679;</span> Découvrir le métier de traducteur</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">&#9679;</span> Formations possibles</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">&#9679;</span> Choisir sa spécialisation</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">&#9679;</span> Compétences clés à développer</li>
              <li className="flex items-start gap-2"><span className="text-primary-500 mt-1">&#9679;</span> Outils du traducteur</li>
            </ul>
            <Link href="/se-former" className="btn inline-block">
              Explorer cette section
            </Link>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-stone-100 p-8 border-l-4 border-l-secondary-400 hover:shadow-md transition-all">
            <h2 className="text-2xl font-display font-bold text-stone-900 mb-4">
              Développer son activité
            </h2>
            <p className="text-stone-600 mb-6">
              Les clés pour transformer votre passion en activité professionnelle viable.
            </p>
            <ul className="space-y-2 mb-6 text-stone-600">
              <li className="flex items-start gap-2"><span className="text-secondary-500 mt-1">&#9679;</span> Fixer ses tarifs</li>
              <li className="flex items-start gap-2"><span className="text-secondary-500 mt-1">&#9679;</span> Comprendre la rentabilité</li>
              <li className="flex items-start gap-2"><span className="text-secondary-500 mt-1">&#9679;</span> Trouver ses premiers clients</li>
              <li className="flex items-start gap-2"><span className="text-secondary-500 mt-1">&#9679;</span> Visibilité en ligne et réseaux</li>
              <li className="flex items-start gap-2"><span className="text-secondary-500 mt-1">&#9679;</span> Organisation et gestion du quotidien</li>
            </ul>
            <Link href="/developper-son-activite" className="inline-block px-6 py-3 bg-secondary-500 text-white font-semibold rounded-xl hover:bg-secondary-600 transition-colors shadow-sm hover:shadow-md">
              Explorer cette section
            </Link>
          </div>
        </div>

        {/* Ce que vous trouverez */}
        <div className="mb-20">
          <h2 className="text-3xl font-display font-semibold text-stone-900 mb-8 text-center">
            Ce que vous trouverez ici
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-stone-900 mb-3">
                Guides pratiques
              </h3>
              <p className="text-stone-600 mb-0">
                Des guides détaillés sur la formation, les compétences nécessaires
                et les outils du métier.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-secondary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-stone-900 mb-3">
                Conseils concrets
              </h3>
              <p className="text-stone-600 mb-0">
                Des conseils pratiques pour fixer vos tarifs, trouver des clients
                et gérer votre activité au quotidien.
              </p>
            </div>
            <div className="card text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-stone-900 mb-3">
                Articles de blog
              </h3>
              <p className="text-stone-600 mb-0">
                Des articles réguliers sur l&apos;actualité du métier, les tendances
                et les retours d&apos;expérience.
              </p>
            </div>
          </div>
        </div>

        {/* Derniers articles */}
        {recentPosts.length > 0 && (
          <div>
            <h2 className="text-3xl font-display font-semibold text-stone-900 mb-8 text-center">
              Derniers articles
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {recentPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
            <div className="text-center">
              <Link href="/blog" className="text-secondary-600 hover:text-secondary-700 font-medium">
                Voir tous les articles
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
