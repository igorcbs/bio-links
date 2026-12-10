import { useServerDocumentContext } from 'expo-router/html';

import { siteConfig } from '../config';
import { getPageMetadata } from '../metadata';
import { resolveTheme, webIconFont } from '../styles/tokens';
import type { HtmlDocumentProps } from '../types';
import { getSiteBasePath, parseSiteUrl } from '../urls';

export default function HtmlDocument({ children }: HtmlDocumentProps) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  const siteAddress = process.env.BIO_LINKS_SITE_URL;
  const metadata = getPageMetadata(siteConfig, siteAddress);
  const jsonLd = JSON.stringify(metadata.jsonLd).replace(/</g, '\\u003c');
  const { colors } = resolveTheme(siteConfig.theme);
  const hasIcons = siteConfig.links.length > 0 || Boolean(siteConfig.socialLinks?.length);
  const fontUrl = getSiteBasePath(parseSiteUrl(siteAddress)) + webIconFont.path;

  return (
    <html lang="pt-BR" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {hasIcons && (
          <>
            <link rel="preload" href={fontUrl} as="font" type="font/woff2" crossOrigin="anonymous" />
            <style>{`@font-face{font-family:${webIconFont.family};src:url(${JSON.stringify(fontUrl)}) format("woff2");font-display:block}`}</style>
          </>
        )}
        <title>{metadata.title}</title>
        <meta name="description" content={metadata.description} />
        {Object.entries(metadata.openGraph).map(([property, content]) => (
          <meta key={property} property={property} content={content} />
        ))}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
        {headNodes}
      </head>
      <body {...bodyAttributes} style={{ ...bodyAttributes?.style, backgroundColor: colors.background }}>
        {children}
        {bodyNodes}
      </body>
    </html>
  );
}
