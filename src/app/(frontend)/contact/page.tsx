import { PageIntro, contactCopy, wrap } from '@/components/Editorial'
import { ContactForm } from '@/components/Forms'
import { pageMetadata } from '@/lib/editorial-seo'

export const metadata = pageMetadata('Contact & Sponsorship Enquiries', 'Contact MNB Info with questions, topic ideas or sponsorship enquiries.', '/contact')
export default function ContactPage() {
  return <div className={`${wrap} pb-16`}>
    <PageIntro heading="Contact MNB Info" breadcrumbLabel="Contact" description={contactCopy} />
    <section aria-labelledby="send-message" className="max-w-[640px]">
      <h2 id="send-message" className="mb-5 font-editorial text-3xl">Send a Message</h2>
      <ContactForm />
    </section>
  </div>
}
