import { create } from 'zustand';
import type { InstagramPost } from '../types/instagram';
import { fetchInstagramPosts, fetchInstagramPost } from '../services/api/instagramApi';
import { cacheManager } from '../services/cache/cacheManager';
import { CACHE_TTL } from '../utils/constants';

const CACHE_KEY = 'instagram_posts';

interface InstagramStore {
  posts: InstagramPost[];
  selectedPost: InstagramPost | null;
  isLoading: boolean;
  error: string | null;
  loadPosts: () => Promise<void>;
  loadPost: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

export const useInstagramStore = create<InstagramStore>((set, get) => ({
  posts: [],
  selectedPost: null,
  isLoading: false,
  error: null,

  loadPosts: async () => {
    set({ isLoading: true, error: null });
    try {
      const cached = await cacheManager.get<InstagramPost[]>(CACHE_KEY);
      if (cached) {
        set({ posts: cached, isLoading: false });
        return;
      }
      const posts = await fetchInstagramPosts();
      await cacheManager.set(CACHE_KEY, posts, CACHE_TTL.INSTAGRAM);
      set({ posts, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load posts',
        isLoading: false,
      });
    }
  },

  loadPost: async (id: string) => {
    const existing = get().posts.find(p => p.id === id);
    if (existing) {
      set({ selectedPost: existing });
      return;
    }
    try {
      const post = await fetchInstagramPost(id);
      set({ selectedPost: post });
    } catch {
      set({ selectedPost: null });
    }
  },

  refresh: async () => {
    await cacheManager.remove(CACHE_KEY);
    set({ isLoading: true, error: null });
    try {
      const posts = await fetchInstagramPosts();
      await cacheManager.set(CACHE_KEY, posts, CACHE_TTL.INSTAGRAM);
      set({ posts, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to refresh posts',
        isLoading: false,
      });
    }
  },
}));
