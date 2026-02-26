import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Portraits de traducteurs professionnels',
  description: 'Découvrez les parcours de traductrices et traducteurs professionnels. Conseils, expériences et astuces pour réussir dans le métier de la traduction.',
}

export default function Portraits() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Portraits de traducteurs</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Portraits de traducteurs
        </h1>

        <div className="prose max-w-none mb-12">
          <p className="text-xl text-gray-700 mb-8 leading-relaxed">
            Découvrez les parcours inspirants de traductrices et traducteurs professionnels.
            Leurs expériences, leurs conseils et leurs astuces pour réussir dans le métier.
            Chaque portrait vous offre un aperçu concret de ce que signifie être traducteur
            aujourd'hui.
          </p>

          <p>
            Ces portraits vous permettront de comprendre les différents parcours possibles,
            de la formation au développement de l'activité, et de découvrir comment chaque
            professionnel a construit sa carrière. Vous y trouverez des conseils pratiques,
            des retours d'expérience et des perspectives variées sur le métier.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-12">
        <Link href="/portraits/marie-dubois" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Marie Dubois
          </h2>
          <p className="text-gray-600 mb-2">
            Traductrice technique français-anglais
          </p>
          <p className="text-gray-700">
            Après une reconversion depuis l'ingénierie, Marie s'est spécialisée dans la traduction 
            technique. Elle partage son parcours et ses conseils pour se lancer en traduction 
            technique.
          </p>
        </Link>

        <Link href="/portraits/pierre-martin" className="card group">
          <h2 className="text-2xl font-semibold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors">
            Pierre Martin
          </h2>
          <p className="text-gray-600 mb-2">
            Traducteur juridique anglais-français
          </p>
          <p className="text-gray-700">
            Formé en droit et en traduction, Pierre a développé une expertise en traduction juridique. 
            Il explique comment il a construit sa clientèle et gère son activité.
          </p>
        </Link>
      </div>

      <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-500">
        <h2 className="text-xl font-semibold text-gray-900 mb-3">
          Envie d'approfondir ?
        </h2>
        <p className="text-gray-700 mb-4">
          Ces portraits sont étroitement liés à nos deux sections principales. Pour découvrir comment
          ces traducteurs se sont formés, consultez notre rubrique
          {' '}<Link href="/se-former" className="link-internal">Se former</Link>. Pour comprendre
          comment ils ont développé leur activité, explorez notre rubrique
          {' '}<Link href="/developper-son-activite" className="link-internal">Développer son activité</Link>.
        </p>
      </div>
    </div>
  )
}




