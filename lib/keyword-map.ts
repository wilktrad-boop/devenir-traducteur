export interface PageMetadata {
  slug: string
  silo: 'Développer son activité' | 'Se former'
  primaryKeyword: string
  secondaryKeywords: string[]
  title: string
  description: string
}

export const keywordMap: PageMetadata[] = [
  // SILO : Développer son activité
  {
    slug: '/tarif-traducteur',
    silo: 'Développer son activité',
    primaryKeyword: 'tarif traducteur',
    secondaryKeywords: [
      'fixer ses tarifs traduction',
      'tarif au mot traduction',
      'tarif horaire traducteur',
      'tarif minimum traducteur',
      'augmenter ses tarifs traduction',
      'tarifs agence vs client direct',
    ],
    title: 'Tarif traducteur : comment fixer ses tarifs de traduction',
    description: 'Guide complet pour fixer vos tarifs de traduction : tarif au mot, horaire, minimum. Conseils pour augmenter vos tarifs et différencier agences et clients directs.',
  },
  {
    slug: '/devis-traduction',
    silo: 'Développer son activité',
    primaryKeyword: 'devis traduction',
    secondaryKeywords: [
      'rédiger un devis de traduction',
      'traduction devis',
      'traduire devis',
      'exemple devis traduction',
      'modèle devis traduction',
      'clauses devis traduction',
      'devis traducteur freelance',
    ],
    title: 'Devis traduction : comment rédiger un devis professionnel',
    description: 'Apprenez à rédiger un devis de traduction professionnel avec les clauses essentielles. Modèles et exemples pour traducteurs freelances.',
  },
  {
    slug: '/temoignage-clients',
    silo: 'Développer son activité',
    primaryKeyword: 'témoignage clients',
    secondaryKeywords: [
      'obtenir des avis clients',
      'demander un témoignage client',
      'preuve sociale traducteur',
      'avis traducteur freelance',
      'comment demander un avis',
      'témoignage client exemple',
    ],
    title: 'Témoignage clients : comment obtenir des avis pour votre activité',
    description: 'Guide pour obtenir des témoignages clients et construire votre preuve sociale en tant que traducteur freelance. Exemples et méthodes efficaces.',
  },
  {
    slug: '/cv-traducteur',
    silo: 'Développer son activité',
    primaryKeyword: 'cv traducteur',
    secondaryKeywords: [
      'exemple cv traducteur',
      'cv traducteur freelance',
      'mettre en valeur ses spécialisations',
      'cv traducteur débutant',
      'compétences traducteur cv',
      'portfolio traducteur',
    ],
    title: 'CV traducteur : comment rédiger un CV efficace',
    description: 'Conseils pour rédiger un CV de traducteur qui met en valeur vos spécialisations et compétences. Exemples pour débutants et expérimentés.',
  },
  {
    slug: '/logo-traducteur',
    silo: 'Développer son activité',
    primaryKeyword: 'logo traducteur',
    secondaryKeywords: [
      'identité visuelle traducteur',
      'branding traducteur freelance',
      'charte graphique simple',
      'couleurs et typographies',
      'logo minimaliste',
      'créer un logo traducteur',
    ],
    title: 'Logo traducteur : créer une identité visuelle professionnelle',
    description: 'Guide pour créer un logo et une identité visuelle pour votre activité de traducteur freelance. Conseils sur les couleurs, typographies et branding.',
  },
  {
    slug: '/scammer-traduction',
    silo: 'Développer son activité',
    primaryKeyword: 'scammer traduction',
    secondaryKeywords: [
      'arnaques traduction',
      'arnaque traducteur freelance',
      'comment repérer une arnaque',
      'paiement traduction arnaque',
      'client frauduleux traduction',
      'sécuriser un projet de traduction',
    ],
    title: 'Scammer traduction : comment repérer et éviter les arnaques',
    description: 'Guide complet pour repérer les arnaques en traduction et sécuriser vos projets. Signaux d\'alerte et méthodes de protection pour traducteurs freelances.',
  },
  {
    slug: '/calcul-echeance-facture',
    silo: 'Développer son activité',
    primaryKeyword: 'calcul échéance facture',
    secondaryKeywords: [
      'date d\'échéance',
      'date d\'échéance facture',
      '30 jours fin de mois',
      'calcul 30 jours fin de mois',
      'calcul 45 jours fin de mois',
      '30 jours fin de mois le 15',
      '30 jours calendaires calcul',
    ],
    title: 'Calcul échéance facture : comprendre les délais de paiement',
    description: 'Calculer une échéance de facture : 30 jours, 30 ou 45 jours fin de mois (les deux méthodes admises), plafonds légaux et exemples sur 2027.',
  },
  {
    slug: '/cfe-traducteur-freelance',
    silo: 'Développer son activité',
    primaryKeyword: 'calcul de la cotisation foncière des entreprises',
    secondaryKeywords: [
      'CFE traducteur',
      'CFE auto-entrepreneur traduction',
      'cotisation foncière des entreprises quand payer',
      'montant CFE micro-entreprise',
      'exonération CFE',
      'anticiper charges traducteur',
    ],
    title: 'CFE traducteur freelance : comprendre et calculer la cotisation foncière',
    description: 'CFE d’un traducteur freelance en 2026 : échéance du 15 décembre, exonération l’année de création et sous 5 000 € de CA, base minimum à domicile.',
  },
  // SILO : Se former
  {
    slug: '/formation-traduction-en-ligne',
    silo: 'Se former',
    primaryKeyword: 'formation en traduction en ligne',
    secondaryKeywords: [
      'formation en ligne traduction',
      'se former à la traduction',
      'meilleure formation traduction',
      'formation traducteur débutant',
      'cours traduction à distance',
      'comment choisir une formation',
    ],
    title: 'Formation traduction en ligne : guide pour choisir votre parcours',
    description: 'Découvrez les meilleures formations en traduction en ligne. Conseils pour choisir votre parcours, comparer les offres et se former à distance.',
  },
  {
    slug: '/formation-traducteur-cned',
    silo: 'Se former',
    primaryKeyword: 'formation traducteur cned',
    secondaryKeywords: [
      'cned traduction avis',
      'cned traducteur',
      'formation traduction à distance cned',
      'alternatives cned traduction',
      'se former sans diplôme traduction',
      'parcours pour devenir traducteur',
    ],
    title: 'Formation traducteur CNED : ce qui existe vraiment',
    description: 'Le CNED ne forme pas au métier de traducteur. Ce qu’il propose (langues, CAPES, agrégation) et où suivre une vraie formation de traduction à distance.',
  },
  {
    slug: '/devenir-traducteur-sans-diplome',
    silo: 'Se former',
    primaryKeyword: 'devenir traducteur sans diplôme',
    secondaryKeywords: [
      'comment devenir traducteur sans diplôme',
      'devenir traducteur en ligne sans diplôme',
      'traducteur freelance sans diplôme',
      'être traducteur sans diplôme',
      'test pour devenir traducteur',
      'iso 17100 qualification traducteur',
      'devenir traducteur assermenté sans diplôme',
    ],
    title: 'Devenir traducteur sans diplôme : les deux voies reconnues',
    description: 'Aucun diplôme n\'est exigé pour traduire. La norme ISO 17100 suivie par les agences ouvre deux voies sans diplôme : lesquelles, et comment prouver ses compétences.',
  },
  {
    slug: '/devenir-traducteur-assermente',
    silo: 'Se former',
    primaryKeyword: 'devenir traducteur assermenté',
    secondaryKeywords: [
      'comment devenir traducteur assermenté',
      'devenir traducteur assermenté sans diplôme',
      'formation traducteur assermenté',
      'devenir traducteur assermenté cour d\'appel',
      'expert traducteur-interprète',
      'assermentation traducteur',
      'dossier traducteur assermenté',
      'devenir interprète assermenté',
    ],
    title: 'Devenir traducteur assermenté : la procédure complète 2027',
    description: 'Campagne 2027 : dossier en ligne avant le 1er mars, tribunal du siège de la cour d’appel, pièces, formation obligatoire, serment et tarifs des missions.',
  },
  {
    slug: '/devenir-interprete-judiciaire',
    silo: 'Se former',
    primaryKeyword: 'interprète judiciaire',
    secondaryKeywords: [
      'devenir interprète pour la police',
      'devenir interprète judiciaire',
      'interprète police judiciaire',
      'traducteur judiciaire',
      'interprète garde à vue',
      'liste CESEDA interprète',
    ],
    title: 'Devenir interprète judiciaire ou pour la police : les 3 voies',
    description: 'Interprète pour la police, la gendarmerie ou les tribunaux : liste de la cour d’appel, liste du procureur, réquisition hors liste, conditions et tarifs horaires.',
  },
  {
    slug: '/traduire-conditions-generales-de-vente',
    silo: 'Se former',
    primaryKeyword: 'traduire des conditions générales de vente',
    secondaryKeywords: [
      'traduction CGV',
      'traduire des conditions générales',
      'spécialisation traduction juridique',
      'risques traduction juridique',
      'process traduction CGV',
      'cohérence terminologique juridique',
    ],
    title: 'Traduire des conditions générales de vente : guide pratique',
    description: 'Guide complet pour traduire des CGV (conditions générales de vente). Processus, risques, cohérence terminologique et spécialisation en traduction juridique.',
  },
  // PAGES HUB
  {
    slug: '/developper-son-activite',
    silo: 'Développer son activité',
    primaryKeyword: 'développer son activité de traducteur',
    secondaryKeywords: [
      'développer activité traducteur freelance',
      'trouver des clients traduction',
      'prospection traducteur',
      'tarifs devis facturation traducteur',
    ],
    title: 'Développer son activité de traducteur : guide complet',
    description: 'Guide complet pour développer votre activité de traducteur freelance : tarifs, devis, facturation, trouver des clients, visibilité en ligne et gestion.',
  },
  {
    slug: '/se-former',
    silo: 'Se former',
    primaryKeyword: 'se former à la traduction',
    secondaryKeywords: [
      'formation traduction',
      'formation traduction en ligne',
      'devenir traducteur',
      'parcours traducteur',
    ],
    title: 'Se former à la traduction : parcours et formations',
    description: 'Guide complet pour se former au métier de traducteur : formations en ligne, parcours universitaires, spécialisations et compétences clés à acquérir.',
  },
]

export function getPageMetadata(slug: string): PageMetadata | undefined {
  return keywordMap.find(page => page.slug === slug)
}

export function getPagesBySilo(silo: 'Développer son activité' | 'Se former'): PageMetadata[] {
  return keywordMap.filter(page => page.silo === silo)
}


