import type { ResolvedTheme, SiteConfig, Theme } from '../types';

export const webIconFont = {
  family: 'BioLinksIonicons',
  path: '/fonts/ionicons-14.0.0.woff2',
} as const;

// Valores de referência em design-system.md.
const colors = {
  canvas: '#010102',
  surface: '#0f1011',
  hairline: '#23252a',
  primary: '#5e6ad2',
  primaryPressed: '#5e69d1',
  onPrimary: '#ffffff',
  ink: '#f7f8f8',
  inkMuted: '#d0d6e0',
} as const;

const spacing = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
} as const;

const systemFontFamilies = {
  android: 'sans-serif',
  ios: 'System',
  web: '"SF Pro Display", -apple-system, system-ui, "Segoe UI", Roboto, sans-serif',
} as const;

export const typographyTokens = {
  headline: { fontSize: 28, fontWeight: 600, lineHeightMultiplier: 1.2, letterSpacing: -0.6 },
  body: { fontSize: 16, fontWeight: 400, lineHeightMultiplier: 1.5, letterSpacing: -0.05 },
  button: { fontSize: 14, fontWeight: 500, lineHeightMultiplier: 1.2, letterSpacing: 0 },
} as const;

export const componentTokens = {
  page: { maxWidth: 480 },
  profileCard: {
    backgroundColor: colors.surface,
    borderColor: colors.hairline,
    borderWidth: 1,
    borderRadius: 12,
    padding: spacing.lg,
  },
  button: {
    minTouchSize: 44,
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 14,
    standard: { borderColor: colors.hairline, borderWidth: 1 },
    highlighted: { pressedBackground: colors.primaryPressed },
  },
  avatar: {
    size: 40,
    borderRadius: 9999,
    backgroundColor: colors.canvas,
  },
} as const;

export const defaultTheme = {
  colors: {
    primary: colors.primary,
    background: colors.canvas,
    text: colors.ink,
    mutedText: colors.inkMuted,
  },
  buttons: {
    standard: { background: colors.surface, text: colors.ink },
    highlighted: { background: colors.primary, text: colors.onPrimary },
  },
  typography: {
    displayFontFamily: systemFontFamilies,
    textFontFamily: systemFontFamilies,
    nameSize: typographyTokens.headline.fontSize,
    bodySize: typographyTokens.body.fontSize,
    buttonSize: typographyTokens.button.fontSize,
  },
  spacing: {
    pagePadding: spacing.md,
    profileGap: spacing.sm,
    linkGap: spacing.xs,
    sectionGap: spacing.lg,
  },
} as const satisfies ResolvedTheme;

export function resolveTheme(theme: Theme): ResolvedTheme {
  const { colors, buttons, typography, spacing } = theme;
  const primary = colors?.primary ?? defaultTheme.colors.primary;

  return {
    colors: {
      primary,
      background: colors?.background ?? defaultTheme.colors.background,
      text: colors?.text ?? defaultTheme.colors.text,
      mutedText: colors?.mutedText ?? defaultTheme.colors.mutedText,
    },
    buttons: {
      standard: {
        background: buttons?.standard?.background ?? defaultTheme.buttons.standard.background,
        text: buttons?.standard?.text ?? defaultTheme.buttons.standard.text,
      },
      highlighted: {
        background: buttons?.highlighted?.background ?? primary,
        text: buttons?.highlighted?.text ?? defaultTheme.buttons.highlighted.text,
      },
    },
    typography: {
      displayFontFamily: typography?.displayFontFamily ?? defaultTheme.typography.displayFontFamily,
      textFontFamily: typography?.textFontFamily ?? defaultTheme.typography.textFontFamily,
      nameSize: typography?.nameSize ?? defaultTheme.typography.nameSize,
      bodySize: typography?.bodySize ?? defaultTheme.typography.bodySize,
      buttonSize: typography?.buttonSize ?? defaultTheme.typography.buttonSize,
    },
    spacing: {
      pagePadding: spacing?.pagePadding ?? defaultTheme.spacing.pagePadding,
      profileGap: spacing?.profileGap ?? defaultTheme.spacing.profileGap,
      linkGap: spacing?.linkGap ?? defaultTheme.spacing.linkGap,
      sectionGap: spacing?.sectionGap ?? defaultTheme.spacing.sectionGap,
    },
  };
}

export function getTextMetrics(role: keyof typeof typographyTokens, fontSize: number) {
  const { fontWeight, letterSpacing, lineHeightMultiplier } = typographyTokens[role];
  return { fontSize, fontWeight, letterSpacing, lineHeight: fontSize * lineHeightMultiplier };
}

export function getButtonColors(theme: ResolvedTheme, highlighted: boolean, pressed: boolean) {
  const { button } = componentTokens;
  if (!highlighted) {
    return {
      ...theme.buttons.standard,
      borderColor: pressed ? theme.colors.mutedText : button.standard.borderColor,
    };
  }

  const palette = theme.buttons.highlighted;
  const usesPrimarySurface = palette.background.toLowerCase() === defaultTheme.buttons.highlighted.background;
  return {
    text: palette.text,
    background: pressed && usesPrimarySurface ? button.highlighted.pressedBackground : palette.background,
    borderColor: pressed && !usesPrimarySurface ? palette.text : 'transparent',
  };
}

function textContrastMinimum(role: keyof typeof typographyTokens, size: number) {
  const { fontSize, fontWeight } = getTextMetrics(role, size);
  return fontSize >= 24 || (fontWeight >= 700 && fontSize >= 14 * 96 / 72) ? 3 : 4.5;
}

interface ContrastPair {
  label: string;
  foreground: string;
  background: string;
  minimum: number;
}

export function getThemeContrastPairs(theme: ResolvedTheme, { links, socialLinks }: SiteConfig) {
  const { colors, typography } = theme;
  const card = componentTokens.profileCard.backgroundColor;
  const bodyMinimum = textContrastMinimum('body', typography.bodySize);
  const pairs: ContrastPair[] = [
    { label: 'Nome do perfil', foreground: colors.text, background: card, minimum: textContrastMinimum('headline', typography.nameSize) },
    { label: 'Bio', foreground: colors.text, background: card, minimum: bodyMinimum },
    { label: 'Handle e localidade', foreground: colors.mutedText, background: card, minimum: bodyMinimum },
    { label: 'Iniciais do avatar em caso de falha', foreground: colors.text, background: componentTokens.avatar.backgroundColor, minimum: 4.5 },
  ];

  for (const highlighted of [false, true]) {
    const hasTitle = links.some((item) => Boolean(item.highlighted) === highlighted);
    const hasSocialIcon = socialLinks?.some((item) => Boolean(item.highlighted) === highlighted);
    if (!hasTitle && !hasSocialIcon) continue;

    const variant = highlighted ? 'Botão destacado' : 'Botão padrão';
    const minimum = hasTitle ? textContrastMinimum('button', typography.buttonSize) : 3;
    for (const pressed of [false, true]) {
      const state = pressed ? 'pressionado' : 'repouso e hover';
      const { text, background, borderColor } = getButtonColors(theme, highlighted, pressed);
      pairs.push({ label: `${variant} (${state})`, foreground: text, background, minimum });
      if (pressed && borderColor !== 'transparent') {
        pairs.push({ label: `${variant} (borda ao pressionar)`, foreground: borderColor, background, minimum: 3 });
      }
    }
  }

  return pairs;
}
