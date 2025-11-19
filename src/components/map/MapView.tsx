import { MapContainer, TileLayer, Circle, Polyline, Popup } from 'react-leaflet';
import styled from 'styled-components';
import { Beach } from '../../types/beach';
import {
  MAP_CENTER,
  MAP_DEFAULT_ZOOM,
  MAP_MIN_ZOOM,
  MAP_MAX_ZOOM,
  DISTANCE_CIRCLES,
  TOTEM_LAT,
  TOTEM_LON
} from '../../types/constants';
import { BeachMarker } from './BeachMarker';
import { TotemMarker } from './TotemMarker';
import 'leaflet/dist/leaflet.css';

const MapWrapper = styled.div`
  position: relative;
  width: 100%;
  height: calc(100vh - 120px);
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.large};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: calc(100vh - 100px);
    border-radius: 0;
  }

  .leaflet-container {
    height: 100%;
    width: 100%;
    z-index: ${({ theme }) => theme.zIndex.base};
  }
`;

const MapLegend = styled.div`
  position: absolute;
  bottom: ${({ theme }) => theme.spacing.lg};
  right: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.large};
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  min-width: 200px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    bottom: ${({ theme }) => theme.spacing.sm};
    right: ${({ theme }) => theme.spacing.sm};
    font-size: ${({ theme }) => theme.fontSizes.small};
    min-width: 150px;
    padding: ${({ theme }) => theme.spacing.sm};
  }
`;

const LegendTitle = styled.h4`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  color: ${({ theme }) => theme.colors.textDark};
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  margin: ${({ theme }) => theme.spacing.xs} 0;
  font-size: ${({ theme }) => theme.fontSizes.normal};
  color: ${({ theme }) => theme.colors.textDark};
`;

const LegendColor = styled.div<{ $color: string }>`
  width: 20px;
  height: 20px;
  border-radius: ${({ theme }) => theme.borderRadius.circle};
  background: ${({ $color }) => $color};
  border: 2px solid ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.small};
  flex-shrink: 0;
`;

const BeachCount = styled.div`
  position: absolute;
  top: ${({ theme }) => theme.spacing.lg};
  left: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.large};
  z-index: ${({ theme }) => theme.zIndex.dropdown};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    top: ${({ theme }) => theme.spacing.sm};
    left: ${({ theme }) => theme.spacing.sm};
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.fontSizes.small};
  }
`;

const CountBadge = styled.span`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.round};
  font-weight: bold;
  font-size: ${({ theme }) => theme.fontSizes.medium};
`;

interface MapViewProps {
  beaches: Beach[];
  selectedBeach?: Beach | null;
  onBeachSelect?: (beach: Beach) => void;
}

export function MapView({ beaches, selectedBeach, onBeachSelect }: MapViewProps) {
  // Calculate statistics
  const properCount = beaches.filter(
    (b) => b.analises[0]?.condicao === 'PRÓPRIA'
  ).length;
  const improperCount = beaches.filter(
    (b) => b.analises[0]?.condicao === 'IMPRÓPRIA'
  ).length;
  const noDataCount = beaches.filter((b) => !b.analises[0]).length;

  return (
    <MapWrapper>
      <MapContainer
        center={MAP_CENTER}
        zoom={MAP_DEFAULT_ZOOM}
        minZoom={MAP_MIN_ZOOM}
        maxZoom={MAP_MAX_ZOOM}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Distance circles from totem */}
        {DISTANCE_CIRCLES.map((radius) => (
          <Circle
            key={radius}
            center={[TOTEM_LAT, TOTEM_LON]}
            radius={radius}
            pathOptions={{
              color: '#3498db',
              fillColor: '#3498db',
              fillOpacity: 0.05,
              weight: 1,
              opacity: 0.3,
              dashArray: '5, 5'
            }}
          >
            <Popup>
              <strong>Raio: {radius / 1000}km</strong>
              <br />
              do totem de monitoramento
            </Popup>
          </Circle>
        ))}

        {/* Totem marker */}
        <TotemMarker />

        {/* Beach markers and route lines */}
        {beaches.map((beach) => {
          // Draw line from totem to beach
          const beachLat = parseFloat(beach.latitude);
          const beachLon = parseFloat(beach.longitude);
          const key = `${beach.balneario}-${beach.ponto_nome}`;

          return (
            <div key={key}>
              {/* Route line */}
              <Polyline
                positions={[
                  [TOTEM_LAT, TOTEM_LON],
                  [beachLat, beachLon]
                ]}
                pathOptions={{
                  color: '#2980b9',
                  weight: 2,
                  opacity: 0.4,
                  dashArray: '5, 10'
                }}
              />

              {/* Beach marker */}
              <BeachMarker
                beach={beach}
                isSelected={selectedBeach?.balneario === beach.balneario}
                onClick={() => onBeachSelect?.(beach)}
              />
            </div>
          );
        })}
      </MapContainer>

      {/* Beach count badge */}
      <BeachCount>
        <CountBadge>{beaches.length}</CountBadge>
        <span>praias monitoradas</span>
      </BeachCount>

      {/* Legend */}
      <MapLegend>
        <LegendTitle>Legenda</LegendTitle>
        <LegendItem>
          <LegendColor $color="#27ae60" />
          <span>Própria ({properCount})</span>
        </LegendItem>
        <LegendItem>
          <LegendColor $color="#e74c3c" />
          <span>Imprópria ({improperCount})</span>
        </LegendItem>
        {noDataCount > 0 && (
          <LegendItem>
            <LegendColor $color="#f39c12" />
            <span>Sem Dados ({noDataCount})</span>
          </LegendItem>
        )}
        <LegendItem>
          <LegendColor $color="#e74c3c" />
          <span>Totem IDEMA</span>
        </LegendItem>
      </MapLegend>
    </MapWrapper>
  );
}
