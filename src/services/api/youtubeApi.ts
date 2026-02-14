import axiosClient from './axiosClient';
import {
  USE_MOCK_DATA,
  API_URLS,
  API_KEYS,
  YOUTUBE_CHANNEL_ID,
} from '../../utils/constants';
import { mockYouTubeVideos } from '../../mocks/youtubeVideos';
import type { YouTubeVideo, YouTubeSearchResponse } from '../../types/youtube';

/**
 * Fetch the latest YouTube videos for the configured channel.
 * Returns mock data when USE_MOCK_DATA is enabled.
 */
export async function fetchYouTubeVideos(): Promise<YouTubeVideo[]> {
  try {
    if (USE_MOCK_DATA) {
      await new Promise<void>((resolve) => setTimeout(() => resolve(), 500));
      return mockYouTubeVideos;
    }

    const response = await axiosClient.get<YouTubeSearchResponse>(
      `${API_URLS.YOUTUBE_BASE}/search`,
      {
        params: {
          part: 'snippet',
          channelId: YOUTUBE_CHANNEL_ID,
          order: 'date',
          type: 'video',
          maxResults: 10,
          key: API_KEYS.YOUTUBE_API_KEY,
        },
      },
    );

    // Enrich with statistics by fetching video details
    const videoIds = response.data.items.map((item) => item.id).join(',');

    if (!videoIds) {
      return [];
    }

    const detailsResponse = await axiosClient.get<YouTubeSearchResponse>(
      `${API_URLS.YOUTUBE_BASE}/videos`,
      {
        params: {
          part: 'snippet,statistics,liveStreamingDetails',
          id: videoIds,
          key: API_KEYS.YOUTUBE_API_KEY,
        },
      },
    );

    return detailsResponse.data.items;
  } catch (error) {
    console.error('[youtubeApi] fetchYouTubeVideos failed:', error);
    return [];
  }
}

/**
 * Check whether there is currently a live broadcast on the channel.
 * Returns the live video if one is found, or null otherwise.
 */
export async function checkLiveStatus(): Promise<YouTubeVideo | null> {
  try {
    if (USE_MOCK_DATA) {
      await new Promise<void>((resolve) => setTimeout(() => resolve(), 500));
      const liveVideo =
        mockYouTubeVideos.find(
          (v) => v.snippet.liveBroadcastContent === 'live',
        ) ?? null;
      return liveVideo;
    }

    const response = await axiosClient.get<YouTubeSearchResponse>(
      `${API_URLS.YOUTUBE_BASE}/search`,
      {
        params: {
          part: 'snippet',
          channelId: YOUTUBE_CHANNEL_ID,
          eventType: 'live',
          type: 'video',
          key: API_KEYS.YOUTUBE_API_KEY,
        },
      },
    );

    const liveItem = response.data.items[0];
    if (!liveItem) {
      return null;
    }

    // Fetch full details for the live video
    const detailsResponse = await axiosClient.get<YouTubeSearchResponse>(
      `${API_URLS.YOUTUBE_BASE}/videos`,
      {
        params: {
          part: 'snippet,statistics,liveStreamingDetails',
          id: liveItem.id,
          key: API_KEYS.YOUTUBE_API_KEY,
        },
      },
    );

    return detailsResponse.data.items[0] ?? null;
  } catch (error) {
    console.error('[youtubeApi] checkLiveStatus failed:', error);
    return null;
  }
}
