import type { Metadata } from 'next'
import Script from 'next/script'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'
import SiteChrome from '@/components/layout/SiteChrome'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { services } from '@/data/services'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codebeacons.in'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Software Development Company in Pune',
    template: '%s | Code Beacons Technologies',
  },
  description:
    'Code Beacons Technologies — expert software development, cloud solutions, and IT consulting in Pune. 10+ years of experience delivering scalable, enterprise-grade technology for growing businesses.',
  keywords: [
    'software development company Pune',
    'custom software development India',
    'IT consulting Pune',
    'web development Pune',
    'mobile app development Pune',
    'cloud solutions India',
    'Code Beacons Technologies',
    'IT services Pune',
    'digital marketing agency Pune',
    'SEO services Pune',
  ],
  authors: [{ name: 'Code Beacons Technologies' }],
  creator: 'Code Beacons Technologies',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: 'Code Beacons Technologies',
    title: 'Code Beacons Technologies | Software Development Company Pune',
    description:
      'Expert software development, cloud solutions, and IT consulting in Pune. Proven team delivering scalable technology for enterprises and startups.',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Code Beacons Technologies',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Code Beacons Technologies | Software Development Pune',
    description: 'Expert software development, cloud solutions, and IT consulting in Pune.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Code Beacons Technologies',
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  description: 'Expert software development, cloud solutions, IT consulting, and digital marketing in Pune, India.',
  email: 'hrteam@codebeacons.in',
  telephone: '+91-8149105574',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Pimpri Chinchwad',
    addressLocality: 'Pune',
    addressRegion: 'Maharashtra',
    addressCountry: 'IN',
  },
  sameAs: [
    'https://www.linkedin.com/company/code-beacons-technologies',
    'https://www.instagram.com/codebeacons',
  ],
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Code Beacons Technologies',
  url: siteUrl,
  description: 'Expert software development, cloud solutions, and IT consulting.',
  publisher: {
    '@type': 'Organization',
    name: 'Code Beacons Technologies',
    logo: {
      '@type': 'ImageObject',
      url: `${siteUrl}/images/logo.png`,
    },
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  name: 'Code Beacons Technologies',
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  image: `${siteUrl}/images/og-default.png`,
  description:
    'Senior-led software development, .NET & Azure engineering, and IT consulting in Pune, India. Every project is led by a 10+ year engineer.',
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
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 18.6279,
    longitude: 73.7997,
  },
  areaServed: [
    { '@type': 'City', name: 'Pune' },
    { '@type': 'Country', name: 'India' },
  ],
  serviceType: [
    ...services.map((service) => service.title),
    'Search Engine Optimization',
    'Local SEO',
    'Google Ads Management',
    'Social Media Marketing',
  ],
  knowsAbout: [
    '.NET', 'Azure', 'React', 'Next.js', 'Node.js',
    'Software Architecture', 'Cloud Computing', 'Mobile Development',
    'Search Engine Optimization', 'Digital Marketing',
  ],
  foundingDate: '2014',
  sameAs: [
    'https://www.linkedin.com/company/code-beacons-technologies',
    'https://www.instagram.com/codebeacons',
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="antialiased">
        <Script id="google-analytics-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-PVE4F10279');
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-PVE4F10279"
          strategy="afterInteractive"
        />
        <SiteChrome navbar={<Navbar />} footer={<Footer />}>
          {children}
        </SiteChrome>
      </body>
    </html>
  )
}
