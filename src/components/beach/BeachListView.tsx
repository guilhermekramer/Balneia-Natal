import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Waves, MapPin, Ruler, BarChart3, Calendar } from 'lucide-react';
import { Beach } from '../../types/beach';
import { StatusCard } from './StatusCard';

const ListView = styled.div`
  display: flex;
  flex-direction: column;
  height: calc(100vh - 140px);
  max-width: 1400px;
  margin: 0 auto;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    height: calc(100vh - 120px);
  }

  @media (max-height: 700px) {
    height: calc(100vh - 90px);
    gap: ${({ theme }) => theme.spacing.sm};
  }
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.small};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: ${({ theme }) => theme.spacing.sm};
    align-items: stretch;
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const ContentLayout = styled.div`
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: ${({ theme }) => theme.spacing.lg};
  flex: 1;
  min-height: 0;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: 1fr;
  }

  @media (max-height: 700px) {
    gap: ${({ theme }) => theme.spacing.md};
  }

  @media (max-height: 700px) and (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-height: none;
  }
`;

const Sidebar = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.medium};
  overflow: hidden;
  display: flex;
  flex-direction: column;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    max-height: 200px;
  }
`;

const SidebarHeader = styled.div`
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.gradients.blue};
  color: ${({ theme }) => theme.colors.white};
  font-weight: 600;
  font-size: ${({ theme }) => theme.fontSizes.medium};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const BeachList = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: ${({ theme }) => theme.spacing.sm};
`;

const BeachListItem = styled.button<{ $isSelected: boolean }>`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.primaryLight : theme.colors.white};
  border: 2px solid ${({ theme, $isSelected }) =>
    $isSelected ? theme.colors.primary : theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  text-align: left;
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};

  &:hover {
    background: ${({ theme, $isSelected }) =>
      $isSelected ? theme.colors.primaryLight : theme.colors.background};
    transform: translateX(4px);
    box-shadow: ${({ theme }) => theme.shadows.small};
  }

  &:active {
    transform: translateX(2px);
  }
`;

const BeachItemHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const BeachItemName = styled.div`
  font-weight: 600;
  font-size: ${({ theme }) => theme.fontSizes.normal};
  color: ${({ theme }) => theme.colors.textDark};
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const BeachItemBadge = styled.div<{ $isClosest?: boolean }>`
  font-size: ${({ theme }) => theme.fontSizes.small};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.sm};
  border-radius: ${({ theme }) => theme.borderRadius.round};
  background: ${({ theme, $isClosest }) =>
    $isClosest ? theme.colors.primary : theme.colors.background};
  color: ${({ theme, $isClosest }) =>
    $isClosest ? theme.colors.white : theme.colors.textMuted};
  font-weight: 600;
  white-space: nowrap;
`;

const BeachItemDetails = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted};
`;

const BeachItemLocation = styled.div`
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

const BeachItemStatus = styled.div<{ $condition?: 'PRÓPRIA' | 'IMPRÓPRIA' }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  font-weight: 600;

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({ theme, $condition }) => {
      if ($condition === 'PRÓPRIA') return theme.colors.success;
      if ($condition === 'IMPRÓPRIA') return theme.colors.danger;
      return theme.colors.warning;
    }};
  }
`;

const Stats = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
  font-size: ${({ theme }) => theme.fontSizes.small};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    justify-content: space-around;
  }
`;

const StatItem = styled.div<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  color: ${({ theme }) => theme.colors.textDark};

  &::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${({ $color }) => $color};
  }
`;

const Position = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textDark};
`;

const BeachCard = styled.div`
  flex: 1;
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.large};
  box-shadow: ${({ theme }) => theme.shadows.large};
  overflow-y: auto;
  display: flex;
  flex-direction: column;
`;

const BeachHeader = styled.div`
  padding: ${({ theme }) => theme.spacing.xl};
  background: ${({ theme }) => theme.gradients.blue};
  color: ${({ theme }) => theme.colors.white};
  position: relative;

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  }
`;

const ClosestBadge = styled.div`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.round};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const BeachName = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xxlarge};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  font-weight: bold;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fontSizes.xlarge};
  }

  @media (max-height: 700px) {
    font-size: ${({ theme }) => theme.fontSizes.xlarge};
    margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  }
`;

const BeachLocation = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  margin: 0;
  color: ${({ theme }) => theme.colors.white};

  @media (max-height: 700px) {
    font-size: ${({ theme }) => theme.fontSizes.normal};
  }
`;

const DistanceBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.primary};
  padding: ${({ theme }) => theme.spacing.xs} ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.round};
  margin-top: ${({ theme }) => theme.spacing.sm};
  font-size: ${({ theme }) => theme.fontSizes.normal};
  font-weight: 600;
`;

const BeachContent = styled.div`
  padding: ${({ theme }) => theme.spacing.xl};
  flex: 1;
  overflow-y: auto;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.md};
  }

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  }
`;

const Section = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.xl};

  @media (max-height: 700px) {
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const SectionTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.large};
  font-weight: 600;
  margin: 0 0 ${({ theme }) => theme.spacing.md} 0;
  color: ${({ theme }) => theme.colors.textDark};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};

  @media (max-height: 700px) {
    font-size: ${({ theme }) => theme.fontSizes.medium};
    margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
    gap: ${({ theme }) => theme.spacing.xs};
  }
`;

const InfoGrid = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
`;

const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const InfoLabel = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const InfoValue = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  color: ${({ theme }) => theme.colors.textDark};
  font-weight: 600;
`;

const HistoryButton = styled.button`
  width: 100%;
  padding: ${({ theme }) => theme.spacing.md};
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: 600;
  box-shadow: ${({ theme }) => theme.shadows.small};
  transition: all ${({ theme }) => theme.transitions.fast};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${({ theme }) => theme.spacing.sm};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.medium};
  }

  &:active {
    transform: translateY(0);
  }
`;

