import type { Metadata } from 'next'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Breadcrumb from '@/components/Breadcrumb'
import FormationSFT from '@/components/FormationSFT'
import { getAllPosts, getPostBySlug } from '@/lib/blog'
import { canonical } from '@/lib/seo'

export function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({ slug: post.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPostBySlug(params.slug)
  if (!post) return { title: 'Article introuvable' }
  return {
    title: `${post.title} - Blog Devenir Traducteur`,
    description: post.description,
    alternates: canonical(`/blog/${post.slug}`),
  }
}

const mdxComponents = {
  FormationSFT,
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2 className="text-2xl font-display font-semibold text-stone-800 mt-10 mb-4" {...props} />
  ),
  h3: (props: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3 className="text-xl font-display font-semibold text-stone-800 mt-8 mb-3" {...props} />
  ),
  p: (props: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p className="text-stone-700 leading-7 mb-4" {...props} />
  ),
  ul: (props: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className="list-disc pl-6 mb-4 space-y-2 text-stone-700" {...props} />
  ),
  ol: (props: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className="list-decimal pl-6 mb-4 space-y-2 text-stone-700" {...props} />
  ),
  li: (props: React.HTMLAttributes<HTMLLIElement>) => (
    <li className="leading-7" {...props} />
  ),
  strong: (props: React.HTMLAttributes<HTMLElement>) => (
    <strong className="font-semibold text-stone-900" {...props} />
  ),
  blockquote: (props: React.HTMLAttributes<HTMLQuoteElement>) => (
    <blockquote className="border-l-2 border-stone-300 pl-5 my-6 text-stone-700" {...props} />
  ),
  a: (props: React.AnchorHTMLAttributes<HTMLAnchorElement>) => (
    <a className="link-internal" {...props} />
  ),
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    return (
      <div className="container-custom py-12 text-center">
        <h1 className="text-3xl font-semibold font-display text-stone-900 mb-4">Article introuvable</h1>
        <Link href="/blog" className="link-internal">
          Retour au blog
        </Link>
      </div>
    )
  }


  return (
    <div className="container-custom py-12">
      <div className="hero-section">
        <div className="mb-8">
          <Breadcrumb items={[
            { label: 'Accueil', href: '/' },
            { label: 'Blog', href: '/blog' },
            { label: post.title },
          ]} />
        </div>

        <div className="flex items-center gap-3 mb-4">
          <span className="text-sm text-stone-500">{post.category}</span>
          <span className="text-sm text-stone-400" aria-hidden="true">·</span>
          <time className="text-sm text-stone-500 chiffre" dateTime={post.date}>
            {new Date(post.date).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
          </time>
          {post.author === 'Willy Paul' && (
            <span className="text-sm text-stone-500">
              · par{' '}
              <Link href="/a-propos" className="font-medium text-stone-700 hover:text-primary-800 underline underline-offset-2 decoration-stone-300">
                Willy Paul
              </Link>
            </span>
          )}
        </div>

        <h1 className="text-3xl md:text-4xl font-semibold font-display text-stone-900 mb-6">
          {post.title}
        </h1>

        <p className="text-lg text-stone-600 leading-relaxed">
          {post.description}
        </p>
      </div>

      <article className="max-w-none">
        <MDXRemote source={post.content} components={mdxComponents} />
      </article>

      <div className="mt-12 pt-8 border-t border-stone-200">
        <Link href="/blog" className="link-internal">
          &larr; Retour au blog
        </Link>
      </div>
    </div>
  )
}
