'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArticleGrid, Empty, textLink } from './Editorial'
import { articles, topicName } from '@/data/articles'

export default function ArticleSearch() {
  const query = (useSearchParams().get('q') ?? '').trim().slice(0, 120)
  const words = query.toLowerCase().split(/\s+/)
  const matching = query ? articles.filter(a => {
    const text = [a.title, a.description, topicName(a.topic), ...(a.sections?.flatMap(s => [s.heading, ...s.paragraphs, ...(s.subsections?.flatMap(sub => [sub.heading, ...sub.paragraphs]) ?? [])]) ?? [])].join(' ').toLowerCase()
    return words.every(word => text.includes(word))
  }) : articles
  return <>
    {query && <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4">
      <p role="status" className="min-w-0 break-all text-muted">{matching.length} {matching.length === 1 ? 'result' : 'results'} for “{query}”</p>
      <Link className={textLink} href="/blog">Clear search</Link>
    </div>}
    {matching.length ? <ArticleGrid items={matching} /> : <Empty>No articles match your search. Try a different keyword or <Link href="/topics" className="text-accent underline">browse topics</Link>.</Empty>}
  </>
}
