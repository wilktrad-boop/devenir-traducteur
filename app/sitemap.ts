import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'
import { SITE_URL, canonical } from '@/lib/seo'

// Le site tourne avec trailingSlash: true : toute URL sans slash final répond en 308.
// On passe donc chaque entrée par canonical() pour ne déclarer que des URLs finales.
const url = (path: string) => canonical(path).canonical

// Dates de dernière modification réelle du contenu (et non la date du build,
// que Google finit par ignorer). Mettre à jour la date d'une page quand on la modifie.
const DEFAULT_UPDATED = '2026-07-16'
const UPDATED: Record<string, string> = {
  '/': '2026-12-04',
  '/se-former': '2026-12-04',
  '/a-propos': '2026-12-04',
  '/blog': '2026-12-04',
  '/calcul-echeance-facture': '2026-12-04',
  '/cfe-traducteur-freelance': '2026-12-04',
  '/developper-son-activite/fixer-ses-tarifs': '2026-12-04',
  '/developper-son-activite/organisation-gestion': '2026-12-04',
  '/developper-son-activite/rentabilite': '2026-12-04',
  '/developper-son-activite/trouver-clients': '2026-12-04',
  '/developper-son-activite/visibilite-en-ligne': '2026-12-04',
  '/devenir-traducteur-assermente': '2026-12-04',
  '/devenir-interprete-judiciaire': '2026-12-04',
  '/devenir-traducteur-sans-diplome': '2026-12-04',
  '/devis-traduction': '2026-12-04',
  '/formation-traducteur-cned': '2026-12-04',
  '/formation-traduction-en-ligne': '2026-12-04',
  '/scammer-traduction': '2026-12-04',
  '/se-former/choisir-specialisation': '2026-12-04',
  '/se-former/outils-traducteur': '2026-12-04',
  '/tarif-traducteur': '2026-12-04',
}
const d = (path: string) => new Date(UPDATED[path] ?? DEFAULT_UPDATED)

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getAllPosts().map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    { url: `${SITE_URL}/`, lastModified: d('/'), changeFrequency: 'weekly', priority: 1.0 },

    // Hubs
    { url: url('/se-former'), lastModified: d('/se-former'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/developper-son-activite'), lastModified: d('/developper-son-activite'), changeFrequency: 'monthly', priority: 0.9 },

    // À propos
    { url: url('/a-propos'), lastModified: d('/a-propos'), changeFrequency: 'yearly', priority: 0.5 },

    // Blog
    { url: url('/blog'), lastModified: d('/blog'), changeFrequency: 'weekly', priority: 0.8 },
    ...blogPosts,

    // Se former — sous-pages
    { url: url('/se-former/decouvrir-le-metier'), lastModified: d('/se-former/decouvrir-le-metier'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/formations-possibles'), lastModified: d('/se-former/formations-possibles'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/choisir-specialisation'), lastModified: d('/se-former/choisir-specialisation'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/competences-cles'), lastModified: d('/se-former/competences-cles'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/outils-traducteur'), lastModified: d('/se-former/outils-traducteur'), changeFrequency: 'monthly', priority: 0.8 },

    // Se former — pages racine rattachées
    { url: url('/formation-traduction-en-ligne'), lastModified: d('/formation-traduction-en-ligne'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/formation-traducteur-cned'), lastModified: d('/formation-traducteur-cned'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/devenir-traducteur-assermente'), lastModified: d('/devenir-traducteur-assermente'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/devenir-interprete-judiciaire'), lastModified: d('/devenir-interprete-judiciaire'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/devenir-traducteur-sans-diplome'), lastModified: d('/devenir-traducteur-sans-diplome'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/traduire-conditions-generales-de-vente'), lastModified: d('/traduire-conditions-generales-de-vente'), changeFrequency: 'monthly', priority: 0.7 },

    // Développer son activité — sous-pages
    { url: url('/developper-son-activite/fixer-ses-tarifs'), lastModified: d('/developper-son-activite/fixer-ses-tarifs'), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/developper-son-activite/rentabilite'), lastModified: d('/developper-son-activite/rentabilite'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/developper-son-activite/trouver-clients'), lastModified: d('/developper-son-activite/trouver-clients'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/developper-son-activite/visibilite-en-ligne'), lastModified: d('/developper-son-activite/visibilite-en-ligne'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/developper-son-activite/organisation-gestion'), lastModified: d('/developper-son-activite/organisation-gestion'), changeFrequency: 'monthly', priority: 0.7 },

    // Développer son activité — pages racine rattachées
    { url: url('/tarif-traducteur'), lastModified: d('/tarif-traducteur'), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/devis-traduction'), lastModified: d('/devis-traduction'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/cv-traducteur'), lastModified: d('/cv-traducteur'), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/logo-traducteur'), lastModified: d('/logo-traducteur'), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/temoignage-clients'), lastModified: d('/temoignage-clients'), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/scammer-traduction'), lastModified: d('/scammer-traduction'), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/calcul-echeance-facture'), lastModified: d('/calcul-echeance-facture'), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/cfe-traducteur-freelance'), lastModified: d('/cfe-traducteur-freelance'), changeFrequency: 'monthly', priority: 0.7 },
  ]
}
