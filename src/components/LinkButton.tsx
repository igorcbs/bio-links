import { Ionicons } from '@react-native-vector-icons/ionicons';
import { Link } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AccessibilityInfo, Animated, Linking, Platform, Pressable, StyleSheet, Text, View } from 'react-native';

import { componentTokens, getButtonColors } from '../styles/tokens';
import { textStyle } from '../styles/typography';
import type { LinkButtonProps } from '../types';

const { button } = componentTokens;
const iconSize = 20;
const isWeb = Platform.OS === 'web';

export function LinkButton({ item, theme, variant }: LinkButtonProps) {
  const [pressed, setPressed] = useState(false);
  const [showIcon, setShowIcon] = useState(!isWeb);
  const [scale] = useState(() => new Animated.Value(1));
  const canAnimate = useRef(false);

  useEffect(() => {
    function updatePreference(reduced: boolean) {
      canAnimate.current = !reduced;
      if (reduced) {
        scale.stopAnimation();
        scale.setValue(1);
      }
    }

    if (isWeb) {
      // Reserve o espaço do glifo durante a hidratação e carregue a fonte no cliente.
      setShowIcon(true);
      const media = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onChange = () => updatePreference(media.matches);
      media.addEventListener('change', onChange);
      onChange();
      return () => {
        media.removeEventListener('change', onChange);
        scale.stopAnimation();
      };
    }

    let awaitingInitialPreference = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (reduced) => {
      awaitingInitialPreference = false;
      updatePreference(reduced);
    });
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (awaitingInitialPreference) {
        updatePreference(reduced);
      }
    }).catch(() => {
      // Sem uma preferência confirmada, o botão mantém o feedback estático.
    });
    return () => {
      awaitingInitialPreference = false;
      subscription.remove();
      scale.stopAnimation();
    };
  }, [scale]);

  function changePress(nextPressed: boolean) {
    setPressed(nextPressed);
    if (canAnimate.current) {
      Animated.timing(scale, {
        toValue: nextPressed ? 0.97 : 1,
        duration: 120,
        useNativeDriver: !isWeb,
        isInteraction: false,
      }).start();
    }
  }

  const isList = variant === 'list';
  const palette = getButtonColors(theme, Boolean(item.highlighted), pressed);
  const style = [
    styles.button,
    isList ? styles.listButton : styles.socialButton,
    { backgroundColor: palette.background, borderColor: palette.borderColor },
  ];
  const content = (
    <Animated.View style={[styles.content, { transform: [{ scale }] }]}>
      <View
        aria-hidden
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        pointerEvents="none"
        style={styles.icon}
      >
        {showIcon && (
          <Ionicons name={item.icon} color={palette.text} size={iconSize} allowFontScaling={false} />
        )}
      </View>
      {isList && (
        <Text style={[
          styles.title,
          textStyle('button', theme.typography.buttonSize, theme.typography.textFontFamily),
          { color: palette.text },
        ]}>
          {item.title}
        </Text>
      )}
    </Animated.View>
  );

  if (isWeb) {
    return (
      <View
        onPointerDown={() => changePress(true)}
        onPointerUp={() => changePress(false)}
        onPointerCancel={() => changePress(false)}
        onPointerLeave={() => changePress(false)}
      >
        <Link
          href={item.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={item.accessibilityLabel}
          style={[style, styles.anchor]}
        >
          {content}
        </Link>
      </View>
    );
  }

  async function openDestination() {
    try {
      await Linking.openURL(item.url);
    } catch {
      // O botão continua disponível para uma nova tentativa.
    }
  }

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={item.accessibilityLabel}
      onPress={openDestination}
      onPressIn={() => changePress(true)}
      onPressOut={() => changePress(false)}
      style={style}
    >
      {content}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    minHeight: button.minTouchSize,
    minWidth: button.minTouchSize,
    borderRadius: button.borderRadius,
    borderWidth: button.standard.borderWidth,
  },
  listButton: {
    paddingVertical: button.paddingVertical,
    paddingHorizontal: button.paddingHorizontal,
  },
  socialButton: {
    padding: button.paddingVertical,
  },
  anchor: {
    textDecorationLine: 'none',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 0,
  },
  icon: {
    alignItems: 'center',
    justifyContent: 'center',
    width: iconSize,
    height: iconSize,
  },
  title: {
    flexShrink: 1,
    minWidth: 0,
    marginStart: button.paddingVertical,
  },
});
