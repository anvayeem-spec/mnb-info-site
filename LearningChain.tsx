'use client'

import Link from 'next/link'
import { useState } from 'react'
import { articles } from '@/data/articles'
import { eyebrow, title } from './Editorial'

const genesis = 'To explain Web3 in simple language.'
const blocks = [
  { text: 'Why I started MNB Info', note: genesis, href: '/about', link: 'About me' },
  ...articles.map(a => ({ text: a.title.split(/[:?]/)[0] + (a.title.includes('?') ? '?' : ''), note: '', href: `/blog/${a.slug}`, link: 'Read post' })),
]

// Short FNV-1a fingerprint: enough to demonstrate linking, not cryptographically secure.
function fingerprint(value: string) {
  let h = 0x811c9dc5
  for (let i = 0; i < value.length; i++) h = Math.imul(h ^ value.charCodeAt(i), 0x01000193)
  return (h >>> 0).toString(16).padStart(8, '0')
}

function chain(texts: string[]) {
  let previous = '00000000'
  return texts.map(text => {
    const block = { previous, hash: fingerprint(previous + text) }
    previous = block.hash
    return block
  })
}

const original = chain(blocks.map(b => b.text))

// Blueprint styling, modelled on the "shared ledger" figure.
const grid = 'bg-[#eeebe2] bg-[linear-gradient(#e2ded3_1px,transparent_1px),linear-gradient(90deg,#e2ded3_1px,transparent_1px)] bg-[size:24px_24px]'
const hatch = 'bg-[repeating-linear-gradient(45deg,#a8a497_0_1px,transparent_1px_5px)]'
const label = 'font-mono text-[11px] uppercase tracking-[.16em] text-muted'

function Connector({ broken }: { broken: boolean }) {
  const line = broken ? 'bg-red-700' : 'bg-[#6f6c63]'
  const head = broken ? 'border-red-700' : 'border-[#6f6c63]'
  return <span aria-hidden="true" className="relative flex h-9 items-center justify-center lg:h-auto lg:w-7 lg:shrink-0">
    <span className={`h-full w-px lg:h-px lg:w-full ${line}`} />
    <span className={`absolute bottom-0.5 h-2 w-2 rotate-45 border-b border-r lg:bottom-auto lg:right-0.5 lg:-rotate-45 ${head}`} />
  </span>
}

export default function LearningChain() {
  const [tampered, setTampered] = useState(false)
  const texts = blocks.map((b, i) => (tampered && i === 1 ? `${b.text} (edited)` : b.text))
  const current = chain(texts)

  return <section aria-labelledby="chain-title" className="border-t border-rule py-12">
    <div className="mb-6 flex flex-wrap items-end justify-between gap-5">
      <div>
        <p className={`${eyebrow} mb-3`}>Behind the publication</p>
        <h2 className={title} id="chain-title">The Learning Chain</h2>
        <p className="mt-2 max-w-md text-lg leading-relaxed text-muted">Every post is a block, linked to the one before it.</p>
      </div>
      <button type="button" onClick={() => setTampered(!tampered)} className="min-h-11 rounded-sm border border-ink px-4 text-[15px] font-semibold hover:border-accent hover:text-accent">
        {tampered ? 'Restore the chain' : 'Tamper with Block 01'}
      </button>
    </div>

    <figure className={`rounded-sm p-3 sm:p-5 ${grid}`}>
      <div className="relative border border-[#a8a497]">
        {['-left-[5px] -top-[9px]', '-right-[5px] -top-[9px]', '-bottom-[9px] -left-[5px]', '-bottom-[9px] -right-[5px]'].map(pos =>
          <span key={pos} aria-hidden="true" className={`absolute font-mono text-sm leading-4 text-muted ${pos}`}>+</span>)}
        <div className={`flex justify-between gap-3 border-b border-[#a8a497] px-4 py-3 ${label}`}><span>Fig. 02 / The learning chain</span><span>MNB Info</span></div>

        <ol className="flex flex-col px-4 py-8 lg:flex-row lg:items-stretch lg:py-12">
          {blocks.map((block, i) => {
            const broken = current[i].hash !== original[i].hash
            return <li key={block.href} className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row">
              {i > 0 && <Connector broken={broken && i > 1} />}
              <Link href={block.href} className="group relative block flex-1">
                <span aria-hidden="true" className={`absolute inset-0 translate-x-1.5 translate-y-1.5 border border-[#a8a497] ${hatch}`} />
                <span className={`relative flex h-full flex-col border transition-transform group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none ${broken ? 'border-red-700 bg-red-50' : 'border-[#3d3b36] bg-[#f8f6f0] group-hover:border-accent'}`}>
                  <span className={`flex items-center justify-between border-b px-3 py-2 ${label} ${broken ? 'border-red-700 !text-red-700' : 'border-[#3d3b36]'}`}>
                    <span>{i === 0 ? 'Genesis' : `Block 0${i}`}</span>
                    <span aria-hidden="true" className={`h-2 w-2 rounded-full border ${broken ? 'border-red-700 bg-red-700' : 'border-current'}`} />
                  </span>
                  <span className="flex flex-1 flex-col px-3 py-3">
                    <span className="font-editorial block text-[21px] leading-[1.15]">{texts[i]}</span>
                    {block.note && <span className="mt-2 block text-[13px] leading-snug text-muted">{block.note}</span>}
                    <span className="mt-auto block pt-4 font-mono text-[10.5px] leading-relaxed text-muted">prev {current[i].previous}<br />hash {current[i].hash}</span>
                    <span className="mt-2 block text-[13px] font-semibold text-accent">{block.link} →</span>
                  </span>
                </span>
              </Link>
            </li>
          })}
          <li className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row">
            <Connector broken={false} />
            <div className="flex min-h-32 flex-1 flex-col border border-dashed border-[#6f6c63] text-muted">
              <p className={`border-b border-dashed border-[#6f6c63] px-3 py-2 ${label}`}>Pending</p>
              <p className="font-editorial px-3 py-3 text-[21px] leading-[1.15]">Next post in progress</p>
            </div>
          </li>
        </ol>

        <figcaption className={`flex justify-between gap-3 border-t border-[#a8a497] px-4 py-3 ${label}`}>
          <span role="status">{tampered ? <span className="text-red-700">Chain broken from Block 01</span> : 'Chain verified'}</span><span>Demo hashes</span>
        </figcaption>
      </div>
    </figure>
  </section>
}
