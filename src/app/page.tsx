import type { Metadata } from 'next'
import { pageSocialMetadata } from '@/lib/seo'
import HeroSection from '@/components/home/HeroSection'
import TechMarquee from '@/components/home/TechMarquee'
import ServicesPreview from '@/components/home/ServicesPreview'
import AboutPreview from '@/components/home/AboutPreview'
import TechStackSection from '@/components/home/TechStackSection'
import ProcessSection from '@/components/home/ProcessSection'
import FAQSection from '@/components/home/FAQSection'
import TrustedBy from '@/components/home/TrustedBy'
import CTASection from '@/components/home/CTASection'

const pageTitle = 'Website & Software Development Company in Pune | Code Beacons'
const pageDescription =
  'Code Beacons Technologies — senior-led website development, custom software, .NET & Azure engineering, and IT consulting in Pune. Every project is led by a 10+ year engineer.'

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: '/' },
  ...pageSocialMetadata('/', pageTitle, pageDescription),
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <TechMarquee />
      <ServicesPreview />
      <AboutPreview />
      <TechStackSection />
      <ProcessSection />
      <FAQSection />
      <TrustedBy />
      <CTASection />
    </>
  )
}
