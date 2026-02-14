import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from 'react-native-paper';
import type { InstagramPost } from '../../types/instagram';
import { CachedImage } from '../common/CachedImage';
import { formatNumber } from '../../utils/dateFormatter';
import { colors, spacing, borderRadius } from '../../theme';

interface InstagramPostCardProps {
  post: InstagramPost;
  onPress: (postId: string) => void;
}

const CARD_WIDTH = 200;
const CARD_IMAGE_HEIGHT = 200;

export const InstagramPostCard: React.FC<InstagramPostCardProps> = ({ post, onPress }) => {
  const imageUri = post.media_type === 'VIDEO'
    ? post.thumbnail_url || post.media_url
    : post.media_url;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={() => onPress(post.id)}
      activeOpacity={0.8}
    >
      <CachedImage uri={imageUri} style={styles.image} />
      {post.media_type === 'CAROUSEL_ALBUM' && (
        <View style={styles.carouselBadge}>
          <Text variant="labelSmall" style={styles.badgeText}>
            {post.children?.length || 0}+
          </Text>
        </View>
      )}
      {post.media_type === 'VIDEO' && (
        <View style={styles.videoBadge}>
          <Text variant="labelSmall" style={styles.badgeText}>▶</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text variant="bodySmall" numberOfLines={2} style={styles.caption}>
          {post.caption}
        </Text>
        <View style={styles.stats}>
          <Text variant="labelSmall" style={styles.stat}>
            ♥ {formatNumber(post.like_count)}
          </Text>
          <Text variant="labelSmall" style={styles.stat}>
            💬 {formatNumber(post.comments_count)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: CARD_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  image: {
    width: CARD_WIDTH,
    height: CARD_IMAGE_HEIGHT,
  },
  carouselBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: borderRadius.sm,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  videoBadge: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    backgroundColor: 'rgba(0,0,0,0.6)',
    borderRadius: borderRadius.round,
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: colors.white,
    fontWeight: '600',
  },
  info: {
    padding: spacing.sm,
  },
  caption: {
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  stats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  stat: {
    color: colors.textTertiary,
  },
});
