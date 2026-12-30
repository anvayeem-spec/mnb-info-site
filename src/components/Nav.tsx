'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import { topics } from '@/data/articles'

function SearchBox() {
  return <form action="/blog" role="search" className="flex h-11 w-full min-w-0 items-center rounded-sm border border-rule bg-paper lg:w-[218px]">
    <input aria-label="Search articles" type="search" name="q" placeholder="Search articles..." maxLength={120} className="min-w-0 flex-1 px-3 text-sm placeholder:text-muted" />
    <button aria-label="Run article search" className="grid h-11 w-11 shrink-0 place-items-center text-muted hover:text-accent"><svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg></button>
  </form>
}

function Navigation({ close, label }: { close?: () => void; label: string }) {
  const path = usePathname()
  const drop = useRef<HTMLDetailsElement>(null)
  const links = [{ title: 'Home', url: '/' }, { title: 'Blog', url: '/blog' }, { title: 'Contact', url: '/contact' }]
  const link = ({ title, url }: typeof links[number]) => {
    const current = url === '/' ? path === url : path.startsWith(url)
    return <Link key={url} href={url} onClick={close} aria-current={path === url ? 'page' : undefined} className={`flex min-h-11 items-center whitespace-nowrap px-1 text-sm font-medium hover:text-accent ${current ? 'text-accent underline decoration-2 underline-offset-[10px]' : 'text-ink'}`}>{title}</Link>
  }
  return <nav aria-label={label} className="flex flex-col lg:flex-row lg:items-center lg:gap-6">
    {links.slice(0, 2).map(link)}
    <details ref={drop} className="group relative" onKeyDown={(e) => { if (e.key === 'Escape' && drop.current?.open) { e.stopPropagation(); drop.current.open = false; drop.current.querySelector('summary')?.focus() } }}>
      <summary className={`flex min-h-11 cursor-pointer list-none items-center gap-2 whitespace-nowrap px-1 text-sm font-medium hover:text-accent ${path.startsWith('/topics') ? 'text-accent' : ''}`}>Explore Topics <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" className="group-open:rotate-180"><path d="m2 4 4 4 4-4"/></svg></summary>
      <div className="z-20 border-l border-rule pl-3 lg:absolute lg:left-0 lg:top-full lg:w-54 lg:rounded-sm lg:border lg:bg-paper lg:p-2 lg:shadow-sm">
        {[{ slug: '', label: 'All topics' }, ...topics].map(topic => <Link key={topic.slug} href={`/topics${topic.slug ? `/${topic.slug}` : ''}`} onClick={() => { if (drop.current) drop.current.open = false; close?.() }} className="flex min-h-11 items-center rounded-sm px-2 text-sm hover:bg-[#eeebe4] hover:text-accent">{topic.label}</Link>)}
      </div>
    </details>
    {link(links[2])}
  </nav>
}

export default function Nav() {
  const mobile = useRef<HTMLDetailsElement>(null)
  return <>
    <div className="hidden items-center gap-8 lg:flex"><Navigation label="Main navigation" /><SearchBox /></div>
    <details ref={mobile} className="group lg:hidden" onKeyDown={(e) => { if (e.key === 'Escape' && mobile.current?.open) { mobile.current.open = false; mobile.current.querySelector('summary')?.focus() } }}>
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-sm border border-rule px-3 text-sm font-medium"><svg aria-hidden="true" width="17" height="16" viewBox="0 0 17 16" fill="none" stroke="currentColor"><path d="M1 3h15M1 8h15M1 13h15"/></svg> Menu</summary>
      <div className="absolute inset-x-0 top-full z-30 space-y-3 border-y border-rule bg-paper px-5 py-4 shadow-sm"><Navigation label="Mobile navigation" close={() => { if (mobile.current) mobile.current.open = false }} /><SearchBox /></div>
    </details>
  </>
}
