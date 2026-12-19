import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import SectionTag from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'
import ProcessSection from '@/components/home/ProcessSection'
import CTASection from '@/components/home/CTASection'
import { pageSocialMetadata, siteUrl } from '@/lib/seo'

const pagePath = '/website-development-pune'
const pageUrl = `${siteUrl}${pagePath}`

const pageTitle = 'Website Development Company in Pune | Code Beacons Technologies'
const pageDescription =
  'Website and web application development in Pune by a senior-led team in Pimpri Chinchwad. Fast, SEO-ready Next.js and React websites, business portals, and .NET web apps. Free 30-minute consultation.'

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: pagePath },
  ...pageSocialMetadata(pagePath, pageTitle, pageDescription),
}

const offerings = [
  {
    title: 'Business & Company Websites',
    body: 'Fast, mobile-first websites for Pune businesses that need to rank on Google and turn visitors into enquiries. Built with Next.js so every page is delivered as full HTML that search engines can read.',
  },
  {
    title: 'Custom Web Applications',
    body: 'Customer portals, booking and workflow systems, and internal tools built with React, Next.js, ASP.NET Core, and Node.js — designed around how your business actually works.',
  },
  {
    title: 'Admin Panels & Dashboards',
    body: 'Secure admin portals and reporting dashboards with proper authentication, role-based access, and clean APIs behind them.',
  },
  {
    title: 'Website Redesign & Modernisation',
    body: 'Move an old, slow, or hard-to-maintain website to a modern stack without losing the search rankings you already have — with redirects, canonical URLs, and sitemaps handled correctly.',
  },
  {
    title: 'Technical SEO Built In',
    body: 'Server-rendered pages, structured data, canonical tags, XML sitemaps, robots.txt, and Core Web Vitals performance are part of the build, not an afterthought.',
  },
  {
    title: 'Hosting, Deployment & Support',
    body: 'CI/CD pipelines and cloud deployment on Azure or edge platforms, plus ongoing maintenance and improvements after launch.',
  },
]

const reasons = [
  'Every project is led by an engineer with 10+ years of experience who stays accountable from first call to production.',
  'You speak directly with the engineer building your website — not an account manager.',
  'Based in Pimpri Chinchwad, Pune, so in-person meetings are easy for local businesses.',
  'NDAs signed on request before any technical discussion, with formal service agreements for every engagement.',
  'Fixed-price quotes for clearly scoped websites, or monthly engagements for ongoing development.',
]

const faqs = [
  {
    q: 'Do you build websites for small businesses in Pune?',
    a: 'Yes. We build websites for startups, small businesses, and growing companies in Pune and Pimpri Chinchwad, as well as larger web applications for enterprise teams. There is no strict minimum project size — we scope each project on its own merits and tell you honestly if we are not the right fit.',
  },
  {
    q: 'How much does website development cost in Pune?',
    a: 'It depends on the number of pages, custom features, integrations, and content. After a free 30-minute call we give you a written proposal with a clear scope and price. Clearly scoped websites can be delivered on a fixed price; evolving projects can run on a monthly engagement.',
  },
  {
    q: 'How long does it take to build a website?',
    a: 'We typically start within 1–2 weeks of the initial consultation. The delivery timeline depends on scope, and you receive it in writing in the proposal before any work begins.',
  },
  {
    q: 'Will my new website be SEO-friendly?',
    a: 'Yes. Our websites are server-rendered or statically generated, so Google receives full HTML on the first request. Every build includes page titles and descriptions, canonical URLs, structured data, an XML sitemap, and a correct robots.txt.',
  },
  {
    q: 'Can I meet your team in person?',
    a: 'Yes. We are based in Pimpri Chinchwad, Pune. Contact us to arrange a meeting, or start with a free 30-minute online consultation.',
  },
  {
    q: 'Which technologies do you use for website development?',
    a: 'Mainly Next.js, React, and TypeScript for the front end, with ASP.NET Core, Node.js, and SQL Server for back-end systems, deployed on Azure or other cloud platforms. We recommend the stack that fits your requirements and budget.',
  },
]

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: 'Website Development in Pune',
    serviceType: 'Website Development',
    url: pageUrl,
    description:
      'Website and web application development for businesses in Pune and Pimpri Chinchwad, including business websites, custom web applications, admin dashboards, website redesigns, and technical SEO.',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Code Beacons Technologies',
      url: siteUrl,
      email: 'hrteam@codebeacons.in',
      telephone: '+91-8149105574',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Pimpri Chinchwad',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411018',
        addressCountry: 'IN',
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Pune' },
      { '@type': 'City', name: 'Pimpri-Chinchwad' },
      { '@type': 'Country', name: 'India' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
      { '@type': 'ListItem', position: 3, name: 'Website Development in Pune', item: pageUrl },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  },
]

export default function WebsiteDevelopmentPunePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* Header — rendered visible on first paint (no fade-in) so it can be the LCP element */}
      <section className="relative pt-28 pb-14 lg:pt-32 lg:pb-16 bg-dark overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent/30 via-dark to-dark pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <nav aria-label="Breadcrumb" className="flex justify-center items-center gap-2 text-sm text-slate-400 mb-6">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-primary transition-colors">Services</Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-600">Website Development in Pune</span>
          </nav>
          <SectionTag label="Pune · Pimpri Chinchwad" className="mb-5" />
          <h1 className="font-heading font-bold text-slate-900 text-4xl sm:text-5xl lg:text-6xl mb-5 leading-tight">
            Website Development Company{' '}
            <span className="gradient-text">in Pune</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-3xl mx-auto mb-8">
            Code Beacons Technologies designs and develops fast, SEO-ready websites and web
            applications for businesses in Pune and Pimpri Chinchwad. Every project is led by a
            senior engineer — one accountable technical lead from the first call to launch.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-slate-900 font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
            >
              Get a free website consultation <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 hover:border-slate-300 transition-colors"
            >
              All services
            </Link>
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-12 max-w-3xl">
            <SectionTag label="What We Build" className="mb-4" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-4">
              Website and web app development services in Pune
            </h2>
            <p className="text-slate-500 text-lg">
              From a company website that brings in enquiries to a full web platform your team
              runs the business on — designed, built, and deployed by experienced engineers.
            </p>
          </FadeUp>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {offerings.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-100 bg-dark-2 p-6">
                <h3 className="font-heading font-semibold text-slate-900 text-lg mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section bg-dark-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <FadeUp>
            <SectionTag label="Why Code Beacons" className="mb-4" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-4">
              A local web development team with senior engineering behind every build
            </h2>
            <p className="text-slate-500 text-lg mb-6">
              Many websites look fine on launch day and become slow, insecure, or impossible to
              change a year later. We build websites the way we build enterprise software — clean
              code, proper testing, and documentation your next developer can follow.
            </p>
            <p className="flex items-start gap-2 text-slate-600 text-sm">
              <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              Pimpri Chinchwad, Pune, Maharashtra — working with clients across Pune and throughout India.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <ul className="space-y-4">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3 text-slate-600">
                  <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                  {reason}
                </li>
              ))}
            </ul>
          </FadeUp>
        </div>
      </section>

      <ProcessSection />

      {/* FAQ */}
      <section className="section bg-white" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10 text-center">
            <SectionTag label="FAQ" className="mb-4" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-4">
              Website development in Pune — common questions
            </h2>
          </FadeUp>
          <div className="divide-y divide-slate-100 border-t border-slate-100">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group py-5">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none select-none">
                  <h3 className="font-heading font-semibold text-slate-900 text-base leading-snug">{q}</h3>
                  <span
                    aria-hidden="true"
                    className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold text-lg leading-none transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-slate-500 text-sm leading-relaxed pr-10">{a}</p>
              </details>
            ))}
          </div>
          <p className="mt-10 text-center text-slate-500 text-sm">
            Need more than a website?{' '}
            <Link href="/services" className="text-primary font-semibold hover:underline">
              See our software development, cloud, and IT consulting services
            </Link>
            ,{' '}
            <Link href="/digital-marketing-pune" className="text-primary font-semibold hover:underline">
              grow traffic with digital marketing and SEO
            </Link>
            ,{' '}
            or{' '}
            <Link href="/about" className="text-primary font-semibold hover:underline">
              learn about our team
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection />
    </>
  )
}
