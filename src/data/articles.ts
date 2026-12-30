export const siteOrigin = (process.env.NEXT_PUBLIC_SITE_URL || process.env.FIGMA_PUBLIC_URL || 'http://localhost:3000').replace(/\/+$/, '')
export const siteDescription = 'MNB Info is an independent publication with simple guides to Web3, blockchain, smart contracts, dApps and more.'

export const topics = [
  { slug: 'blockchain-basics', label: 'Blockchain Basics', heading: 'Blockchain Basics Guides' },
  { slug: 'smart-contracts', label: 'Smart Contracts', heading: 'Smart Contract Guides' },
  { slug: 'defi', label: 'DeFi', heading: 'DeFi Guides' },
  { slug: 'nfts', label: 'NFTs', heading: 'NFT Guides' },
  { slug: 'wallets-and-security', label: 'Wallets and Security', heading: 'Crypto Wallets & Security Guides' },
  { slug: 'dapps', label: 'dApps', heading: 'dApp Guides' },
] as const

export type ArticleSubsection = {
  heading: string
  paragraphs: string[]
}

export type ArticleSection = {
  heading: string
  paragraphs: string[]
  subsections?: ArticleSubsection[]
}

export type Article = {
  slug: string
  topic: typeof topics[number]['slug']
  title: string
  seoTitle?: string
  description: string
  image: string
  alt: string
  publishedAt?: string
  author?: string
  featured?: boolean
  sections?: ArticleSection[]
}

// Supplied previews only. Add verified copy, dates and bylines before publication.
export const articles: Article[] = [
  { slug: 'what-is-web3', topic: 'blockchain-basics', title: 'What Is Web3? A Simple Guide for Beginners', seoTitle: 'What Is Web3? Decentralized Web Guide', description: 'Understand what Web3 means, how it differs from Web2 and why decentralized technology matters.', image: '/editorial/web3.webp', alt: 'Interwoven indigo paper ribbons on a periwinkle background' },
  { slug: 'how-does-a-blockchain-work', topic: 'blockchain-basics', title: 'How Does a Blockchain Work?', seoTitle: 'How Blockchain Works: Blocks & Ledgers', description: 'Learn how blocks, transactions, consensus and decentralization work together.', image: '/editorial/shared-ledger.webp', alt: 'Shared ledger diagram showing three numbered blocks linked in sequence by arrows' },
  { slug: 'crypto-wallets-explained', topic: 'wallets-and-security', title: 'Crypto Wallets Explained: How to Keep Yours Safe', seoTitle: 'Crypto Wallets Guide: Keys & Safety', description: 'Understand crypto wallets, private keys and the basics of protecting your digital assets.', image: '/editorial/wallets.webp', alt: 'A compact hardware wallet on overlapping dark green paper' },
]

export const topicName = (slug: string) => topics.find(topic => topic.slug === slug)?.label ?? slug
export const published = (a: Article) => Boolean(a.publishedAt && a.sections?.length)
export const readTime = (a: Article) => {
  if (!a.sections?.length) return null
  const text = a.sections
    .flatMap(s => [
      s.heading,
      ...s.paragraphs,
      ...(s.subsections?.flatMap(sub => [sub.heading, ...sub.paragraphs]) ?? []),
    ])
    .join(' ')
    .trim()
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 225))
}
export const formatDate = (value: string) => new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(value))
