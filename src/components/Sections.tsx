import Link from 'next/link'
import { AboutText, Arrow, authorProfileUrl, contactCopy, eyebrow, textLink, title } from './Editorial'
import { ContactForm, NewsletterForm } from './Forms'

export function AboutBlock() {
  return <section aria-labelledby="about-title" className="grid gap-6 border-t border-rule py-12 md:grid-cols-[1fr_1.5fr] md:items-start md:gap-14">
    <div><p className={`${eyebrow} mb-4`}>Behind the publication</p><h2 className={title} id="about-title">About MNB Info</h2></div>
    <div>
      <p className="max-w-[540px] text-lg leading-relaxed text-muted"><AboutText /></p>
      <div className="mt-2 flex flex-wrap items-center gap-x-6">
        <Link className={textLink} href="/about">About the publication <Arrow /></Link>
        <a className={textLink} href={authorProfileUrl} target="_blank" rel="noopener noreferrer">Follow @Anvayeem on X <Arrow diagonal /></a>
      </div>
    </div>
  </section>
}

export function ContactBlock() {
  return <section aria-labelledby="contact-title" className="grid gap-6 border-t border-rule py-12 md:grid-cols-[1fr_1.5fr] md:gap-14">
    <div><h2 className={title} id="contact-title">Contact &amp; Topic Ideas</h2><p className="mt-3 max-w-sm text-lg leading-relaxed text-muted">{contactCopy}</p></div>
    <ContactForm />
  </section>
}

export function Newsletter() {
  return <section aria-labelledby="newsletter-title" className="mb-12 grid gap-5 rounded-sm border border-rule bg-[#f0ede6] px-5 py-8 sm:px-8 md:grid-cols-2 md:items-center md:gap-8">
    <div><h2 className={title} id="newsletter-title">Stay Updated on Web3</h2><p className="mt-2 max-w-[440px] text-[15px] leading-relaxed text-muted">Get the latest Web3 and blockchain insights, guides and articles straight to your inbox.</p></div>
    <NewsletterForm />
  </section>
}
