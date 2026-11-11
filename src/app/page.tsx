import type { Metadata } from 'next'
import HeroSection from '@/components/home/HeroSection'
import ServicesPreview from '@/components/home/ServicesPreview'
import AboutPreview from '@/components/home/AboutPreview'
import TechStackSection from '@/components/home/TechStackSection'
import ProcessSection from '@/components/home/ProcessSection'
import FAQSection from '@/components/home/FAQSection'
import CTASection from '@/components/home/CTASection'

export const metadata: Metadata = {
  title: {
    absolute: 'Website & Software Development Company in Pune | Code Beacons',
  },
  description:
    'Code Beacons Technologies — senior-led website development, custom software, .NET & Azure engineering, and IT consulting in Pune. Every project is led by a 10+ year engineer.',
  alternates: {
    canonical: '/',
  },
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <AboutPreview />
      <TechStackSection />
      <ProcessSection />
      <FAQSection />
      <CTASection />
    </>
  )
}
