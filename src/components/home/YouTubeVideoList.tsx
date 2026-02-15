import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { YouTubeVideo } from '../../types/youtube';
import { YouTubeVideoCard } from './YouTubeVideoCard';
import { colors, spacing } from '../../theme';

interface YouTubeVideoListProps {
  videos: YouTubeVideo[];
  onVideoPress: (videoId: string, title: string) => void;
}

export const YouTubeVideoList: React.FC<YouTubeVideoListProps> = ({ videos, onVideoPress }) => {
  const { t } = useTranslation();

  if (videos.length === 0) {
    return (
      <View style={styles.empty}>
        <Text variant="bodyMedium" style={styles.emptyText}>
          {t('home.noYouTubeVideos')}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {videos.map(video => (
        <YouTubeVideoCard
          key={video.id}
          video={video}
          onPress={onVideoPress}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.md,
    gap: spacing.sm,
  },
  empty: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.olive,
  },
});
