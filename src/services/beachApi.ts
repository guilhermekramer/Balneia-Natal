import { Beach, BeachAPIResponse } from '../types/beach';
import { BACKEND_API_URL } from '../types/constants';
import { getAPIDateRange } from '../utils/date';
import { processBeachData } from './beachProcessor';

export async function fetchBeachData(): Promise<Beach[]> {
  const { dataInicial, dataFinal } = getAPIDateRange();
  const apiUrl = `${BACKEND_API_URL}/balneabilidade/${dataInicial}/${dataFinal}`;

  try {
    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      }
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const rawData: BeachAPIResponse[] = await response.json();
    const processedBeaches = processBeachData(rawData);

    return processedBeaches;
  } catch (error) {
    console.error('Error fetching beach data:', error);
    if (error instanceof Error) {
      throw new Error('Não foi possível conectar ao servidor. Verifique sua conexão com a internet.');
    }
    throw new Error('Falha ao buscar dados das praias');
  }
}
