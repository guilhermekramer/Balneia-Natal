import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import styled from 'styled-components';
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
    <div style="
      width: 40px;
      height: 40px;
      background-color: #e74c3c;
      border: 4px solid white;
      border-radius: 50% 50% 50% 0;
      transform: rotate(-45deg);
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 20px;
    ">
      <span style="transform: rotate(45deg);">📍</span>
    </div>
  `,
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

export function TotemMarker() {
  return (
    <Marker position={[TOTEM_LAT, TOTEM_LON]} icon={totemIcon}>
      <Popup>
        <PopupContainer>
          <TotemTitle>🏢 Totem IDEMA</TotemTitle>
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
