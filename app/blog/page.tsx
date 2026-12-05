import type { Metadata } from 'next'
import Breadcrumb from '@/components/Breadcrumb'
import BlogCard from '@/components/BlogCard'
import { getAllPosts } from '@/lib/blog'
import { canonical } from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Blog - Devenir Traducteur',
  description: 'Articles, conseils et actualités sur le métier de traducteur. Formation, business, outils et retours d\'expérience.',
  alternates: canonical('/blog'),
}

export default function BlogPage() {
  const posts = getAllPosts()

  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Blog' },
          ]} />
        </div>

        <h1 className="text-4xl font-semibold font-display text-stone-900 mb-6">
          Blog
        </h1>

        <p className="text-xl text-stone-600 mb-8 leading-relaxed">
          Articles, conseils et retours d&apos;expérience sur le métier de traducteur.
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-6">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-white rounded-2xl border border-stone-100">
          <p className="text-stone-500 text-lg">Les premiers articles arrivent bientôt !</p>
        </div>
      )}
    </div>
  )
}
