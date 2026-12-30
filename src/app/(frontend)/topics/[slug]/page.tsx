import Link from 'next/link'
import { notFound } from 'next/navigation'
import { articles, topics } from '@/data/articles'
import { ArticleGrid, Empty, PageIntro, textLink, title, wrap } from '@/components/Editorial'
import { pageMetadata } from '@/lib/editorial-seo'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export const generateStaticParams = () => topics.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const topic = topics.find(t => t.slug === slug)
  return topic ? pageMetadata(topic.label, `Explore MNB Info’s ${topic.label} guides and article previews.`, `/topics/${slug}`) : {}
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params
  const topic = topics.find(t => t.slug === slug)
  if (!topic) notFound()
  const items = articles.filter(a => a.topic === slug)
  return <div className={`${wrap} pb-16`}>
    <PageIntro heading={topic.heading} breadcrumbLabel={topic.label} parent={{ href: '/topics', label: 'Explore Topics' }} label="Topic" />
    <section aria-labelledby="topic-articles">
      <h2 id="topic-articles" className={`${title} mb-6`}>Articles on {topic.label}</h2>
      {items.length ? <ArticleGrid items={items}/> : <Empty><p>No articles are available for this topic yet.</p><Link className={textLink} href="/blog">Browse all articles</Link></Empty>}
    </section>
  </div>
}
