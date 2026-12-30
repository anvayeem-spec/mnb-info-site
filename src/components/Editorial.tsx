import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'
import Nav from './Nav'
import ArticleImage from './ArticleImage'
import { type Article, articles, formatDate, published, readTime, topicName, topics } from '@/data/articles'

export const wrap = 'mx-auto w-full max-w-[1168px] px-5 sm:px-6'
export const eyebrow = 'text-sm font-semibold tracking-[.15em] uppercase text-accent'
export const title = 'font-editorial text-[2.5rem] leading-[.99] tracking-[-.035em] sm:text-[3rem]'
export const subheading = 'font-editorial text-2xl leading-snug tracking-[-.015em]'
export const button = 'inline-flex min-h-11 items-center justify-center gap-3 rounded-sm bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover disabled:cursor-wait disabled:bg-accent-disabled'
export const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent hover:underline underline-offset-4'
export const authorProfileUrl = 'https://x.com/Anvayeem'
export function AboutText() {
  return <>I&apos;m <a href={authorProfileUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline decoration-1 underline-offset-4 hover:text-accent-hover">Anvayee</a>. I started MNB Info to explain Web3 in simple language. Here I share what I learn about blockchain and how people use it.</>
}
export const contactCopy = 'Have a question, topic idea or sponsorship enquiry? Get in touch.'

export function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <svg width="17" height="17" aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.45">{diagonal ? <path d="M5 15 15 5M7 5h8v8"/> : <path d="M3 10h13m-5-5 5 5-5 5"/>}</svg>
}

function Brand({ footer = false }: { footer?: boolean }) {
  return <Link href="/" className="inline-flex min-h-11 items-center gap-3">
    <Image src="/mnb.svg" alt="" width={38} height={38} unoptimized />
    <span className="min-w-0">
      <span className="block text-[21px] leading-none font-bold tracking-[-.045em]">MNB INFO</span>
      <span className="mt-1 block text-sm leading-tight text-muted">{footer ? 'Explore. Learn. Grow.' : 'A Blog About Web3 & Blockchain'}</span>
    </span>
  </Link>
}

export function Header() {
  return <header className="relative z-10 border-b border-rule">
    <div className={`${wrap} flex min-h-[82px] items-center justify-between gap-3 py-3 lg:min-h-[92px]`}><Brand /><Nav /></div>
  </header>
}

const footerNav = [['Home', '/'], ['Blog', '/blog'], ['Explore Topics', '/topics'], ['About', '/about'], ['Contact', '/contact']]
const socials = [
  ['YouTube', process.env.NEXT_PUBLIC_MNB_YOUTUBE],
  ['LinkedIn', process.env.NEXT_PUBLIC_MNB_LINKEDIN],
  ['X', process.env.NEXT_PUBLIC_MNB_X || authorProfileUrl],
  ['Telegram', process.env.NEXT_PUBLIC_MNB_TELEGRAM],
] as const

