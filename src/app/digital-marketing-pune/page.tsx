import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import SectionTag from '@/components/ui/SectionTag'
import FadeUp from '@/components/ui/FadeUp'
import CTASection from '@/components/home/CTASection'
import { pageSocialMetadata, siteUrl } from '@/lib/seo'

const pagePath = '/digital-marketing-pune'
const pageUrl = `${siteUrl}${pagePath}`

const pageTitle = 'Digital Marketing & SEO Services in Pune | Code Beacons Technologies'
const pageDescription =
  'Digital marketing services in Pune: SEO, local SEO and Google Business Profile, Google Ads, social media marketing, content marketing, and analytics — backed by an in-house engineering team.'

export const metadata: Metadata = {
  title: { absolute: pageTitle },
  description: pageDescription,
  alternates: { canonical: pagePath },
  ...pageSocialMetadata(pagePath, pageTitle, pageDescription),
}

const offerings = [
  {
    title: 'Search Engine Optimisation (SEO)',
    body: 'Keyword research, on-page optimisation, technical SEO audits, and content planning so the pages your customers search for are the pages Google shows.',
  },
  {
    title: 'Local SEO & Google Business Profile',
    body: 'Set up and optimise your Google Business Profile, keep business details consistent across directories, and improve visibility in "near me" and map searches across Pune.',
  },
  {
    title: 'Google Ads & Paid Search',
    body: 'Search and display campaigns with clear goals, conversion tracking, and budget control — so every rupee of ad spend can be traced to enquiries.',
  },
  {
    title: 'Social Media Marketing',
    body: 'Content calendars, post creation, and community management for LinkedIn, Instagram, and Facebook, matched to where your customers actually spend time.',
  },
  {
    title: 'Content Marketing',
    body: 'Blog articles, service pages, and case-study write-ups that answer real customer questions and build search visibility over time.',
  },
  {
    title: 'Analytics & Conversion Tracking',
    body: 'Google Analytics 4, Search Console, and Tag Manager configured correctly, with reporting that shows which channels bring in leads.',
  },
]

const reasons = [
  'Marketing and engineering under one roof — site speed fixes, landing pages, and tracking changes are handled by our own developers, not passed to a third party.',
  'A dedicated digital marketing lead who works directly with you, with our technical team behind them.',
  'Honest expectations: SEO compounds over months, and we will never promise guaranteed rankings.',
  'Transparent reporting on traffic, rankings, and enquiries so you can see what your budget is doing.',
  'Based in Pimpri Chinchwad, Pune — easy to meet in person for local businesses.',
]

const faqs = [
  {
    q: 'What digital marketing services do you offer in Pune?',
    a: 'We offer search engine optimisation (SEO), local SEO and Google Business Profile management, Google Ads, social media marketing, content marketing, and analytics and conversion tracking setup. We can run a single channel or combine them into one plan.',
  },
  {
    q: 'How long does SEO take to show results?',
    a: 'SEO is a long-term channel. Technical fixes and Google Business Profile improvements can help within weeks, but meaningful ranking and traffic growth usually takes several months of consistent work. Paid search can generate enquiries sooner while SEO builds.',
  },
  {
    q: 'Do you guarantee first-page rankings on Google?',
    a: 'No. Nobody controls Google\'s rankings, and any agency that guarantees a position is overpromising. We commit to doing the work that improves visibility — technical quality, relevant content, and local signals — and to reporting the results honestly.',
  },
  {
    q: 'Is Google Ads spend included in your fee?',
    a: 'No. Ad spend is paid directly to Google from your account, so you keep full ownership and visibility. Our fee covers campaign setup, management, and optimisation.',
  },
  {
    q: 'Can you market a website you did not build?',
    a: 'Yes. We start with an audit of your existing website. If technical issues are holding back your search visibility or conversions, our engineering team can fix them — or, if needed, rebuild the site.',
  },
  {
    q: 'How much do digital marketing services cost?',
    a: 'It depends on the channels, competition in your market, and how much content is needed. After a free consultation we send a written proposal with a clear monthly scope and price.',
  },
]

const structuredData = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${pageUrl}#service`,
    name: 'Digital Marketing Services in Pune',
    serviceType: 'Digital Marketing',
    url: pageUrl,
    description:
      'Digital marketing for businesses in Pune and Pimpri Chinchwad, including SEO, local SEO and Google Business Profile management, Google Ads, social media marketing, content marketing, and analytics setup.',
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
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing Services',
      itemListElement: offerings.map(({ title, body }) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: title, description: body },
      })),
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
      { '@type': 'ListItem', position: 3, name: 'Digital Marketing in Pune', item: pageUrl },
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

export default function DigitalMarketingPunePage() {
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
            <span className="text-slate-600">Digital Marketing in Pune</span>
          </nav>
          <SectionTag label="Digital Marketing · SEO" className="mb-5" />
          <h1 className="font-heading font-bold text-slate-900 text-4xl sm:text-5xl lg:text-6xl mb-5 leading-tight">
            Digital Marketing & SEO Services{' '}
            <span className="gradient-text">in Pune</span>
          </h1>
          <p className="text-slate-500 text-lg max-w-3xl mx-auto mb-8">
            Get found by the customers already searching for what you offer. Code Beacons
            Technologies combines SEO, Google Ads, and social media marketing with an in-house
            engineering team — so your marketing and your website work together.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-primary text-slate-900 font-bold hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20"
            >
              Get a free marketing consultation <ArrowRight size={18} aria-hidden="true" />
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

      {/* What we do */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-12 max-w-3xl">
            <SectionTag label="What We Do" className="mb-4" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-4">
              Digital marketing services for Pune businesses
            </h2>
            <p className="text-slate-500 text-lg">
              Pick a single channel or combine them into one plan. Every engagement starts with
              an audit of where your traffic and enquiries come from today.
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
              Marketing backed by the engineers who build websites
            </h2>
            <p className="text-slate-500 text-lg mb-6">
              Marketing often stalls on technical problems — slow pages, broken tracking, or a
              website nobody can update. Because our marketing and development teams work side by
              side, those problems get fixed instead of reported.
            </p>
            <p className="flex items-start gap-2 text-slate-600 text-sm mb-8">
              <MapPin size={18} className="text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
              Pimpri Chinchwad, Pune, Maharashtra — working with clients across Pune and throughout India.
            </p>
            <div className="group relative rounded-[1.75rem] overflow-hidden aspect-[16/10] shadow-xl ring-1 ring-slate-900/5">
              <Image
                src="https://images.pexels.com/photos/7688336/pexels-photo-7688336.jpeg?auto=compress&cs=tinysrgb&w=1000"
                alt="Marketing team planning a campaign with charts and reports on a table"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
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

      {/* FAQ */}
      <section className="section bg-white" id="faq">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeUp className="mb-10 text-center">
            <SectionTag label="FAQ" className="mb-4" />
            <h2 className="font-heading font-bold text-slate-900 text-3xl sm:text-4xl mb-4">
              Digital marketing in Pune — common questions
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
            Need a new website to market?{' '}
            <Link href="/website-development-pune" className="text-primary font-semibold hover:underline">
              See our website development services in Pune
            </Link>{' '}
            or{' '}
            <Link href="/services" className="text-primary font-semibold hover:underline">
              explore all our services
            </Link>
            .
          </p>
        </div>
      </section>

      <CTASection />
    </>
  )
}
