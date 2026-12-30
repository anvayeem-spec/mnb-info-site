import Link from 'next/link'
import { PageIntro, wrap } from '@/components/Editorial'
import { pageMetadata } from '@/lib/editorial-seo'

export const metadata = pageMetadata('Privacy Policy', 'How MNB Info handles contact enquiries and newsletter signups.', '/privacy-policy')
export default function PrivacyPage() {
  return <div className={`${wrap} pb-16`}><PageIntro heading="Privacy Policy" /><div className="max-w-[700px] space-y-6 text-[17px] leading-relaxed">
    <section><h2 className="font-editorial text-3xl">Information you provide</h2><p>MNB Info stores your name, email address, subject and message when you submit the contact form. The newsletter form stores your email address.</p></section>
    <section><h2 className="font-editorial text-3xl">How we use it</h2><p>Contact details are used to review and respond to enquiries. Newsletter addresses are collected so MNB Info can send publication updates. Submission records are not publicly visible.</p></section>
    <section><h2 className="font-editorial text-3xl">Questions and requests</h2><p>To ask about your information, request deletion or withdraw from the newsletter, use the <Link href="/contact" className="text-accent underline">contact form</Link>.</p></section>
  </div></div>
}
