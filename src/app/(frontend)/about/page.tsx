import Link from 'next/link'
import { AboutText, Arrow, PageIntro, authorProfileUrl, textLink, wrap } from '@/components/Editorial'
import { pageMetadata } from '@/lib/editorial-seo'

export const metadata = pageMetadata('About Anvayee & MNB Info', 'Meet Anvayee (@Anvayeem on X) and learn why she started MNB Info, an independent blog about Web3 and blockchain.', '/about')

export default function AboutPage() {
  return <div className={`${wrap} pb-16`}>
    <PageIntro heading="About MNB Info" />
    <div className="max-w-[700px] space-y-8">
      <section aria-labelledby="why-started">
        <h2 id="why-started" className="font-editorial text-3xl">Why I Started MNB Info</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted"><AboutText /></p>
        <a className={`${textLink} mt-3`} href={authorProfileUrl} target="_blank" rel="noopener noreferrer">View @Anvayeem on X <Arrow diagonal /></a>
      </section>
      <section aria-labelledby="what-you-learn">
        <h2 id="what-you-learn" className="font-editorial text-3xl">What You&apos;ll Find Here</h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">Simple guides to Web3, blockchain basics, smart contracts, DeFi, NFTs, wallets and security, and decentralized apps.</p>
        <Link className={`${textLink} mt-4`} href="/contact">Get in touch <Arrow /></Link>
      </section>
    </div>
  </div>
}
