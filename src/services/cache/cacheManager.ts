import AsyncStorage from '@react-native-async-storage/async-storage';

const CACHE_PREFIX = 'cache_';

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number;
}

export const cacheManager = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(`${CACHE_PREFIX}${key}`);
      if (!raw) {
        return null;
      }

      const entry: CacheEntry<T> = JSON.parse(raw);

      // Check if the cached entry has expired
      if (Date.now() - entry.timestamp > entry.ttl) {
        // Entry is stale — remove it and return null
        await AsyncStorage.removeItem(`${CACHE_PREFIX}${key}`);
        return null;
      }

      return entry.data;
    } catch (error) {
      console.warn(`[cacheManager] Failed to read cache key "${key}":`, error);
      return null;
    }
  },

  async set<T>(key: string, data: T, ttl: number): Promise<void> {
    try {
      const entry: CacheEntry<T> = {
        data,
        timestamp: Date.now(),
        ttl,
      };
      await AsyncStorage.setItem(
        `${CACHE_PREFIX}${key}`,
        JSON.stringify(entry),
      );
    } catch (error) {
      console.warn(`[cacheManager] Failed to write cache key "${key}":`, error);
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(`${CACHE_PREFIX}${key}`);
    } catch (error) {
      console.warn(
        `[cacheManager] Failed to remove cache key "${key}":`,
        error,
      );
    }
  },

  async clearAll(): Promise<void> {
    try {
      const allKeys = await AsyncStorage.getAllKeys();
      const cacheKeys = allKeys.filter((k) => k.startsWith(CACHE_PREFIX));
      if (cacheKeys.length > 0) {
        await AsyncStorage.multiRemove(cacheKeys);
      }
    } catch (error) {
      console.warn('[cacheManager] Failed to clear all cache entries:', error);
    }
  },
};
