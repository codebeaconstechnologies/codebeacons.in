import type { Metadata } from 'next'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://codebeacons.in'

export function buildMetadata(overrides: Partial<Metadata> & { path?: string }): Metadata {
  const { path = '/', ...rest } = overrides
  return {
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: path,
    },
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Code Beacons Technologies',
      images: [
        {
          url: '/opengraph-image',
          width: 1200,
          height: 630,
          alt: 'Code Beacons Technologies — Software Development Company Pune',
        },
      ],
      ...(rest.openGraph ?? {}),
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/opengraph-image'],
      ...(rest.twitter ?? {}),
    },
    ...rest,
  }
}

export { siteUrl }

const defaultShareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Code Beacons Technologies — Software Development Company Pune',
}

/**
 * Per-page Open Graph and Twitter metadata. Pages that omit these inherit the
 * root layout's values, which point og:url and the share title at the home page.
 */
export function pageSocialMetadata(
  path: string,
  title: string,
  description: string,
): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      type: 'website',
      locale: 'en_IN',
      siteName: 'Code Beacons Technologies',
      url: `${siteUrl}${path}`,
      title,
      description,
      images: [defaultShareImage],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [defaultShareImage.url],
    },
  }
}
