import React, { useEffect } from 'react';
import { View, ScrollView, StyleSheet, Dimensions, Image } from 'react-native';
import { Text, Chip } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../navigation/types';
import { useInstagramStore } from '../../stores/useInstagramStore';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { timeAgo, formatNumber } from '../../utils/dateFormatter';
import { colors, spacing } from '../../theme';

type Props = NativeStackScreenProps<HomeStackParamList, 'PostDetail'>;

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const PostDetailScreen: React.FC<Props> = ({ route }) => {
  const { postId } = route.params;
  const { t } = useTranslation();
  const { selectedPost, loadPost } = useInstagramStore();

  useEffect(() => {
    loadPost(postId);
  }, [postId, loadPost]);

  if (!selectedPost) {
    return <LoadingSpinner />;
  }

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: selectedPost.media_url }}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.content}>
        <View style={styles.meta}>
          <Chip icon="heart" compact style={styles.chip}>
            {formatNumber(selectedPost.like_count)}
          </Chip>
          <Chip icon="comment" compact style={styles.chip}>
            {formatNumber(selectedPost.comments_count)}
          </Chip>
          {selectedPost.media_type === 'CAROUSEL_ALBUM' && selectedPost.children && (
            <Chip icon="image-multiple" compact style={styles.chip}>
              {t('home.images', { count: selectedPost.children.length })}
            </Chip>
          )}
        </View>

        <Text variant="bodyLarge" style={styles.caption}>
          {selectedPost.caption}
        </Text>

        <Text variant="bodySmall" style={styles.timestamp}>
          {t('home.postedAgo', { time: timeAgo(selectedPost.timestamp) })}
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  image: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
  },
  content: {
    padding: spacing.md,
  },
  meta: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  chip: {
    backgroundColor: colors.surfaceVariant,
  },
  caption: {
    lineHeight: 24,
    marginBottom: spacing.md,
  },
  timestamp: {
    color: colors.textTertiary,
  },
});
