import type { Ionicons } from '@react-native-vector-icons/ionicons';
import type { ComponentProps, ReactNode } from 'react';

export type IoniconName = ComponentProps<typeof Ionicons>['name'];

export interface Profile {
  name: string;
  handle: string;
  bio: string;
  avatarUrl?: string;
  avatarAlt: string;
  location?: string;
  kind: 'person' | 'organization';
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  icon: IoniconName;
  accessibilityLabel: string;
  highlighted?: boolean;
}

export interface Meta {
  title: string;
  description: string;
  ogImage?: string;
}

export interface SiteConfig {
  profile: Profile;
  links: readonly LinkItem[];
  socialLinks?: readonly LinkItem[];
  theme: Theme;
  meta: Meta;
}

interface ThemeColors {
  primary?: string;
  background?: string;
  text?: string;
  mutedText?: string;
}

interface ThemeButtonColors {
  background?: string;
  text?: string;
}

interface ThemeButtons {
  standard?: ThemeButtonColors;
  highlighted?: ThemeButtonColors;
}

interface ThemeTypography {
  displayFontFamily?: string;
  textFontFamily?: string;
  nameSize?: number;
  bodySize?: number;
  buttonSize?: number;
}

interface ThemeSpacing {
  pagePadding?: number;
  profileGap?: number;
  linkGap?: number;
  sectionGap?: number;
}

export interface Theme {
  colors?: ThemeColors;
  buttons?: ThemeButtons;
  typography?: ThemeTypography;
  spacing?: ThemeSpacing;
}

interface PlatformFontFamilies {
  readonly android: string;
  readonly ios: string;
  readonly web: string;
}

export interface ResolvedTheme {
  colors: Required<ThemeColors>;
  buttons: {
    standard: Required<ThemeButtonColors>;
    highlighted: Required<ThemeButtonColors>;
  };
  typography: {
    displayFontFamily: string | PlatformFontFamilies;
    textFontFamily: string | PlatformFontFamilies;
    nameSize: number;
    bodySize: number;
    buttonSize: number;
  };
  spacing: Required<ThemeSpacing>;
}

export interface ProfileCardProps {
  profile: Profile;
  theme: ResolvedTheme;
}

export interface ProfileAvatarProps {
  name: string;
  url?: string;
  alt: string;
  textColor: string;
}

export interface LinkListProps {
  links: readonly LinkItem[];
  theme: ResolvedTheme;
}

export interface SocialIconsProps {
  socialLinks: readonly LinkItem[];
  theme: ResolvedTheme;
}

export interface ListLinkButtonProps {
  variant: 'list';
  item: LinkItem;
  theme: ResolvedTheme;
}

export interface SocialLinkButtonProps {
  variant: 'social';
  item: LinkItem;
  theme: ResolvedTheme;
}

export type LinkButtonProps = ListLinkButtonProps | SocialLinkButtonProps;

export interface LinkIconProps {
  name: IoniconName;
  color: string;
  size: number;
}

export interface HtmlDocumentProps {
  children: ReactNode;
}
