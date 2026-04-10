import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { BlogPost } from './types'

const BLOG_DIR = path.join(process.cwd(), 'content', 'blog')

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(BLOG_DIR)) return []

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith('.mdx'))

  const posts = files.map((filename) => {
    const filePath = path.join(BLOG_DIR, filename)
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(fileContent)

    return {
      slug: data.slug || filename.replace('.mdx', ''),
      title: data.title || '',
      date: data.date || '',
      description: data.description || '',
      category: data.category || 'Conseils',
      tags: data.tags || [],
      author: data.author || 'Devenir Traducteur',
      content,
    }
  })

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  const posts = getAllPosts()
  return posts.find((p) => p.slug === slug)
}

export function getCategories(): string[] {
  const posts = getAllPosts()
  return Array.from(new Set(posts.map((p) => p.category)))
}

export function getRecentPosts(count: number = 3): BlogPost[] {
  return getAllPosts().slice(0, count)
}