export function Footer() {
  return <footer className="border-t border-rule bg-[#f2efe8]">
    <div className={`${wrap} pt-10`}>
      <div className="flex flex-col gap-5 pb-8 md:flex-row md:items-start md:justify-between">
        <Brand footer />
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5">{footerNav.map(([label, url]) => <Link key={url} href={url} className="inline-flex min-h-11 items-center text-sm font-medium hover:text-accent">{label}</Link>)}</nav>
        <div>
          <p className="text-sm font-semibold">Social channels</p>
          <ul className="mt-1 flex flex-wrap gap-x-4 text-sm text-muted">{socials.map(([label, url]) => <li key={label}>{url ? <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-accent">{label}</a> : <span>{label}</span>}</li>)}</ul>
          {socials.some(([, url]) => !url) && <p className="mt-1 text-sm text-muted">Other profile links not provided.</p>}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-rule py-3 text-sm text-muted">
        <p className="py-2">© 2026 MNB Info. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5"><Link href="/privacy-policy" className="flex min-h-11 items-center hover:text-accent">Privacy Policy</Link><Link href="/disclaimer" className="flex min-h-11 items-center hover:text-accent">Disclaimer</Link></div>
      </div>
    </div>
  </footer>
}

export function TopicGrid() {
  return <ul className="grid grid-cols-1 gap-x-7 sm:grid-cols-2 lg:grid-cols-3">
    {topics.map((topic, i) => <li key={topic.slug} className="border-b border-rule">
      <Link href={`/topics/${topic.slug}`} className="group flex min-h-[53px] items-center gap-4 pr-2 hover:text-accent">
        <span className="text-sm font-medium tabular-nums text-accent">{String(i + 1).padStart(2, '0')}</span>
        <span className="flex-1 font-editorial text-[23px] leading-tight">{topic.label}</span>
        <span className="text-accent"><Arrow diagonal /></span>
      </Link>
    </li>)}
  </ul>
}

export function ArticleGrid({ items = articles }: { items?: Article[] }) {
  return <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(a => {
      const mins = readTime(a)
      return <article key={a.slug} className="flex min-w-0 flex-col border-b border-rule pb-4">
        <Link href={`/blog/${a.slug}`} aria-label={a.title} className="block hover:brightness-95"><ArticleImage src={a.image} alt={a.alt} /></Link>
        <Link href={`/topics/${a.topic}`} className={`${eyebrow} mt-2 inline-flex min-h-11 items-center self-start hover:underline`}>{topicName(a.topic)}</Link>
        <h3 className="mb-2 font-editorial text-[30px] leading-[1.04] tracking-[-.025em]"><Link href={`/blog/${a.slug}`} className="hover:text-accent">{a.title}</Link></h3>
        <p className="mb-3 flex-1 text-[15px] leading-relaxed text-muted">{a.description}</p>
        <p className="text-sm text-muted">{a.publishedAt ? <time dateTime={a.publishedAt}>{formatDate(a.publishedAt)}</time> : 'Publication date pending'}{mins && <> · {mins} min read</>}</p>
        <Link className={`${textLink} self-start`} aria-label={`Read article: ${a.title}`} href={`/blog/${a.slug}`}>Read article <Arrow /></Link>
      </article>
    })}
  </div>
}

export function Featured() {
  const items = articles.filter(a => a.featured && published(a)).slice(0, 3)
  if (!items.length) return null
  return <section className="border-t border-rule py-12"><h2 className={`${title} mb-6`}>Featured Articles</h2>
    <div className="grid gap-6 md:grid-cols-2">{items.map(a => <article key={a.slug} className="grid grid-cols-[88px_1fr] gap-4 border-b border-rule pb-4">
      <ArticleImage src={a.image} alt={a.alt} /><div><h3 className="font-editorial text-2xl">{a.title}</h3><p className="text-sm text-muted">{a.description}</p><Link className={textLink} href={`/blog/${a.slug}`}>Read article <Arrow /></Link></div>
    </article>)}</div>
  </section>
}

export function PageIntro({ heading, description, parent, label, breadcrumbLabel }: { heading: string; description?: string; label?: string; breadcrumbLabel?: string; parent?: { href: string; label: string } }) {
  return <header className="mb-8 border-b border-rule pb-7 pt-6 sm:mb-10 sm:pt-9">
    <Breadcrumb heading={breadcrumbLabel ?? heading} parent={parent} />
    {label && <p className={`${eyebrow} mb-3 mt-5`}>{label}</p>}
    <h1 className="mt-5 max-w-[900px] font-editorial text-[3rem] leading-[.97] tracking-[-.04em] sm:text-[4.6rem]">{heading}</h1>
    {description && <p className="mt-3 max-w-[640px] text-lg leading-relaxed text-muted">{description}</p>}
  </header>
}

export function Breadcrumb({ heading, parent }: { heading: string; parent?: { href: string; label: string } }) {
  return <nav aria-label="Breadcrumb"><ol className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
    <li><Link href="/" className="inline-flex min-h-11 items-center text-accent hover:underline">Home</Link></li>
    {parent && <li className="flex items-center gap-2"><span aria-hidden="true">/</span><Link href={parent.href} className="inline-flex min-h-11 items-center text-accent hover:underline">{parent.label}</Link></li>}
    <li className="min-w-0"><span aria-hidden="true" className="mr-2">/</span><span aria-current="page">{heading}</span></li>
  </ol></nav>
}

export function Empty({ children }: { children: ReactNode }) {
  return <div className="border-y border-rule py-6 text-muted">{children}</div>
}
