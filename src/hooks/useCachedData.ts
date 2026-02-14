import { useEffect, useState, useCallback } from 'react';
import { cacheManager } from '../services/cache/cacheManager';

interface UseCachedDataOptions<T> {
  cacheKey: string;
  ttl: number;
  fetcher: () => Promise<T>;
}

export function useCachedData<T>({ cacheKey, ttl, fetcher }: UseCachedDataOptions<T>) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const cached = await cacheManager.get<T>(cacheKey);
      if (cached) {
        setData(cached);
        setIsLoading(false);
        return;
      }
      const result = await fetcher();
      await cacheManager.set(cacheKey, result, ttl);
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setIsLoading(false);
    }
  }, [cacheKey, ttl, fetcher]);

  const refresh = useCallback(async () => {
    await cacheManager.remove(cacheKey);
    await load();
  }, [cacheKey, load]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, isLoading, error, refresh };
}
