import type { SiteConfig } from './types';

export function getPageMetadata({ profile, meta }: SiteConfig, siteUrl?: string) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    mainEntity: {
      '@type': profile.kind === 'person' ? 'Person' : 'Organization',
      name: profile.name,
      alternateName: profile.handle,
      description: profile.bio,
    },
    ...(profile.location && { contentLocation: { '@type': 'Place', name: profile.location } }),
  };

  if (meta.ogImage && !siteUrl) {
    throw new Error('Defina BIO_LINKS_SITE_URL para exportar meta.ogImage.');
  }

  const openGraph = meta.ogImage && siteUrl ? {
    'og:title': meta.title,
    'og:description': meta.description,
    'og:type': 'website',
    'og:image': meta.ogImage,
    'og:url': siteUrl,
  } : {};

  return { title: meta.title, description: meta.description, jsonLd, openGraph };
}
