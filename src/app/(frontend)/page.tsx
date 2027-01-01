import Link from 'next/link'
import Artwork from '@/components/Artwork'
import LearningChain from '@/components/LearningChain'
import { ContactBlock, Newsletter } from '@/components/Sections'
import { Arrow, ArticleGrid, Featured, TopicGrid, button, eyebrow, textLink, title, wrap } from '@/components/Editorial'
import { siteDescription } from '@/data/articles'
import { pageMetadata } from '@/lib/editorial-seo'

export const metadata = pageMetadata('MNB Info — A Blog About Web3 & Blockchain', siteDescription, '/')

export default function HomePage() {
  return <div className={wrap}>
    <section className="grid gap-9 border-b border-rule pb-9 pt-12 sm:pt-15 lg:grid-cols-[1.75fr_1fr] lg:items-center lg:gap-5 lg:pb-[50px] lg:pt-[56px]">
      <div>
        <p className={`${eyebrow} mb-6 flex items-center gap-3`}><span aria-hidden="true" className="h-px w-6 bg-accent" /> Independent Web3 Publication</p>
        <h1 className="font-editorial text-[clamp(2.8rem,8.3vw,4.85rem)] leading-[.96] tracking-[-.05em] lg:text-[clamp(4rem,6.8vw,4.85rem)]">
          Web3 that people <em className="text-accent">actually</em> understand.
        </h1>
        <p className="mt-5 max-w-[440px] text-[18px] leading-relaxed text-muted">Simple guides to blockchain, smart contracts, dApps and more.</p>
        <Link href="/blog" className={`${button} mt-6`}>Read the blog <Arrow /></Link>
      </div>
      <Artwork />
    </section>
    <section id="explore-topics" className="border-b border-rule pb-10 pt-8 sm:pb-11 sm:pt-9" aria-labelledby="topics-title">
      <h2 className={`${title} mb-3`} id="topics-title">Explore Web3 &amp; Blockchain Topics</h2>
      <TopicGrid />
    </section>
    <section className="pb-12 pt-8 sm:pb-15 sm:pt-10" aria-labelledby="latest-title">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-x-5 gap-y-1">
        <h2 className={title} id="latest-title">Latest Web3 &amp; Blockchain Articles</h2>
        <Link href="/blog" className={textLink}>View All Articles <Arrow /></Link>
      </div>
      <ArticleGrid />
    </section>
    <Featured />
    <LearningChain />
    <ContactBlock />
    <Newsletter />
  </div>
}
