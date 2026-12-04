// Formations SFT Services mises en avant sur le site.
// animee = formation animée par Willy Paul (auteur du site).
// URLs vérifiées le 2026-12-04 (fiches des dernières sessions ; les dates à venir sont dans le catalogue) ; à revérifier si SFT Services refond son catalogue.

export type FormationId = 'mtpe' | 'visibilite' | 'linkedin' | 'seo' | 'eti'

export interface Formation {
  id: FormationId
  titre: string
  resume: string
  accroche: string
  format: string
  url: string
  animee: boolean
}

export const formations: Formation[] = [
  {
    id: 'mtpe',
    titre: 'Post-édition : identifier un projet rentable',
    resume: 'évaluer un projet de post-édition avec la méthode METIDOT et négocier son tarif.',
    accroche: 'Une demi-journée pour appliquer la méthode METIDOT à de vrais projets, calculer son taux horaire avant d’accepter et préparer ses arguments de négociation, avec les agences comme avec les clients directs.',
    format: 'À distance, 3 heures. Éligible à une prise en charge par le FIF PL.',
    url: 'https://sft-services.fr/formation/post-edition-identifier-un-projet-rentable-3/',
    animee: true,
  },
  {
    id: 'seo',
    titre: 'Traduction SEO : maîtrisez l’art d’être visible en ligne',
    resume: 'les bases du référencement utiles au traducteur, la recherche de mots-clés et le brief SEO.',
    accroche: 'Trois modules pour passer d’exécutant à consultant : intention de recherche, mots-clés dans la langue cible, métadonnées, brief SEO, avec des exercices sur de vraies pages de résultats.',
    format: 'À distance, 3 modules de 3 heures (le premier peut se suivre seul).',
    url: 'https://sft-services.fr/formation/traduction-seo-maitrisez-lart-detre-visible-en-ligne-2/',
    animee: true,
  },
  {
    id: 'visibilite',
    titre: 'Améliorer sa visibilité en ligne en tant que traducteur',
    resume: 'construire une présence en ligne qui attire des clients directs.',
    accroche: 'Site, profils professionnels, référencement de base : refaire sa vitrine en ligne et repartir avec une méthode pour être trouvé par des clients directs.',
    format: 'À distance, 3 heures.',
    url: 'https://sft-services.fr/formation/visibilite-en-ligne-traducteur/',
    animee: true,
  },
  {
    id: 'linkedin',
    titre: 'Améliorer sa visibilité en ligne sur LinkedIn',
    resume: 'un profil qui rassure et une méthode pour publier sans y passer ses soirées.',
    accroche: 'Construire un profil qui attire et rassure, comprendre comment LinkedIn diffuse les contenus, et publier régulièrement sans y passer ses soirées.',
    format: 'À distance, 3 heures.',
    url: 'https://sft-services.fr/formation/visibilite-linkedin-traducteur/',
    animee: true,
  },
  {
    id: 'eti',
    titre: 'Formations expert traducteur-interprète (ETI)',
    resume: 'postuler à l’inscription sur une liste de cour d’appel et exercer comme expert.',
    accroche: 'SFT Services programme des sessions pour les candidats à l’inscription sur une liste de cour d’appel : constitution du dossier, fondamentaux du métier d’expert, missions expertales. C’est une façon de justifier la formation à l’expertise demandée par le décret.',
    format: 'À distance, sessions d’environ 10 heures.',
    url: 'https://sft-services.fr/etiquette-produit/expert-traducteur-interprete/',
    animee: false,
  },
]

export const CATALOGUE_SFT = 'https://sft-services.fr/catalogue/'

export function getFormation(id: FormationId): Formation | undefined {
  return formations.find((f) => f.id === id)
}
