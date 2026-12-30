'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function ArticleImage({ src, alt, wide = false }: { src: string; alt: string; wide?: boolean }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative overflow-hidden rounded-sm bg-[#ebe7df] ${wide ? 'aspect-[2/1]' : 'aspect-[1.7/1]'}`}>
    {failed ? <span className="absolute inset-0 grid place-items-center px-4 text-center text-sm text-muted">{alt} — image unavailable</span> : <Image src={src} alt={alt} fill sizes={wide ? '(min-width: 800px) 760px, 100vw' : '(min-width: 1168px) 357px, (min-width: 700px) 33vw, 100vw'} className="object-cover" onError={() => setFailed(true)} />}
  </div>
}
