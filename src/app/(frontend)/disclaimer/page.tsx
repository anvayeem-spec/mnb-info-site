import { PageIntro, wrap } from '@/components/Editorial'
import { pageMetadata } from '@/lib/editorial-seo'

export const metadata = pageMetadata('Disclaimer', 'Important information about the educational material on MNB Info.', '/disclaimer')
export default function DisclaimerPage() {
  return <div className={`${wrap} pb-16`}><PageIntro heading="Disclaimer" /><div className="max-w-[700px] space-y-6 text-[17px] leading-relaxed">
    <section><h2 className="font-editorial text-3xl">Educational information</h2><p>MNB Info is an independent publication. Its content is for general information and is not financial, legal or investment advice.</p></section>
    <section><h2 className="font-editorial text-3xl">Check before acting</h2><p>Blockchain tools and services can change. Verify information with current, primary sources before relying on it or making decisions about digital assets.</p></section>
  </div></div>
}
