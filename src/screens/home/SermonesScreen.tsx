import React, { useEffect, useCallback } from 'react';
import { ScrollView, StyleSheet, RefreshControl, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { HomeStackParamList } from '../../navigation/types';
import { useYouTubeStore } from '../../stores/useYouTubeStore';
import { useRefreshControl } from '../../hooks/useRefreshControl';
import { useIsLive } from '../../hooks/useIsLive';
import { LiveBanner } from '../../components/home/LiveBanner';
import { YouTubeVideoList } from '../../components/home/YouTubeVideoList';
import { LoadingSpinner } from '../../components/common/LoadingSpinner';
import { colors, spacing } from '../../theme';

type NavProp = NativeStackNavigationProp<HomeStackParamList, 'Sermones'>;

export const SermonesScreen: React.FC = () => {
  const navigation = useNavigation<NavProp>();
  const { videos, isLoading, loadVideos } = useYouTubeStore();
  const { isLive, liveVideo } = useIsLive();

  useEffect(() => {
    loadVideos();
  }, [loadVideos]);

  const handleRefresh = useCallback(async () => {
    await useYouTubeStore.getState().refresh();
  }, []);

  const { refreshing, onRefresh } = useRefreshControl(handleRefresh);

  const handleVideoPress = (videoId: string, title: string) => {
    navigation.navigate('VideoPlayer', { videoId, title });
  };

  if (isLoading && videos.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          tintColor={colors.cream}
          colors={[colors.cream]}
          progressBackgroundColor={colors.surface}
        />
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

      <View style={styles.list}>
        <YouTubeVideoList videos={videos} onVideoPress={handleVideoPress} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing.xxl,
    paddingTop: spacing.sm,
  },
  list: {
    marginTop: spacing.sm,
  },
});
