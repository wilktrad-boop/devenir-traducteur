import Link from 'next/link'
import type { BlogPost } from '@/lib/types'

const categoryColors: Record<string, string> = {
  'Formation': 'bg-secondary-100 text-secondary-700',
  'Business': 'bg-primary-100 text-primary-700',
  'Outils': 'bg-blue-100 text-blue-700',
  'Juridique': 'bg-purple-100 text-purple-700',
  'Conseils': 'bg-stone-100 text-stone-700',
}

export default function BlogCard({ post }: { post: BlogPost }) {
  const colorClass = categoryColors[post.category] || categoryColors['Conseils']

  return (
    <Link href={`/blog/${post.slug}`} className="card group block">
      <div className="flex items-center gap-3 mb-3">
        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${colorClass}`}>
          {post.category}
        </span>
        <time className="text-sm text-stone-400" dateTime={post.date}>
          {new Date(post.date).toLocaleDateString('fr-FR', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </time>
      </div>
      <h2 className="text-xl font-display font-semibold text-stone-900 mb-2 group-hover:text-primary-600 transition-colors">
        {post.title}
      </h2>
      <p className="text-stone-600 text-sm mb-0 leading-relaxed">
        {post.description}
      </p>
    </Link>
  )
}
