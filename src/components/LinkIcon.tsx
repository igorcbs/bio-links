import { Ionicons } from '@react-native-vector-icons/ionicons';

import type { LinkIconProps } from '../types';

export function LinkIcon({ name, color, size }: LinkIconProps) {
  return <Ionicons name={name} color={color} size={size} allowFontScaling={false} />;
}
