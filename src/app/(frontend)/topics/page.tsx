import { PageIntro, TopicGrid, title, wrap } from '@/components/Editorial'
import { pageMetadata } from '@/lib/editorial-seo'

const description = 'Explore guides by topic, from blockchain basics to wallets, smart contracts and decentralized apps.'
export const metadata = pageMetadata('Explore Topics', description, '/topics')

export default function TopicsPage() {
  return <div className={`${wrap} pb-16`}><PageIntro heading="Web3 & Blockchain Topics" breadcrumbLabel="Explore Topics" description={description} /><section aria-labelledby="all-topics"><h2 id="all-topics" className={`${title} mb-4`}>Browse Guides by Topic</h2><TopicGrid /></section></div>
}
