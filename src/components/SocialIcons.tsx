import { StyleSheet, View } from 'react-native';

import type { SocialIconsProps } from '../types';
import { LinkButton } from './LinkButton';

export function SocialIcons({ socialLinks, theme }: SocialIconsProps) {
  if (socialLinks.length === 0) {
    return null;
  }

  return (
    <View style={[styles.row, { gap: theme.spacing.linkGap }]}>
      {socialLinks.map((item) => (
        <LinkButton key={item.id} variant="social" item={item} theme={theme} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
});
