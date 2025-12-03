import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import styled from 'styled-components';
import { Building2 } from 'lucide-react';
import { TOTEM_LAT, TOTEM_LON } from '../../types/constants';

const PopupContainer = styled.div`
  min-width: 200px;
  padding: ${({ theme }) => theme.spacing.sm};
  text-align: center;
`;

const TotemTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: bold;
  margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  color: ${({ theme }) => theme.colors.textDark};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const TotemDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0;
  line-height: 1.4;
`;

// Create custom totem marker icon
const totemIcon = L.divIcon({
  className: 'totem-marker',
  html: `
    <svg width="40" height="48" viewBox="0 0 40 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 0 C9 0 0 9 0 20 C0 35 20 48 20 48 S40 35 40 20 C40 9 31 0 20 0 Z" fill="#e74c3c" stroke="white" stroke-width="3"/>
      <path d="M20 10 L20 30 M10 20 L30 20" stroke="white" stroke-width="2" stroke-linecap="round"/>
    </svg>
  `,
  iconSize: [40, 48],
  iconAnchor: [20, 48],
  popupAnchor: [0, -48]
});

export function TotemMarker() {
  return (
    <Marker position={[TOTEM_LAT, TOTEM_LON]} icon={totemIcon}>
      <Popup>
        <PopupContainer>
          <TotemTitle>
            <Building2 size={18} />
            Totem IDEMA
          </TotemTitle>
          <TotemDescription>
            Ponto de referência do sistema de monitoramento de balneabilidade
          </TotemDescription>
          <TotemDescription style={{ marginTop: '8px', fontWeight: 600 }}>
            Lat: {TOTEM_LAT.toFixed(5)}
            <br />
            Lon: {TOTEM_LON.toFixed(5)}
          </TotemDescription>
        </PopupContainer>
      </Popup>
    </Marker>
  );
}
