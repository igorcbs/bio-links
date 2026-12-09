import { readFile } from 'node:fs/promises';
import { isDeepStrictEqual } from 'node:util';
import { parse } from 'parse5';

import { siteConfig } from '../src/config.ts';
import { getPageMetadata } from '../src/metadata.ts';

const errors = [];
const attribute = (node, name) => node.attrs?.find((item) => item.name === name)?.value;
const text = (node) => node.childNodes.map((child) => child.value ?? '').join('');

function collectElements(node, elements) {
  if (node.tagName) elements.push(node);
  for (const child of node.childNodes ?? []) collectElements(child, elements);
}

function checkUniqueInHead(name, matches) {
  if (matches.length !== 1) {
    errors.push(`${name} — esperado exatamente um elemento, encontrados ${matches.length}.`);
    return undefined;
  }
  const [node] = matches;
  if (node.parentNode?.tagName !== 'head') {
    errors.push(`${name} — o elemento deve estar no <head>.`);
  }
  return node;
}

function checkValue(name, actual, expected) {
  if (!isDeepStrictEqual(actual, expected)) {
    errors.push(`${name} — esperado ${JSON.stringify(expected)}, encontrado ${JSON.stringify(actual)}.`);
  }
}

function validateHtml(html, metadata) {
  const elements = [];
  collectElements(parse(html), elements);
  const metas = elements.filter((node) => node.tagName === 'meta');
  const title = checkUniqueInHead('<title>', elements.filter((node) => node.tagName === 'title'));
  if (title) checkValue('<title>', text(title), metadata.title);

  const description = checkUniqueInHead('Meta descrição', metas.filter(
    (node) => attribute(node, 'name')?.toLowerCase() === 'description',
  ));
  if (description) checkValue('Meta descrição', attribute(description, 'content'), metadata.description);

  const jsonLd = checkUniqueInHead('JSON-LD', elements.filter(
    (node) => node.tagName === 'script' && attribute(node, 'type')?.trim().toLowerCase() === 'application/ld+json',
  ));
  if (jsonLd) {
    try {
      checkValue('JSON-LD do perfil', JSON.parse(text(jsonLd)), metadata.jsonLd);
    } catch (error) {
      errors.push(`JSON-LD inválido — ${error.message}`);
    }
  }

  const openGraph = metas.filter((node) => attribute(node, 'property')?.startsWith('og:'));
  const expected = Object.entries(metadata.openGraph);
  if (expected.length === 0 && openGraph.length > 0) {
    errors.push('Open Graph — remova as tags OG quando meta.ogImage estiver ausente.');
  }
  for (const [property, value] of expected) {
    const node = checkUniqueInHead(property, openGraph.filter((tag) => attribute(tag, 'property') === property));
    if (node) checkValue(property, attribute(node, 'content'), value);
  }
}

try {
  const metadata = getPageMetadata(siteConfig, process.env.BIO_LINKS_SITE_URL);
  const html = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8');
  validateHtml(html, metadata);
} catch (error) {
  errors.push(`dist/index.html — ${error.message}`);
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Metadados de dist/index.html validados.');
}
