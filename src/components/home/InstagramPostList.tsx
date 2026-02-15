import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import type { InstagramPost } from '../../types/instagram';
import { InstagramPostCard } from './InstagramPostCard';
import { colors, spacing } from '../../theme';

interface InstagramPostListProps {
  posts: InstagramPost[];
  onPostPress: (postId: string) => void;
}

export const InstagramPostList: React.FC<InstagramPostListProps> = ({ posts, onPostPress }) => {
  const { t } = useTranslation();

  if (posts.length === 0) {
    return (
      <View style={styles.empty}>
        <Text variant="bodyMedium" style={styles.emptyText}>
          {t('home.noInstagramPosts')}
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      horizontal
      data={posts}
      keyExtractor={item => item.id}
      renderItem={({ item }) => (
        <InstagramPostCard post={item} onPress={onPostPress} />
      )}
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      showsHorizontalScrollIndicator={false}
    />
  );
};

const styles = StyleSheet.create({
  list: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  separator: {
    width: spacing.sm,
  },
  empty: {
    padding: spacing.lg,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.olive,
  },
});
