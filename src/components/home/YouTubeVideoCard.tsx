import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import type { YouTubeVideo } from '../../types/youtube';
import { CachedImage } from '../common/CachedImage';
import { timeAgo, formatNumber } from '../../utils/dateFormatter';
import { colors, spacing, borderRadius } from '../../theme';

interface YouTubeVideoCardProps {
  video: YouTubeVideo;
  onPress: (videoId: string, title: string) => void;
}

export const YouTubeVideoCard: React.FC<YouTubeVideoCardProps> = ({ video, onPress }) => {
  const thumbnail = video.snippet.thumbnails.high?.url
    || video.snippet.thumbnails.medium?.url
    || video.snippet.thumbnails.default.url;

  const viewCount = video.statistics?.viewCount
    ? formatNumber(parseInt(video.statistics.viewCount, 10))
    : null;

  const isLive = video.snippet.liveBroadcastContent === 'live';

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(video.id, video.snippet.title)}
      activeOpacity={0.8}
    >
      <View style={styles.thumbnailContainer}>
        <CachedImage uri={thumbnail} style={styles.thumbnail} />
        {isLive && (
          <View style={styles.liveBadge}>
            <Text variant="labelSmall" style={styles.liveText}>LIVE</Text>
          </View>
        )}
      </View>
      <View style={styles.info}>
        <Text variant="titleSmall" numberOfLines={2} style={styles.title}>
          {video.snippet.title}
        </Text>
        <View style={styles.meta}>
          {viewCount && (
            <Text variant="bodySmall" style={styles.metaText}>
              {viewCount} views
            </Text>
          )}
          <Text variant="bodySmall" style={styles.metaText}>
            {timeAgo(video.snippet.publishedAt)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
  },
  thumbnailContainer: {
    width: 160,
    height: 90,
  },
  thumbnail: {
    width: 160,
    height: 90,
  },
  liveBadge: {
    position: 'absolute',
    bottom: 4,
    left: 4,
    backgroundColor: colors.liveRed,
    borderRadius: borderRadius.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  liveText: {
    color: colors.white,
    fontWeight: '700',
    fontSize: 10,
  },
  info: {
    flex: 1,
    padding: spacing.sm,
    justifyContent: 'center',
  },
  title: {
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  meta: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  metaText: {
    color: colors.textTertiary,
    fontSize: 12,
  },
});
