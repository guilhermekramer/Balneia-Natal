import { Beach, BeachAPIResponse } from '../types/beach';
import {
  API_BASE_URL,
  CORS_PROXIES,
  ALLOWED_MUNICIPALITIES,
  TOTEM_LAT,
  TOTEM_LON
} from '../types/constants';
import { getAPIDateRange } from '../utils/date';
import { calculateDistance } from '../utils/distance';

/**
 * Fetch beach data from IDEMA API with CORS proxy fallback
 */
export async function fetchBeachData(): Promise<Beach[]> {
  const { dataInicial, dataFinal } = getAPIDateRange();
  const apiUrl = `${API_BASE_URL}/${dataInicial}/${dataFinal}`;

  console.log('🌊 Fetching beach data:', { dataInicial, dataFinal });
  console.log('📍 API URL:', apiUrl);

  // Try CORS proxies
  for (let i = 0; i < CORS_PROXIES.length; i++) {
    const proxy = CORS_PROXIES[i];
    const proxiedUrl = proxy + encodeURIComponent(apiUrl);

    try {
      console.log(`🔄 Trying CORS proxy ${i + 1}/${CORS_PROXIES.length}:`, proxy);

      const response = await fetch(proxiedUrl, {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const text = await response.text();
      let data;

      // Handle different proxy formats
      if (proxy.includes('allorigins')) {
        // allorigins.win wraps response in {contents: "...", status: {...}}
        const parsed = JSON.parse(text);
        if (parsed.status?.http_code && parsed.status.http_code !== 200) {
          throw new Error(`Upstream API error: ${parsed.status.http_code}`);
        }
        data = JSON.parse(parsed.contents);
      } else if (proxy.includes('codetabs')) {
        // codetabs returns plain response but may have wrapper
        try {
          const parsed = JSON.parse(text);
          data = parsed.data || parsed;
        } catch {
          data = JSON.parse(text);
        }
      } else {
        // corsproxy.io and thingproxy return plain response
        data = JSON.parse(text);
      }

      console.log('✅ Successfully fetched data via proxy', i + 1);
      return processBeachData(data);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      console.log(`❌ Proxy ${i + 1} failed:`, errorMsg);

      // Continue to next proxy
      if (i < CORS_PROXIES.length - 1) {
        console.log('⏭️  Trying next proxy...');
        continue;
      }

      // Last proxy failed, throw error
      throw new Error('Não foi possível conectar à API. Verifique sua conexão com a internet.');
    }
  }

  throw new Error('Falha ao buscar dados das praias');
}

/**
 * Process and filter beach data
 */
function processBeachData(data: BeachAPIResponse[]): Beach[] {
  if (!Array.isArray(data)) {
    throw new Error('Formato de dados inválido');
  }

  console.log(`📊 Processing ${data.length} beaches from API`);

  // Filter beaches
  const filtered = data.filter((beach) => {
    // Check if it's from Rio Grande do Norte (IBGE code starts with 24)
    if (!beach.municipio_cod_ibge?.startsWith('24')) {
      return false;
    }

    // Check if municipality is in allowed list
    if (!ALLOWED_MUNICIPALITIES.includes(beach.municipio)) {
      return false;
    }

    // Check if has valid coordinates
    const lat = parseFloat(beach.latitude);
    const lon = parseFloat(beach.longitude);
    if (isNaN(lat) || isNaN(lon)) {
      return false;
    }

    // Check if has analysis data
    if (!Array.isArray(beach.analises) || beach.analises.length === 0) {
      return false;
    }

    return true;
  });

  // Calculate distances and sort by proximity
  const processed: Beach[] = filtered.map((beach) => {
    const lat = parseFloat(beach.latitude);
    const lon = parseFloat(beach.longitude);
    const distancia = calculateDistance(TOTEM_LAT, TOTEM_LON, lat, lon);

    return {
      ...beach,
      distancia
    };
  });

  // Sort by distance
  processed.sort((a, b) => (a.distancia || 0) - (b.distancia || 0));

  console.log(`✅ Processed ${processed.length} valid beaches`);

  if (processed.length > 0) {
    console.log('🏖️ Closest beach:', {
      name: processed[0].balneario,
      distance: processed[0].distancia + ' km'
    });
  }

  return processed;
}
