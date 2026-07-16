import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'
import { SITE_URL, canonical } from '@/lib/seo'

// Le site tourne avec trailingSlash: true : toute URL sans slash final répond en 308.
// On passe donc chaque entrée par canonical() pour ne déclarer que des URLs finales.
const url = (path: string) => canonical(path).canonical

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getAllPosts().map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    { url: `${SITE_URL}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },

    // Hubs
    { url: url('/se-former'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/developper-son-activite'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },

    // Blog
    { url: url('/blog'), lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...blogPosts,

    // Se former — sous-pages
    { url: url('/se-former/decouvrir-le-metier'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/formations-possibles'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/choisir-specialisation'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/competences-cles'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/se-former/outils-traducteur'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },

    // Se former — pages racine rattachées
    { url: url('/formation-traduction-en-ligne'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/formation-traducteur-cned'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/devenir-traducteur-assermente'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/devenir-traducteur-sans-diplome'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/traduire-conditions-generales-de-vente'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },

    // Développer son activité — sous-pages
    { url: url('/developper-son-activite/fixer-ses-tarifs'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/developper-son-activite/rentabilite'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/developper-son-activite/trouver-clients'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/developper-son-activite/visibilite-en-ligne'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/developper-son-activite/organisation-gestion'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },

    // Développer son activité — pages racine rattachées
    { url: url('/tarif-traducteur'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: url('/devis-traduction'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/cv-traducteur'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: url('/logo-traducteur'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/temoignage-clients'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/scammer-traduction'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/calcul-echeance-facture'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: url('/cfe-traducteur-freelance'), lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ]
}
