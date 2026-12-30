import type { Metadata } from 'next'

export function pageMetadata(title: string, description: string, path: string, image = '/editorial/web3.webp'): Metadata {
  return {
    title: path === '/' ? { absolute: 'MNB Info — A Blog About Web3 & Blockchain' } : title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: 'MNB Info', type: 'website', images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}
