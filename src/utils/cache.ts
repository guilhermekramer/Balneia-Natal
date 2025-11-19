import { Beach, CachedData } from '../types/beach';
import { CACHE_KEY, CACHE_VALIDITY_MS, ALLOWED_MUNICIPALITIES } from '../types/constants';

/**
 * Save beaches to localStorage cache
 */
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

/**
 * Load beaches from localStorage cache
 * @returns Cached beaches if valid, null otherwise
 */
export function loadFromCache(): Beach[] | null {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    if (!cached) {
      console.log('📭 No cache found');
      return null;
    }

    const data: CachedData = JSON.parse(cached);
    const age = Date.now() - data.timestamp;

    if (age > CACHE_VALIDITY_MS) {
      console.log('⏰ Cache expired (age:', Math.round(age / 1000 / 60), 'minutes)');
      clearCache();
      return null;
    }

    // Validate cache data
    if (!Array.isArray(data.beaches) || data.beaches.length === 0) {
      console.log('❌ Invalid cache data');
      clearCache();
      return null;
    }

    // Check if cached data matches current municipality filter
    const hasInvalidMunicipality = data.beaches.some(
      (beach) => !ALLOWED_MUNICIPALITIES.includes(beach.municipio)
    );

    if (hasInvalidMunicipality) {
      console.log('🔄 Cache invalidated due to municipality filter change');
      clearCache();
      return null;
    }

    console.log('✅ Loaded from cache:', data.beaches.length, 'beaches');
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
