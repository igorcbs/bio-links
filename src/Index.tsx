import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { LinkList } from './components/LinkList';
import { ProfileCard } from './components/ProfileCard';
import { SocialIcons } from './components/SocialIcons';
import { siteConfig } from './config';
import { componentTokens, resolveTheme } from './styles/tokens';

export default function Index() {
  const { profile, links, socialLinks } = siteConfig;
  const theme = resolveTheme(siteConfig.theme);
  const background = { backgroundColor: theme.colors.background };
  const pageStyle = [styles.page, { padding: theme.spacing.pagePadding }];
  const content = (
    <View style={[styles.column, { gap: theme.spacing.sectionGap }]}>
      <ProfileCard profile={profile} theme={theme} />
      <LinkList links={links} theme={theme} />
      {socialLinks && <SocialIcons socialLinks={socialLinks} theme={theme} />}
    </View>
  );

  if (Platform.OS === 'web') {
    return (
      <View role="main" style={[pageStyle, styles.webPage, background]}>
        {content}
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.nativePage, background]}>
      <ScrollView contentContainerStyle={pageStyle}>
        {content}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    alignItems: 'center',
  },
  webPage: {
    flexGrow: 1,
    flexShrink: 0,
  },
  nativePage: {
    flex: 1,
  },
  column: {
    width: '100%',
    maxWidth: componentTokens.page.maxWidth,
  },
});
