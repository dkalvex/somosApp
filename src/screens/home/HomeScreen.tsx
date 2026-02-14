import React, { useEffect, useCallback } from 'react';
import { ScrollView, StyleSheet, RefreshControl, View } from 'react-native';
import { Text } from 'react-native-paper';
import { useTranslation } from 'react-i18next';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../navigation/types';
import { useInstagramStore } from '../../stores/useInstagramStore';
import { useYouTubeStore } from '../../stores/useYouTubeStore';
import { useRefreshControl } from '../../hooks/useRefreshControl';
import { useIsLive } from '../../hooks/useIsLive';
import { LiveBanner } from '../../components/home/LiveBanner';
import { InstagramPostList } from '../../components/home/InstagramPostList';
import { YouTubeVideoList } from '../../components/home/YouTubeVideoList';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { spacing } from '../../theme';

type NavProp = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

export const HomeScreen: React.FC = () => {
  const { t } = useTranslation();
  const navigation = useNavigation<NavProp>();

  const { posts, isLoading: igLoading, loadPosts } = useInstagramStore();
  const { videos, isLoading: ytLoading, loadVideos } = useYouTubeStore();
  const { isLive, liveVideo } = useIsLive();

  useEffect(() => {
    loadPosts();
    loadVideos();
  }, [loadPosts, loadVideos]);

  const handleRefresh = useCallback(async () => {
    await Promise.all([
      useInstagramStore.getState().refresh(),
      useYouTubeStore.getState().refresh(),
    ]);
  }, []);

  const { refreshing, onRefresh } = useRefreshControl(handleRefresh);

  const handleVideoPress = (videoId: string, title: string) => {
    navigation.navigate('VideoPlayer', { videoId, title });
  };

  const handlePostPress = (postId: string) => {
    navigation.navigate('PostDetail', { postId });
  };

  const isLoading = igLoading || ytLoading;

  if (isLoading && posts.length === 0 && videos.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {isLive && liveVideo && (
        <LiveBanner
          video={liveVideo}
          onPress={() =>
            handleVideoPress(liveVideo.id, liveVideo.snippet.title)
          }
        />
      )}

      <View style={styles.section}>
        <Text variant="titleLarge" style={styles.sectionTitle}>
          {t('home.instagram')}
        </Text>
        <Text variant="bodyMedium" style={styles.sectionSubtitle}>
          {t('home.instagramSubtitle')}
        </Text>
        <InstagramPostList posts={posts} onPostPress={handlePostPress} />
      </View>

      <View style={styles.section}>
        <Text variant="titleLarge" style={styles.sectionTitle}>
          {t('home.youtube')}
        </Text>
        <Text variant="bodyMedium" style={styles.sectionSubtitle}>
          {t('home.youtubeSubtitle')}
        </Text>
        <YouTubeVideoList videos={videos} onVideoPress={handleVideoPress} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  section: {
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontWeight: '700',
    paddingHorizontal: spacing.md,
  },
  sectionSubtitle: {
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
    opacity: 0.7,
  },
});
