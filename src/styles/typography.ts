import { Platform } from 'react-native';

import { defaultTheme, getTextMetrics } from './tokens';
import type { ResolvedTheme } from '../types';

export function textStyle(
  role: Parameters<typeof getTextMetrics>[0],
  fontSize: number,
  family: ResolvedTheme['typography']['textFontFamily'],
) {
  const fontFamily = typeof family === 'string'
    ? Platform.select({ web: `${family}, ${defaultTheme.typography.textFontFamily.web}`, default: family })
    : Platform.select(family);

  return { fontFamily, ...getTextMetrics(role, fontSize) };
}
