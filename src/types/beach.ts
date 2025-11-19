export type BeachCondition = 'PRÓPRIA' | 'IMPRÓPRIA';

export interface Analysis {
  data: string; // YYYY-MM-DD format
  condicao: BeachCondition;
  coliformes_fecais?: string;
  escherichia_coli?: string;
}

export interface Beach {
  balneario: string;
  localizacao: string;
  municipio: string;
  municipio_cod_ibge: string;
  ponto_nome: string;
  latitude: string;
  longitude: string;
  analises: Analysis[];
  distancia?: number; // Calculated distance from totem in km
}

export interface BeachAPIResponse extends Omit<Beach, 'distancia'> {}

export interface CachedData {
  beaches: Beach[];
  timestamp: number;
}
