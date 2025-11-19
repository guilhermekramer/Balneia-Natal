import { useState, useEffect, useCallback } from 'react';
import { Beach } from '../types/beach';
import { fetchBeachData } from '../services/beachApi';
import { loadFromCache, saveToCache } from '../utils/cache';
import { AUTO_REFRESH_INTERVAL_MS } from '../types/constants';

interface UseBeachDataResult {
  beaches: Beach[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

/**
 * Custom hook to fetch and manage beach data with caching
 */
export function useBeachData(): UseBeachDataResult {
  const [beaches, setBeaches] = useState<Beach[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (showLoading = true) => {
    if (showLoading) {
      setLoading(true);
    }
    setError(null);

    try {
      const data = await fetchBeachData();
      setBeaches(data);
      saveToCache(data);

      if (showLoading) {
        setLoading(false);
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Erro ao carregar dados';
      console.error('❌ Error fetching beach data:', err);
      setError(errorMessage);
      setLoading(false);
    }
  }, []);

  // Load from cache on mount, then fetch in background
  useEffect(() => {
    const cached = loadFromCache();

    if (cached) {
      setBeaches(cached);
      setLoading(false);

      // Fetch fresh data in background
      console.log('🔄 Updating data in background...');
      fetchData(false);
    } else {
      // No cache, fetch with loading state
      fetchData(true);
    }

    // Set up auto-refresh interval
    const refreshInterval = setInterval(() => {
      console.log('⏰ Auto-refresh triggered');
      fetchData(false);
    }, AUTO_REFRESH_INTERVAL_MS);

    return () => {
      clearInterval(refreshInterval);
    };
  }, [fetchData]);

  return {
    beaches,
    loading,
    error,
    refetch: () => fetchData(true)
  };
}
