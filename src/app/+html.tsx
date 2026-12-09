import { useServerDocumentContext } from 'expo-router/html';

import { siteConfig } from '../config';
import { getPageMetadata } from '../metadata';
import { resolveTheme } from '../styles/tokens';
import type { HtmlDocumentProps } from '../types';

export default function HtmlDocument({ children }: HtmlDocumentProps) {
  const { htmlAttributes, bodyAttributes, headNodes, bodyNodes } = useServerDocumentContext();
  const metadata = getPageMetadata(siteConfig, process.env.BIO_LINKS_SITE_URL);
  const jsonLd = JSON.stringify(metadata.jsonLd).replace(/</g, '\\u003c');
  const { colors } = resolveTheme(siteConfig.theme);

  return (
    <html lang="pt-BR" {...htmlAttributes}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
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
