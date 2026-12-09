import { parseSiteUrl, siteUrlRequirement } from '../src/urls.ts';

const siteAddress = process.env.BIO_LINKS_SITE_URL;
if (!parseSiteUrl(siteAddress)) {
  const detail = siteAddress === undefined ? 'defina a URL pública antes de publicar.' : siteUrlRequirement;
  console.error(`BIO_LINKS_SITE_URL — ${detail}`);
  process.exitCode = 1;
}