const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin: ${({ theme }) => theme.spacing.lg} 0;

  @media (max-height: 700px) {
    margin: ${({ theme }) => theme.spacing.md} 0;
  }
`;

interface BeachListViewProps {
  beaches: Beach[];
  onViewHistory?: (beach: Beach) => void;
}

export function BeachListView({ beaches, onViewHistory }: BeachListViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentBeach = beaches[currentIndex];
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === beaches.length - 1;

  // Calculate stats
  const properCount = beaches.filter((b) => b.analises[0]?.condicao === 'PRÓPRIA').length;
  const improperCount = beaches.filter((b) => b.analises[0]?.condicao === 'IMPRÓPRIA').length;
  const noDataCount = beaches.filter((b) => !b.analises[0]).length;

  // Keyboard navigation (up/down arrows)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp' && !isFirst) {
        setCurrentIndex((prev) => prev - 1);
      } else if (e.key === 'ArrowDown' && !isLast) {
        setCurrentIndex((prev) => prev + 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFirst, isLast]);

  const handleSelectBeach = (index: number) => {
    setCurrentIndex(index);
  };

  const latestAnalysis = currentBeach.analises[0];

  return (
    <ListView>
      <TopBar>
        <Stats>
          <StatItem $color="#28a745">
            Próprias: <strong>{properCount}</strong>
          </StatItem>
          <StatItem $color="#dc3545">
            Impróprias: <strong>{improperCount}</strong>
          </StatItem>
          {noDataCount > 0 && (
            <StatItem $color="#ffc107">
              Sem Dados: <strong>{noDataCount}</strong>
            </StatItem>
          )}
        </Stats>
        <Position>
          Praia {currentIndex + 1} de {beaches.length}
        </Position>
      </TopBar>

      <ContentLayout>
        {/* Sidebar with beach list */}
        <Sidebar>
          <SidebarHeader>
            <Waves size={20} />
            Praias Monitoradas
          </SidebarHeader>
          <BeachList>
            {beaches.map((beach, index) => {
              const isSelected = index === currentIndex;
              const isClosest = index === 0;
              const beachAnalysis = beach.analises[0];

              return (
                <BeachListItem
                  key={`${beach.balneario}-${beach.ponto_nome}`}
                  $isSelected={isSelected}
                  onClick={() => handleSelectBeach(index)}
                >
                  <BeachItemHeader>
                    <BeachItemName>{beach.balneario}</BeachItemName>
                    {isClosest && <BeachItemBadge $isClosest>Mais Próxima</BeachItemBadge>}
                    {!isClosest && beach.distancia && (
                      <BeachItemBadge>{beach.distancia.toFixed(1)} km</BeachItemBadge>
                    )}
                  </BeachItemHeader>
                  <BeachItemDetails>
                    <BeachItemLocation>{beach.municipio}</BeachItemLocation>
                    <BeachItemStatus $condition={beachAnalysis?.condicao}>
                      {beachAnalysis?.condicao || 'Sem dados'}
                    </BeachItemStatus>
                  </BeachItemDetails>
                </BeachListItem>
              );
            })}
          </BeachList>
        </Sidebar>

        {/* Main beach card */}
        <BeachCard>
        <BeachHeader>
          {isFirst && (
            <ClosestBadge>
              <MapPin size={16} />
              Mais Próxima
            </ClosestBadge>
          )}
          <BeachName>{currentBeach.balneario}</BeachName>
          <BeachLocation>
            {currentBeach.localizacao || currentBeach.ponto_nome} • {currentBeach.municipio}
          </BeachLocation>
          {currentBeach.distancia !== undefined && (
            <DistanceBadge>
              <Ruler size={16} style={{ marginRight: '4px' }} />
              {currentBeach.distancia.toFixed(1)} km do totem
            </DistanceBadge>
          )}
        </BeachHeader>

        <BeachContent>
          <Section>
            <SectionTitle>
              <BarChart3 size={20} />
              Condição Atual
            </SectionTitle>
            <StatusCard analysis={latestAnalysis} />
          </Section>

          <Divider />

          <Section>
            <SectionTitle>
              <MapPin size={20} />
              Informações da Praia
            </SectionTitle>
            <InfoGrid>
              <InfoItem>
                <InfoLabel>Município</InfoLabel>
                <InfoValue>{currentBeach.municipio}</InfoValue>
              </InfoItem>
              <InfoItem>
                <InfoLabel>Ponto de Monitoramento</InfoLabel>
                <InfoValue>{currentBeach.ponto_nome}</InfoValue>
              </InfoItem>
              {currentBeach.localizacao && (
                <InfoItem>
                  <InfoLabel>Localização</InfoLabel>
                  <InfoValue>{currentBeach.localizacao}</InfoValue>
                </InfoItem>
              )}
              <InfoItem>
                <InfoLabel>Coordenadas</InfoLabel>
                <InfoValue>
                  {parseFloat(currentBeach.latitude).toFixed(5)}°,{' '}
                  {parseFloat(currentBeach.longitude).toFixed(5)}°
                </InfoValue>
              </InfoItem>
            </InfoGrid>
          </Section>

          {currentBeach.analises.length > 1 && onViewHistory && (
            <>
              <Divider />
              <Section>
                <HistoryButton onClick={() => onViewHistory(currentBeach)}>
                  <Calendar size={20} />
                  Ver Histórico de Análises ({currentBeach.analises.length})
                </HistoryButton>
              </Section>
            </>
          )}
        </BeachContent>
      </BeachCard>
      </ContentLayout>
    </ListView>
  );
}
