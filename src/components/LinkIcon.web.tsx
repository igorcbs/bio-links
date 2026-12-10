import glyphs from '@react-native-vector-icons/ionicons/glyphmaps/Ionicons.json';
import { Text } from 'react-native';

import { getWebIconFont } from '../styles/web-icon-fonts';
import type { LinkIconProps } from '../types';

export function LinkIcon({ name, color, size }: LinkIconProps) {
  return (
    <Text style={{ color, fontSize: size, fontFamily: getWebIconFont(name).family }}>
      {String.fromCodePoint(glyphs[name])}
    </Text>
  );
}
