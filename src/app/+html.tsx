import { useServerDocumentContext } from 'expo-router/html';
import { Fragment } from 'react';

import { siteConfig } from '../config';
import { getPageMetadata } from '../metadata';
import { resolveTheme } from '../styles/tokens';
import { getWebIconFont } from '../styles/web-icon-fonts';
import type { HtmlDocumentProps } from '../types';
import { getSiteBasePath, parseSiteUrl } from '../urls';

export default function HtmlDocument({ children }: HtmlDocumentProps) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  const siteAddress = process.env.BIO_LINKS_SITE_URL;
  const metadata = getPageMetadata(siteConfig, siteAddress);
  const jsonLd = JSON.stringify(metadata.jsonLd).replace(/</g, '\\u003c');
  const { colors } = resolveTheme(siteConfig.theme);
  const basePath = getSiteBasePath(parseSiteUrl(siteAddress));
  const links = [...siteConfig.links, ...(siteConfig.socialLinks ?? [])];
  const iconFonts = new Set(links.map(({ icon }) => getWebIconFont(icon)));

  return (
    <html lang="pt-BR" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {Array.from(iconFonts, ({ family, path }) => {
          const fontUrl = basePath + path;
          return (
            <Fragment key={family}>
              <link rel="preload" href={fontUrl} as="font" type="font/woff2" crossOrigin="anonymous" />
              <style>{`@font-face{font-family:${family};src:url(${JSON.stringify(fontUrl)}) format("woff2");font-display:block}`}</style>
            </Fragment>
          );
        })}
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
