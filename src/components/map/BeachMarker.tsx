import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import styled from 'styled-components';
import { Beach } from '../../types/beach';
import { formatDate } from '../../utils/date';

const PopupContainer = styled.div`
  min-width: 250px;
  padding: ${({ theme }) => theme.spacing.sm};
`;

const BeachName = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: bold;
  margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  color: ${({ theme }) => theme.colors.textDark};
`;

const BeachLocation = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
`;

const StatusBadge = styled.div<{ $condition: 'PRÓPRIA' | 'IMPRÓPRIA' | 'SEM_DADOS' }>`
  display: inline-block;
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.round};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: bold;
  margin: ${({ theme }) => theme.spacing.sm} 0;
  background: ${({ theme, $condition }) => {
    if ($condition === 'PRÓPRIA') return theme.colors.success;
    if ($condition === 'IMPRÓPRIA') return theme.colors.danger;
    return theme.colors.warning;
  }};
  color: ${({ theme }) => theme.colors.white};
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: ${({ theme }) => theme.spacing.xs} 0;
  font-size: ${({ theme }) => theme.fontSizes.small};
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

const InfoLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
`;

const InfoValue = styled.span`
  color: ${({ theme }) => theme.colors.textDark};
  font-weight: 600;
`;

const ClickHint = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.primary};
  margin: ${({ theme }) => theme.spacing.sm} 0 0 0;
  font-style: italic;
  text-align: center;
`;

interface BeachMarkerProps {
  beach: Beach;
  isSelected?: boolean;
  onClick?: () => void;
}

// Create custom marker icons based on beach condition
function getMarkerIcon(condition?: 'PRÓPRIA' | 'IMPRÓPRIA', isSelected?: boolean): L.DivIcon {
  let color = '#f39c12'; // yellow for no data
  if (condition === 'PRÓPRIA') color = '#27ae60'; // green
  if (condition === 'IMPRÓPRIA') color = '#e74c3c'; // red

  const scale = isSelected ? 1.2 : 1;
  const size = 30 * scale;

  // SVG icons for each condition
  let iconSvg = '';
  if (condition === 'PRÓPRIA') {
    iconSvg = '<path stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M5 12l4 4L19 6"/>';
  } else if (condition === 'IMPRÓPRIA') {
    iconSvg = '<path stroke="white" stroke-width="3" stroke-linecap="round" d="M6 6l12 12M18 6L6 18"/>';
  } else {
    iconSvg = '<path stroke="white" stroke-width="3" stroke-linecap="round" d="M12 8v4m0 4h.01"/>';
  }

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div style="
        width: ${size}px;
        height: ${size}px;
        background-color: ${color};
        border: 3px solid white;
        border-radius: 50%;
        box-shadow: 0 4px 12px #cccccc;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s ease;
        ${isSelected ? 'transform: scale(1.2); z-index: 1000;' : ''}
      ">
        <svg width="${size * 0.6}" height="${size * 0.6}" viewBox="0 0 24 24" fill="none">
          ${iconSvg}
        </svg>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2]
  });
}

export function BeachMarker({ beach, isSelected, onClick }: BeachMarkerProps) {
  const latestAnalysis = beach.analises[0];
  const condition = latestAnalysis?.condicao;
  const lat = parseFloat(beach.latitude);
  const lon = parseFloat(beach.longitude);

  return (
    <Marker
      position={[lat, lon]}
      icon={getMarkerIcon(condition, isSelected)}
      eventHandlers={{
        click: () => onClick?.()
      }}
    >
      <Popup>
        <PopupContainer>
          <BeachName>{beach.balneario}</BeachName>
          <BeachLocation>
            {beach.localizacao || beach.ponto_nome}
            <br />
            {beach.municipio} - RN
          </BeachLocation>

          <StatusBadge $condition={condition ? condition : 'SEM_DADOS'}>
            {condition
              ? condition === 'PRÓPRIA'
                ? 'Própria para Banho'
                : 'Imprópria para Banho'
              : 'Sem Dados Recentes'}
          </StatusBadge>

          {latestAnalysis && (
            <>
              <InfoRow>
                <InfoLabel>Última análise:</InfoLabel>
                <InfoValue>{formatDate(latestAnalysis.data)}</InfoValue>
              </InfoRow>
              {latestAnalysis.coliformes_fecais && (
                <InfoRow>
                  <InfoLabel>Coliformes:</InfoLabel>
                  <InfoValue>{latestAnalysis.coliformes_fecais}</InfoValue>
                </InfoRow>
              )}
            </>
          )}

          {beach.distancia !== undefined && (
            <InfoRow>
              <InfoLabel>Distância:</InfoLabel>
              <InfoValue>{beach.distancia.toFixed(1)} km</InfoValue>
            </InfoRow>
          )}

          <ClickHint>Clique no marcador para mais detalhes</ClickHint>
        </PopupContainer>
      </Popup>
    </Marker>
  );
}
