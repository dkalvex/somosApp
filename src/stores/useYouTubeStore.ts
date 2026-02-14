import { create } from 'zustand';
import type { YouTubeVideo } from '../types/youtube';
import { fetchYouTubeVideos, checkLiveStatus } from '../services/api/youtubeApi';
import { cacheManager } from '../services/cache/cacheManager';
import { CACHE_TTL } from '../utils/constants';

const CACHE_KEY = 'youtube_videos';
const LIVE_CACHE_KEY = 'youtube_live_status';

interface YouTubeStore {
  videos: YouTubeVideo[];
  liveVideo: YouTubeVideo | null;
  isLoading: boolean;
  error: string | null;
  loadVideos: () => Promise<void>;
  checkLive: () => Promise<void>;
  refresh: () => Promise<void>;
}

export const useYouTubeStore = create<YouTubeStore>((set) => ({
  videos: [],
  liveVideo: null,
  isLoading: false,
  error: null,

  loadVideos: async () => {
    set({ isLoading: true, error: null });
    try {
      const cached = await cacheManager.get<YouTubeVideo[]>(CACHE_KEY);
      if (cached) {
        set({ videos: cached, isLoading: false });
        return;
      }
      const videos = await fetchYouTubeVideos();
      await cacheManager.set(CACHE_KEY, videos, CACHE_TTL.YOUTUBE);
      set({ videos, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load videos',
        isLoading: false,
      });
    }
  },

  checkLive: async () => {
    try {
      const cached = await cacheManager.get<YouTubeVideo | null>(LIVE_CACHE_KEY);
      if (cached !== null) {
        set({ liveVideo: cached });
        return;
      }
      const live = await checkLiveStatus();
      await cacheManager.set(LIVE_CACHE_KEY, live, CACHE_TTL.LIVE_STATUS);
      set({ liveVideo: live });
    } catch {
      // Silent fail for live check
    }
  },

  refresh: async () => {
    await cacheManager.remove(CACHE_KEY);
    await cacheManager.remove(LIVE_CACHE_KEY);
    set({ isLoading: true, error: null });
    try {
      const [videos, live] = await Promise.all([
        fetchYouTubeVideos(),
        checkLiveStatus(),
      ]);
      await cacheManager.set(CACHE_KEY, videos, CACHE_TTL.YOUTUBE);
      await cacheManager.set(LIVE_CACHE_KEY, live, CACHE_TTL.LIVE_STATUS);
      set({ videos, liveVideo: live, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to refresh videos',
        isLoading: false,
      });
    }
  },
}));
