import { Beach, CachedData } from '../types/beach';
import { CACHE_KEY, CACHE_VALIDITY_MS } from '../types/constants';


export function saveToCache(beaches: Beach[]): void {
  try {
    const data: CachedData = {
      beaches,
      timestamp: Date.now()
    };
    localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    console.log('💾 Saved to cache:', beaches.length, 'beaches');
  } catch (error) {
    console.error('Failed to save to cache:', error);
  }
}

export function loadFromCache(): Beach[] | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);

    if (!cached) {
      return null;
    }

    const data: CachedData = JSON.parse(cached);
    const age = Date.now() - data.timestamp;

    if (age > CACHE_VALIDITY_MS) {
      clearCache();
      return null;
    }

    if (!Array.isArray(data.beaches) || data.beaches.length === 0) {
      clearCache();
      return null;
    }

    return data.beaches;
  } catch (error) {
    console.error('Failed to load from cache:', error);
    clearCache();
    return null;
  }
}

/**
 * Clear cache from localStorage
 */
export function clearCache(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
    console.log('🗑️ Cache cleared');
  } catch (error) {
    console.error('Failed to clear cache:', error);
  }
}
