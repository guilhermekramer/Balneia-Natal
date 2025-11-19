// Totem location coordinates (Ponte Negra Beach)
export const TOTEM_LAT = -5.8842;
export const TOTEM_LON = -35.1712;

// API Configuration
export const API_BASE_URL = 'https://app.idema.rn.gov.br/balneabilidade';

// CORS Proxy fallbacks
export const CORS_PROXIES = [
  'https://corsproxy.io/?',
  'https://api.allorigins.win/get?url=',
  'https://api.codetabs.com/v1/proxy?quest=',
  'https://thingproxy.freeboard.io/fetch/'
];

// Municipalities to filter
export const ALLOWED_MUNICIPALITIES = [
  'Natal',
  'Parnamirim',
  'Extremoz',
  'Ceará-Mirim'
];

// Cache configuration
export const CACHE_KEY = 'praias_cache';
export const CACHE_VALIDITY_MS = 60 * 60 * 1000; // 1 hour

// Kiosk mode configuration
export const AUTO_REFRESH_INTERVAL_MS = 2 * 60 * 60 * 1000; // 2 hours
export const INACTIVITY_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes

// CONAMA reference value for coliform levels
export const CONAMA_LIMIT = 1000; // NMP/100mL

// Map configuration
export const MAP_CENTER: [number, number] = [TOTEM_LAT, TOTEM_LON];
export const MAP_DEFAULT_ZOOM = 11;
export const MAP_MIN_ZOOM = 9;
export const MAP_MAX_ZOOM = 18;

// Distance circles (in meters)
export const DISTANCE_CIRCLES = [5000, 10000, 15000]; // 5km, 10km, 15km
