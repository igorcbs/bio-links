import glyphs from '@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json';
import { Text } from 'react-native';

import { webIconFont } from '../styles/tokens';
import type { LinkIconProps } from '../types';

export function LinkIcon({ name, color, size }: LinkIconProps) {
  return (
    <Text style={{ color, fontSize: size, fontFamily: webIconFont.family }}>
      {String.fromCodePoint(glyphs[name])}
    </Text>
  );
}
