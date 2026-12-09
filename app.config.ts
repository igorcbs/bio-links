import type { ExpoConfig } from 'expo/config';
import { parseSiteUrl, siteUrlRequirement } from './src/urls.ts';

const siteAddress = process.env.BIO_LINKS_SITE_URL;
const siteUrl = parseSiteUrl(siteAddress);
if (siteAddress !== undefined && !siteUrl) {
  throw new Error(`BIO_LINKS_SITE_URL — ${siteUrlRequirement}`);
}
const basePath = siteUrl?.pathname.replace(/^\/+|\/+$/gu, '');

const config: ExpoConfig = {
  name: 'Bio Links',
  slug: 'bio-links',
  scheme: 'bio-links',
  plugins: ['expo-router'],
  web: {
    output: 'static',
  },
  ...(basePath && { experiments: { baseUrl: `/${basePath}` } }),
};

export default config;
