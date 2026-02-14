import { create } from 'zustand';
import type { ChurchInfo, Leader } from '../types/church';
import { mockChurchInfo } from '../mocks/churchInfo';
import { cacheManager } from '../services/cache/cacheManager';
import { CACHE_TTL } from '../utils/constants';

const CACHE_KEY = 'church_info';

interface ChurchStore {
  churchInfo: ChurchInfo | null;
  selectedLeader: Leader | null;
  isLoading: boolean;
  error: string | null;
  loadChurchInfo: () => Promise<void>;
  selectLeader: (id: string) => void;
}

export const useChurchStore = create<ChurchStore>((set, get) => ({
  churchInfo: null,
  selectedLeader: null,
  isLoading: false,
  error: null,

  loadChurchInfo: async () => {
    set({ isLoading: true, error: null });
    try {
      const cached = await cacheManager.get<ChurchInfo>(CACHE_KEY);
      if (cached) {
        set({ churchInfo: cached, isLoading: false });
        return;
      }
      // Simulate network delay
      await new Promise<void>(resolve => setTimeout(() => resolve(), 300));
      await cacheManager.set(CACHE_KEY, mockChurchInfo, CACHE_TTL.CHURCH_INFO);
      set({ churchInfo: mockChurchInfo, isLoading: false });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to load church info',
        isLoading: false,
      });
    }
  },

  selectLeader: (id: string) => {
    const info = get().churchInfo;
    if (info) {
      const leader = info.leaders.find(l => l.id === id) || null;
      set({ selectedLeader: leader });
    }
  },
}));
