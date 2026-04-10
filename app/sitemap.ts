import { MetadataRoute } from 'next'
import { getAllPosts } from '@/lib/blog'

const baseUrl = 'https://devenir-traducteur.fr'

export default function sitemap(): MetadataRoute.Sitemap {
  const blogPosts = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'weekly', priority: 1.0 },

    // Hubs
    { url: `${baseUrl}/se-former`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/developper-son-activite`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },

    // Blog
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.8 },
    ...blogPosts,

    // Se former — sous-pages
    { url: `${baseUrl}/se-former/decouvrir-le-metier`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/se-former/formations-possibles`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/se-former/choisir-specialisation`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/se-former/competences-cles`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/se-former/outils-traducteur`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },

    // Se former — pages racine rattachées
    { url: `${baseUrl}/formation-traduction-en-ligne`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/formation-traducteur-cned`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/traduire-conditions-generales-de-vente`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },

    // Développer son activité — sous-pages
    { url: `${baseUrl}/developper-son-activite/fixer-ses-tarifs`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/developper-son-activite/rentabilite`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/developper-son-activite/trouver-clients`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/developper-son-activite/visibilite-en-ligne`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/developper-son-activite/organisation-gestion`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },

    // Développer son activité — pages racine rattachées
    { url: `${baseUrl}/tarif-traducteur`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 },
    { url: `${baseUrl}/devis-traduction`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/cv-traducteur`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/logo-traducteur`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/temoignage-clients`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/scammer-traduction`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/calcul-echeance-facture`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/cfe-traducteur-freelance`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ]
}
