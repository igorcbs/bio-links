import { View } from 'react-native';

import type { LinkListProps } from '../types';
import { LinkButton } from './LinkButton';

export function LinkList({ links, theme }: LinkListProps) {
  if (links.length === 0) {
    return null;
  }

  return (
    <View style={{ gap: theme.spacing.linkGap }}>
      {links.map((item) => (
        <LinkButton key={item.id} variant="list" item={item} theme={theme} />
      ))}
    </View>
  );
}
