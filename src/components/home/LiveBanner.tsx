import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { YouTubeVideo } from '../../types/youtube';
import { colors, spacing, borderRadius } from '../../theme';

interface LiveBannerProps {
  video: YouTubeVideo;
  onPress: () => void;
}

export const LiveBanner: React.FC<LiveBannerProps> = ({ video, onPress }) => {
  const { t } = useTranslation();
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [pulseAnim]);

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.container}>
        <View style={styles.liveIndicator}>
          <Animated.View style={[styles.dot, { opacity: pulseAnim }]} />
          <Text variant="labelLarge" style={styles.liveText}>
            {t('home.liveNow')}
          </Text>
        </View>
        <Text variant="titleMedium" style={styles.title} numberOfLines={1}>
          {video.snippet.title}
        </Text>
        <Text variant="labelMedium" style={styles.watchText}>
          {t('home.watchLive')} →
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1A0505',
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    padding: spacing.md,
    borderRadius: borderRadius.lg,
    borderWidth: 1,
    borderColor: 'rgba(255,0,0,0.15)',
  },
  liveIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: colors.liveRed,
  },
  liveText: {
    color: colors.liveRed,
    fontWeight: '700',
    letterSpacing: 2,
  },
  title: {
    color: colors.cream,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  watchText: {
    color: colors.warmGray,
    fontWeight: '600',
  },
});
