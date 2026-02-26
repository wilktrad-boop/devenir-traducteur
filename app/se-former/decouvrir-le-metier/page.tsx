import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Découvrir le métier de traducteur : réalités et débouchés',
  description: "Qu'est-ce qu'un traducteur professionnel ? Types de traduction, réalités du métier et débouchés. Guide pour comprendre ce que signifie être traducteur aujourd'hui.",
}

export default function DecouvrirLeMetier() {
  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <nav className="text-sm text-gray-600 mb-4">
            <Link href="/" className="hover:text-primary-600">Accueil</Link>
            <span className="mx-2">/</span>
            <Link href="/se-former" className="hover:text-primary-600">Se former</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Découvrir le métier</span>
          </nav>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">
          Découvrir le métier de traducteur
        </h1>

        <p className="text-xl text-gray-700 mb-8 leading-relaxed">
          Le traducteur professionnel est un médiateur linguistique et culturel qui transmet
          un message d'une langue à une autre, en préservant son sens, son ton et son intention.
          Bien plus qu'une simple transposition de mots, la traduction est un art qui exige
          rigueur, créativité et expertise.
        </p>
      </div>

      <div className="prose max-w-none">

        <h2>Qu'est-ce qu'un traducteur professionnel ?</h2>
        <p>
          Un traducteur professionnel maîtrise parfaitement au moins deux langues : sa langue 
          maternelle (langue cible) et une ou plusieurs langues sources. Il possède une excellente 
          culture générale et une spécialisation dans un ou plusieurs domaines (technique, juridique, 
          médical, marketing, etc.).
        </p>
        <p>
          Contrairement à une idée reçue, le traducteur ne traduit pas uniquement vers sa langue 
          maternelle. Cependant, la plupart des professionnels se spécialisent dans la traduction 
          vers leur langue maternelle, car c'est là qu'ils maîtrisent le mieux les nuances, 
          les registres et les subtilités culturelles.
        </p>

        <h2>Les différents types de traduction</h2>
        <p>
          Le métier de traducteur recouvre plusieurs spécialités :
        </p>
        <ul>
          <li><strong>Traduction technique</strong> : manuels, notices, documentation industrielle</li>
          <li><strong>Traduction juridique</strong> : contrats, actes notariés, documents légaux</li>
          <li><strong>Traduction médicale</strong> : dossiers médicaux, études cliniques, notices pharmaceutiques</li>
          <li><strong>Traduction marketing</strong> : publicités, sites web, contenus promotionnels</li>
          <li><strong>Traduction littéraire</strong> : romans, essais, poésie</li>
          <li><strong>Traduction audiovisuelle</strong> : sous-titrage, doublage</li>
        </ul>

        <h2>Les réalités du métier</h2>
        <p>
          La traduction professionnelle est un métier exigeant qui demande :
        </p>
        <ul>
          <li>Une excellente maîtrise linguistique dans les langues de travail</li>
          <li>Des compétences rédactionnelles irréprochables</li>
          <li>Une capacité à rechercher et vérifier des informations</li>
          <li>Une rigueur et une attention aux détails</li>
          <li>Une bonne organisation et gestion du temps</li>
          <li>Une curiosité constante pour se former et se tenir à jour</li>
        </ul>

        <h2>Les débouchés professionnels</h2>
        <p>
          Les traducteurs professionnels peuvent exercer en tant que :
        </p>
        <ul>
          <li><strong>Traducteur indépendant (freelance)</strong> : la majorité des traducteurs travaillent 
          en indépendant, pour des agences ou des clients directs</li>
          <li><strong>Traducteur salarié</strong> : dans des entreprises, institutions ou agences de traduction</li>
          <li><strong>Traducteur interne</strong> : au sein d'une entreprise pour ses besoins internationaux</li>
        </ul>
        <p>
          Pour en savoir plus sur les parcours de formation possibles, consultez notre page sur
          les <Link href="/se-former/formations-possibles" className="link-internal">formations possibles</Link>.
          Si vous souhaitez découvrir comment développer votre activité, explorez notre rubrique
          {' '}<Link href="/developper-son-activite" className="link-internal">Développer son activité</Link>.
        </p>
      </div>
    </div>
  )
}




