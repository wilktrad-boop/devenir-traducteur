import Link from 'next/link'

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-primary-50 to-white">
      <div className="container-custom py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Devenir Traducteur
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-8">
            Votre ressource complète pour découvrir le métier de traducteur, 
            vous former et développer votre activité professionnelle.
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
            À qui s'adresse ce site ?
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                En reconversion
              </h3>
              <p className="text-gray-700">
                Vous envisagez une nouvelle carrière dans la traduction ? 
                Découvrez les parcours possibles et les compétences à développer.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Débutant dans le métier
              </h3>
              <p className="text-gray-700">
                Vous démarrez votre activité de traduction ? 
                Trouvez des repères concrets pour vous lancer sereinement.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                En développement
              </h3>
              <p className="text-gray-700">
                Vous cherchez à mieux gagner votre vie en traduction ? 
                Explorez les stratégies pour développer votre activité.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-semibold text-gray-900 mb-6 text-center">
            Ce que vous trouverez ici
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                📚 Guides pratiques
              </h3>
              <p className="text-gray-700 mb-4">
                Des guides détaillés sur la formation, les compétences nécessaires, 
                les outils du métier et bien plus encore.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                💡 Conseils concrets
              </h3>
              <p className="text-gray-700 mb-4">
                Des conseils pratiques pour fixer vos tarifs, trouver des clients, 
                gérer votre activité au quotidien.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                👥 Portraits inspirants
              </h3>
              <p className="text-gray-700 mb-4">
                Découvrez les parcours de traductrices et traducteurs qui partagent 
                leur expérience et leurs conseils.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-primary-500">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Se former
            </h2>
            <p className="text-gray-700 mb-6">
              Tout ce qu'il faut savoir pour découvrir le métier de traducteur 
              et acquérir les compétences nécessaires. De la découverte du métier 
              aux formations possibles, en passant par le choix de votre spécialisation.
            </p>
            <ul className="space-y-2 mb-6 text-gray-700">
              <li>• Découvrir le métier de traducteur</li>
              <li>• Formations possibles (université, écoles, auto-formation)</li>
              <li>• Choisir sa spécialisation</li>
              <li>• Compétences clés à développer</li>
              <li>• Outils du traducteur</li>
            </ul>
            <Link
              href="/se-former"
              className="btn inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Explorer cette section →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 border-l-4 border-primary-500">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Développer son activité
            </h2>
            <p className="text-gray-700 mb-6">
              Les clés pour transformer votre passion en activité professionnelle viable. 
              Apprenez à fixer vos tarifs, trouver des clients, gérer votre visibilité 
              en ligne et organiser votre quotidien.
            </p>
            <ul className="space-y-2 mb-6 text-gray-700">
              <li>• Fixer ses tarifs (au mot, à l'heure, forfait)</li>
              <li>• Comprendre la rentabilité</li>
              <li>• Trouver ses premiers clients</li>
              <li>• Visibilité en ligne et réseaux</li>
              <li>• Organisation et gestion du quotidien</li>
            </ul>
            <Link
              href="/developper-son-activite"
              className="btn inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
            >
              Explorer cette section →
            </Link>
          </div>
        </div>

        <div className="text-center bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Portraits de traducteurs
          </h2>
          <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
            Découvrez les parcours inspirants de traductrices et traducteurs professionnels. 
            Leurs expériences, leurs conseils et leurs astuces pour réussir dans le métier.
          </p>
          <Link
            href="/portraits"
            className="btn inline-block bg-primary-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Découvrir les portraits →
          </Link>
        </div>
      </div>
    </div>
  )
}




