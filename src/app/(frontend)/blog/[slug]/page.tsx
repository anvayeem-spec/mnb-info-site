import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { articles, formatDate, published, readTime, siteOrigin, topicName } from '@/data/articles'
import { ArticleGrid, PageIntro, subheading, textLink, title, wrap } from '@/components/Editorial'
import ArticleImage from '@/components/ArticleImage'
import { pageMetadata } from '@/lib/editorial-seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => articles.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const a = articles.find(article => article.slug === slug)
  if (!a) return {}
  const path = `/blog/${slug}`
  const metaTitle = a.seoTitle ?? a.title
  const base = pageMetadata(metaTitle, a.description, path, a.image)
  return published(a) ? {
    ...base,
    openGraph: { type: 'article', title: metaTitle, description: a.description, url: path, images: [{ url: a.image, alt: a.alt }], publishedTime: a.publishedAt, ...(a.author ? { authors: [a.author] } : {}) },
  } : { ...base, robots: { index: false, follow: true } }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const a = articles.find(article => article.slug === slug)
  if (!a) notFound()
  const url = `${siteOrigin}/blog/${slug}`
  const online = published(a)
  const minutes = readTime(a)
  const related = articles.filter(item => item.slug !== a.slug).sort((first, second) => Number(second.topic === a.topic) - Number(first.topic === a.topic)).slice(0, 2)
  const sharing = [
    ['X', `https://twitter.com/intent/tweet?text=${encodeURIComponent(a.title)}&url=${encodeURIComponent(url)}`],
    ['LinkedIn', `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`],
    ['Telegram', `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(a.title)}`],
  ]
  return <div className={`${wrap} pb-16`}>
    <article className="mx-auto max-w-[760px]">
      <PageIntro heading={a.title} description={a.description} parent={{ href: '/blog', label: 'Blog' }} />
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
        <Link className={textLink} href={`/topics/${a.topic}`}>{topicName(a.topic)}</Link>
        <span>{a.author ? `By ${a.author}` : 'Author not yet listed'}</span>
        {a.publishedAt ? <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time> : <span>Publication date pending</span>}
        {minutes && <span>{minutes} min read</span>}
      </div>
      <ArticleImage src={a.image} alt={a.alt} wide />
      {online && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description,
        datePublished: a.publishedAt, mainEntityOfPage: url, image: `${siteOrigin}${a.image}`, publisher: { '@type': 'Organization', name: 'MNB Info' },
        ...(a.author ? { author: { '@type': 'Person', name: a.author } } : {}),
      }).replace(/</g, '\\u003c') }} />}
      {a.sections && a.sections.length >= 3 && <nav aria-labelledby="toc-heading" className="my-8 border-l-2 border-accent pl-5"><p id="toc-heading" className="font-editorial text-2xl">In this article</p><ol>{a.sections.map((section, i) => <li key={i}><a className={textLink} href={`#section-${i + 1}`}>{section.heading}</a></li>)}</ol></nav>}
      {a.sections?.length ? a.sections.map((section, i) => <section id={`section-${i + 1}`} key={i} className="my-8"><h2 className="font-editorial text-3xl">{section.heading}</h2>{section.paragraphs.map((paragraph, j) => <p key={j} className="mt-3 text-lg leading-relaxed">{paragraph}</p>)}{section.subsections?.map((sub, k) => <div key={k} className="mt-6"><h3 className={subheading}>{sub.heading}</h3>{sub.paragraphs.map((paragraph, m) => <p key={m} className="mt-2 text-lg leading-relaxed">{paragraph}</p>)}</div>)}</section>) : <p className="mt-7 border-l-2 border-rule pl-4 text-muted">Article preview. The full text hasn’t been provided yet.</p>}
      <div className="my-8 flex flex-wrap items-center gap-x-5 border-y border-rule"><span className="py-3 text-sm font-semibold">Share {online ? 'article' : 'preview'}</span>{sharing.map(([label, href]) => <a className={textLink} key={label} href={href} target="_blank" rel="noopener noreferrer">{label}</a>)}</div>
    </article>
    {related.length > 0 && <section><h2 className={`${title} mb-6`}>Related Articles</h2><ArticleGrid items={related} /></section>}
  </div>
}
