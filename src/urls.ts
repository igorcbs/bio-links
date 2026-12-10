export function parseAbsoluteUrl(value: unknown, protocols: readonly string[]): URL | null {
  if (typeof value !== 'string' || /[\s\\\x00-\x1f\x7f]|%(?![0-9a-f]{2})/iu.test(value)) return null;

  const authority = /^[a-z][a-z\d+.-]*:\/\/([^/?#]+)/iu.exec(value)?.[1];
  if (!authority || authority.includes('@')) return null;

  const url = URL.parse(value);
  return url?.hostname && protocols.includes(url.protocol) && !url.username && !url.password ? url : null;
}

export function parseSiteUrl(value: string | undefined): URL | null {
  if (value === undefined || /[?#]/u.test(value)) return null;
  return parseAbsoluteUrl(value, ['https:']);
}

export function getSiteBasePath(siteUrl: URL | null): string {
  const path = siteUrl?.pathname.replace(/^\/+|\/+$/gu, '');
  return path ? `/${path}` : '';
}

export const siteUrlRequirement = 'informe uma URL HTTPS absoluta sem credenciais, consulta ou fragmento.';
