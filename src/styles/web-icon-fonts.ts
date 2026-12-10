import type { IoniconName } from '../types';

const compactIcons = new Set<IoniconName>([
  'compass-outline',
  'accessibility-outline',
  'globe-outline',
  'logo-github',
  'logo-youtube',
]);

const compactFont = {
  family: 'BioLinksIoniconsCompact',
  path: '/fonts/ionicons-14.0.0-compact.woff2',
} as const;

const completeFont = {
  family: 'BioLinksIonicons',
  path: '/fonts/ionicons-14.0.0.woff2',
} as const;

export function getWebIconFont(icon: IoniconName) {
  return compactIcons.has(icon) ? compactFont : completeFont;
}
