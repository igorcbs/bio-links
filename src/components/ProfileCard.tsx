import { useState } from 'react';
import { Image, Platform, StyleSheet, Text, View } from 'react-native';

import { componentTokens } from '../styles/tokens';
import { textStyle } from '../styles/typography';
import type { ProfileAvatarProps, ProfileCardProps } from '../types';

const localAvatar: number = require('../assets/avatar.jpg');
const { avatar, profileCard } = componentTokens;

function ProfileAvatar({ name, url, alt, textColor }: ProfileAvatarProps) {
  const [failed, setFailed] = useState(false);
  const source = url ? { uri: url } : localAvatar;

  if (failed) {
    const initials = name.trim().split(/\s+/u).slice(0, 2)
      .map((word) => Array.from(word)[0]).join('').toLocaleUpperCase();

    return (
      <View
        aria-hidden
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.avatar, styles.avatarFallback]}
      >
        <Text allowFontScaling={false} style={[styles.initials, { color: textColor }]}>
          {initials}
        </Text>
      </View>
    );
  }

  return (
    <Image
      source={source}
      defaultSource={Platform.OS === 'web' ? source : undefined}
      accessibilityLabel={alt}
      accessible={Platform.OS === 'web' ? undefined : true}
      onError={() => setFailed(true)}
      resizeMode="cover"
      style={styles.avatar}
    />
  );
}

export function ProfileCard({ profile, theme }: ProfileCardProps) {
  const { typography, colors, spacing } = theme;
  const bodyStyle = textStyle('body', typography.bodySize, typography.textFontFamily);

  return (
    <View style={[styles.card, { gap: spacing.profileGap }]}>
      <View style={[styles.identity, { gap: spacing.profileGap }]}>
        <ProfileAvatar
          key={profile.avatarUrl ?? 'default'}
          name={profile.name}
          url={profile.avatarUrl}
          alt={profile.avatarAlt}
          textColor={colors.text}
        />
        <View style={styles.identityText}>
          <Text
            accessibilityRole="header"
            style={[
              textStyle('headline', typography.nameSize, typography.displayFontFamily),
              { color: colors.text },
            ]}
          >
            {profile.name}
          </Text>
          <Text style={[bodyStyle, { color: colors.mutedText }]}>{profile.handle}</Text>
        </View>
      </View>
      <Text style={[bodyStyle, { color: colors.text }]}>{profile.bio}</Text>
      {profile.location && (
        <Text style={[bodyStyle, { color: colors.mutedText }]}>{profile.location}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: profileCard,
  identity: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  identityText: {
    flex: 1,
    minWidth: 0,
  },
  avatar: {
    width: avatar.size,
    height: avatar.size,
    borderRadius: avatar.borderRadius,
    backgroundColor: avatar.backgroundColor,
    flexShrink: 0,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    fontWeight: '600',
    textAlign: 'center',
  },
});
