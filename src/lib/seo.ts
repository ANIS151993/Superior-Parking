import type { Metadata } from 'next';
import { business } from '../data/business';

export const businessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: business.name,
  url: business.site + '/',
  telephone: business.phone.number,
  image: business.site + '/og-image.png',
  address: {
    '@type': 'PostalAddress',
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    addressRegion: business.address.state,
    postalCode: business.address.zip,
    addressCountry: business.address.country,
  },
};

export const publicRoutes = ['/', '/parking-rates/', '/monthly-parking/', '/location/', '/contact/', '/privacy/'];

export function pageMetadata(title: string, description: string, path: string, noindex = false): Metadata {
  const pageTitle = `${title} | ${business.name}`;
  const canonical = new URL(path, business.site);
  return {
    title: pageTitle,
    description,
    ...(noindex ? { robots: { index: false } } : { alternates: { canonical } }),
    openGraph: {
      type: 'website',
      title: pageTitle,
      description,
      siteName: business.name,
      ...(noindex ? {} : { url: canonical }),
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Superior Parking logo next to a photo of the garage exterior' }],
    },
    twitter: { card: 'summary_large_image' },
  };
}
