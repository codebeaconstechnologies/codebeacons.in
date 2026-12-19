import type { Metadata } from 'next'
import { pageSocialMetadata } from '@/lib/seo'
import Link from 'next/link'
import ServiceDetail from '@/components/services/ServiceDetail'
import SectionTag from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'
import ProcessSection from '@/components/home/ProcessSection'
import CTASection from '@/components/home/CTASection'
import { services } from '@/data/services'
import { toneCycle } from '@/components/ui/SectionTag'

const pageTitle = 'Software Development & IT Services in Pune'
const pageDescription =
  'Code Beacons Technologies services in Pune: website development, custom software, dedicated developers, digital marketing and SEO, cloud and DevOps, mobile apps, UI/UX design, QA, and IT consulting.'

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: '/services' },
  ...pageSocialMetadata('/services', `${pageTitle} | Code Beacons Technologies`, pageDescription),
}

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://codebeacons.in' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://codebeacons.in/services' },
  ],
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page header */}
      <section className="relative pt-28 pb-14 lg:pt-32 lg:pb-16 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-dark to-dark pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeUp>
            <nav className="flex justify-center items-center gap-2 text-sm text-slate-400 mb-6">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <span>/</span>
              <span className="text-slate-600">Services</span>
            </nav>
            <SectionTag label="Our Services" className="mb-5" />
            <h1 className="font-heading font-bold text-slate-900 text-4xl sm:text-5xl lg:text-6xl mb-5 leading-tight">
              Technology Solutions{' '}
              <span className="gradient-text">That Deliver</span>
            </h1>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto mb-6">
              Every service we offer is built around one goal: making your business
              measurably better. No fluff. Just proven technology, delivered by experts.
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-sm">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-slate-500 hover:border-primary/30 hover:text-primary transition-colors"
              >
                Meet the team →
              </Link>
              <Link
                href="/website-development-pune"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-slate-500 hover:border-primary/30 hover:text-primary transition-colors"
              >
                Website development in Pune →
              </Link>
              <Link
                href="/digital-marketing-pune"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-200 text-slate-500 hover:border-primary/30 hover:text-primary transition-colors"
              >
                Digital marketing in Pune →
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-semibold hover:bg-primary/20 transition-colors"
              >
                Book a free consultation →
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Jump links to each service */}
      <nav aria-label="Jump to a service" className="sticky top-16 z-30 bg-white/90 backdrop-blur-md border-y border-slate-100">
        <ul className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex lg:flex-wrap lg:justify-center gap-2 overflow-x-auto lg:overflow-visible py-3">
          {services.map((service) => (
            <li key={service.id} className="flex-shrink-0">
              <a
                href={`#${service.id}`}
                className="inline-block px-4 py-1.5 rounded-full border border-slate-200 text-sm font-medium text-slate-600 hover:border-primary/40 hover:text-primary hover:bg-primary/5 transition-colors whitespace-nowrap"
              >
                {service.detail.tag}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Service details */}
      <div className="bg-dark">
        {services.map((service, index) => (
          <ServiceDetail
            key={service.id}
            id={service.id}
            tag={service.detail.tag}
            title={service.detail.heading}
            description={service.detail.description}
            features={service.detail.features}
            imageUrl={service.detail.imageUrl}
            imageAlt={service.detail.imageAlt}
            learnMoreHref={service.detail.learnMoreHref}
            learnMoreLabel={service.detail.learnMoreLabel}
            reverse={index % 2 === 1}
            tone={toneCycle[index % toneCycle.length]}
          />
        ))}
      </div>

      <ProcessSection />
      <CTASection />
    </>
  )
}
