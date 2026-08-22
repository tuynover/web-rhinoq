import type { Metadata } from 'next';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://rhinoq.dev';

export function constructMetadata({
  title = 'RhinoQ - High-Performance Job Queue for Redis',
  description = 'Ultra-fast, resilient, and lightweight Redis message queue for Node.js & TypeScript. Features delayed jobs, rate limiting, parent-child workflows, and multi-language SDKs.',
  image = '/images/og-banner.png',
  icons = '/favicon.ico',
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  icons?: string;
  noIndex?: boolean;
} = {}): Metadata {
  return {
    title: {
      default: title,
      template: '%s | RhinoQ',
    },
    description,
    keywords: [
      'Redis Job Queue',
      'RhinoQ',
      'Node.js Message Queue',
      'TypeScript Job Queue',
      'Distributed Task Scheduler',
      'BullMQ alternative',
      'Delayed Jobs',
      'Cloudflare Pages',
    ],
    authors: [{ name: 'RhinoQ Team' }],
    creator: 'RhinoQ Project',
    publisher: 'RhinoQ',
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: siteUrl,
      languages: {
        'en-US': `${siteUrl}?lang=en`,
        'vi-VN': `${siteUrl}?lang=vi`,
      },
    },
    openGraph: {
      title,
      description,
      url: siteUrl,
      siteName: 'RhinoQ',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: 'RhinoQ - High-Performance Redis Job Queue',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
      creator: '@rhinoq_dev',
    },
    icons,
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
  };
}
