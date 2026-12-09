import { createRequire } from 'node:module';

import { siteConfig } from '../src/config.ts';
import { getThemeContrastPairs, resolveTheme } from '../src/styles/tokens.ts';
import { parseAbsoluteUrl, parseSiteUrl, siteUrlRequirement } from '../src/urls.ts';

const require = createRequire(import.meta.url);
const glyphs = require('@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json');
const errors = [];

const nonEmpty = (value) => typeof value === 'string' && value.trim().length > 0;
const hexColor = (value) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);
const positive = (value) => typeof value === 'number' && Number.isFinite(value) && value > 0;
const nonNegative = (value) => typeof value === 'number' && Number.isFinite(value) && value >= 0;

function check(condition, field, requirement) {
  if (!condition) errors.push(`${field} — ${requirement}`);
  return condition;
}

function checkObject(value, field) {
  return check(value !== null && typeof value === 'object' && !Array.isArray(value), field, 'informe um objeto.');
}

function checkHttps(value, field) {
  if (value !== undefined) {
    check(parseAbsoluteUrl(value, ['https:']), field, 'informe uma URL HTTPS absoluta sem credenciais.');
  }
}

function checkProfile(profile) {
  if (!checkObject(profile, 'profile')) return;

  for (const field of ['name', 'bio', 'avatarAlt']) {
    check(nonEmpty(profile[field]), `profile.${field}`, 'informe um texto não vazio.');
  }
  check(typeof profile.handle === 'string' && /^@[^@\s]+$/u.test(profile.handle), 'profile.handle', 'informe um identificador iniciado por @ e sem espaços.');
  check(['person', 'organization'].includes(profile.kind), 'profile.kind', 'use person ou organization.');
  checkHttps(profile.avatarUrl, 'profile.avatarUrl');
  if (profile.location !== undefined) {
    check(nonEmpty(profile.location), 'profile.location', 'informe uma localidade não vazia.');
  }
}

function checkLinks(items, field, ids) {
  if (!check(Array.isArray(items), field, 'informe uma lista.')) return;

  for (const [index, item] of items.entries()) {
    if (!checkObject(item, `${field}[${index}]`)) continue;
    const name = `${field}[${index}] (ID ${nonEmpty(item.id) ? JSON.stringify(item.id) : 'ausente'})`;
    if (check(nonEmpty(item.id), `${name}.id`, 'informe um identificador não vazio.')) {
      check(!ids.has(item.id), `${name}.id`, 'use um identificador único nas duas listas.');
      ids.add(item.id);
    }
    const hasTitle = check(nonEmpty(item.title), `${name}.title`, 'informe um título não vazio.');
    const hasLabel = check(nonEmpty(item.accessibilityLabel), `${name}.accessibilityLabel`, 'informe um rótulo não vazio.');
    if (field === 'links' && hasTitle && hasLabel) {
      const normalize = (text) => text.trim().replace(/\s+/gu, ' ').normalize('NFC').toLowerCase();
      check(normalize(item.accessibilityLabel).includes(normalize(item.title)), `${name}.accessibilityLabel`, 'inclua o título visível no rótulo.');
    }
    check(parseAbsoluteUrl(item.url, ['http:', 'https:']), `${name}.url`, 'informe uma URL HTTP ou HTTPS absoluta sem credenciais.');
    check(typeof item.icon === 'string' && Object.hasOwn(glyphs, item.icon), `${name}.icon`, 'use um nome disponível no Ionicons.');
    if (item.highlighted !== undefined) {
      check(typeof item.highlighted === 'boolean', `${name}.highlighted`, 'use true ou false.');
    }
  }
}

function checkFields(group, path, fields, predicate, requirement) {
  if (group === undefined || !checkObject(group, path)) return;
  for (const field of fields) {
    if (group[field] !== undefined) {
      check(predicate(group[field]), `${path}.${field}`, requirement);
    }
  }
}

function checkTheme(theme) {
  if (!checkObject(theme, 'theme')) return;

  const colorRequirement = 'informe uma cor opaca no formato #RRGGBB.';
  checkFields(theme.colors, 'theme.colors', ['primary', 'background', 'text', 'mutedText'], hexColor, colorRequirement);
  if (theme.buttons !== undefined && checkObject(theme.buttons, 'theme.buttons')) {
    for (const variant of ['standard', 'highlighted']) {
      checkFields(theme.buttons[variant], `theme.buttons.${variant}`, ['background', 'text'], hexColor, colorRequirement);
    }
  }
  if (theme.typography !== undefined && checkObject(theme.typography, 'theme.typography')) {
    checkFields(theme.typography, 'theme.typography', ['displayFontFamily', 'textFontFamily'], nonEmpty, 'informe uma família tipográfica não vazia.');
    checkFields(theme.typography, 'theme.typography', ['nameSize', 'bodySize', 'buttonSize'], positive, 'informe um número finito e positivo.');
  }
  checkFields(theme.spacing, 'theme.spacing', ['pagePadding', 'profileGap', 'linkGap', 'sectionGap'], nonNegative, 'informe um número finito e não negativo.');
}

function checkMeta(meta, siteUrl) {
  if (checkObject(meta, 'meta')) {
    for (const field of ['title', 'description']) {
      check(nonEmpty(meta[field]), `meta.${field}`, 'informe um texto não vazio.');
    }
    checkHttps(meta.ogImage, 'meta.ogImage');
    if (meta.ogImage !== undefined) {
      check(siteUrl !== undefined, 'BIO_LINKS_SITE_URL', 'defina a URL publicada quando meta.ogImage estiver presente.');
    }
  }
  if (siteUrl !== undefined) {
    check(parseSiteUrl(siteUrl), 'BIO_LINKS_SITE_URL', siteUrlRequirement);
  }
}

function luminance(hex) {
  const [red, green, blue] = hex.slice(1).match(/../g).map((channel) => {
    const srgb = Number.parseInt(channel, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

if (checkObject(siteConfig, 'siteConfig')) {
  const ids = new Set();
  checkProfile(siteConfig.profile);
  checkLinks(siteConfig.links, 'links', ids);
  if (siteConfig.socialLinks !== undefined) checkLinks(siteConfig.socialLinks, 'socialLinks', ids);
  checkTheme(siteConfig.theme);
  checkMeta(siteConfig.meta, process.env.BIO_LINKS_SITE_URL);
}

if (errors.length === 0) {
  const theme = resolveTheme(siteConfig.theme);
  for (const { label, foreground, background, minimum } of getThemeContrastPairs(theme, siteConfig)) {
    const values = [luminance(foreground), luminance(background)];
    const ratio = (Math.max(...values) + 0.05) / (Math.min(...values) + 0.05);
    check(ratio >= minimum, label, `contraste ${ratio.toFixed(2)}:1 entre ${foreground} e ${background}. Mínimo AA de ${minimum.toFixed(1)}:1.`);
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Configuração e contraste do tema validados.');
}
