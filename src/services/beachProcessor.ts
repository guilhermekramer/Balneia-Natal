import { Beach, BeachAPIResponse } from '../types/beach';
import { TOTEM_LAT, TOTEM_LON } from '../types/constants';
import { calculateDistance } from '../utils/distance';

export function processBeachData(data: BeachAPIResponse[]): Beach[] {
  if (!Array.isArray(data)) {
    throw new Error('Formato de dados inválido');
  }

  const filtered = data.filter((beach) => {
    const lat = parseFloat(beach.latitude);
    const lon = parseFloat(beach.longitude);

    if (isNaN(lat) || isNaN(lon)) {
      return false;
    }

    if (!Array.isArray(beach.analises) || beach.analises.length === 0) {
      return false;
    }

    return true;
  });

  const processed: Beach[] = filtered.map((beach) => {
    const lat = parseFloat(beach.latitude);
    const lon = parseFloat(beach.longitude);
    const distancia = calculateDistance(TOTEM_LAT, TOTEM_LON, lat, lon);

    const sortedAnalyses = [...beach.analises].sort((a, b) => {
      return new Date(b.data).getTime() - new Date(a.data).getTime();
    });

    return {
      ...beach,
      analises: sortedAnalyses,
      distancia
    };
  });

  processed.sort((a, b) => (a.distancia || 0) - (b.distancia || 0));
  return processed;
}
