import { Suspense } from 'react'
import { ArticleGrid, PageIntro, title, wrap } from '@/components/Editorial'
import ArticleSearch from '@/components/ArticleSearch'
import { pageMetadata } from '@/lib/editorial-seo'

const description = 'Browse MNB Info’s guides to Web3, blockchain and digital asset safety.'
export const metadata = pageMetadata('Web3 & Blockchain Guides', description, '/blog')

export default function BlogPage() {
  return <div className={`${wrap} pb-16`}><PageIntro heading="Web3 & Blockchain Blog" description={description} label="The reading room" />
    <section aria-labelledby="browse-articles">
      <h2 id="browse-articles" className={`${title} mb-6`}>Browse Web3 &amp; Blockchain Articles</h2>
      <Suspense fallback={<ArticleGrid />}><ArticleSearch /></Suspense>
    </section>
  </div>
}
