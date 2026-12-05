import Link from 'next/link'
import type { BlogPost } from '@/lib/types'

export default function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="card group flex flex-col no-underline">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm text-stone-500">{post.category}</span>
        <span className="text-sm text-stone-400" aria-hidden="true">·</span>
        <time className="text-sm text-stone-500 chiffre" dateTime={post.date}>
          {new Date(post.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
        </time>
      </div>
      <h2 className="text-xl font-display font-semibold text-stone-900 mt-0 mb-2 group-hover:text-primary-800 transition-colors">
        {post.title}
      </h2>
      <p className="text-stone-600 text-sm mb-0 leading-relaxed">
        {post.description}
      </p>
    </Link>
  )
}
