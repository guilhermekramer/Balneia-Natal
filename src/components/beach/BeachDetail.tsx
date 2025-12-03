import styled from 'styled-components';
import { BarChart3, MapPin, Calendar, Info } from 'lucide-react';
import { Beach } from '../../types/beach';
import { StatusCard } from './StatusCard';

const DetailPanel = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 120px;
  right: ${({ $isOpen }) => ($isOpen ? '0' : '-450px')};
  width: 450px;
  max-width: 90vw;
  height: calc(100vh - 120px);
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.large};
  z-index: ${({ theme }) => theme.zIndex.modal};
  transition: right ${({ theme }) => theme.transitions.medium};
  overflow-y: auto;
  display: flex;
  flex-direction: column;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: 100px;
    height: calc(100vh - 100px);
    width: 100%;
    max-width: 100%;
    right: ${({ $isOpen }) => ($isOpen ? '0' : '-100%')};
  }

  @media (max-height: 700px) {
    top: 80px;
    height: calc(100vh - 80px);
    width: 380px;
  }
`;

const PanelHeader = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  background: ${({ theme }) => theme.gradients.blue};
  color: ${({ theme }) => theme.colors.white};
  position: sticky;
  top: 0;
  z-index: 1;

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: ${({ theme }) => theme.spacing.md};
  right: ${({ theme }) => theme.spacing.md};
  width: 36px;
  height: 36px;
  border-radius: ${({ theme }) => theme.borderRadius.circle};
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.primary};
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.background};
    transform: scale(1.1);
  }
`;

const BeachTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  margin: 0 40px 0 0;
  font-weight: bold;

  @media (max-height: 700px) {
    font-size: ${({ theme }) => theme.fontSizes.large};
  }
`;

const BeachSubtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.normal};
  margin: ${({ theme }) => theme.spacing.xs} 0 0 0;
  color: ${({ theme }) => theme.colors.white};
`;

const PanelContent = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  flex: 1;
  overflow-y: auto;

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const Section = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};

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

interface BeachDetailProps {
  beach: Beach | null;
  isOpen: boolean;
  onClose: () => void;
  onViewHistory?: () => void;
}

export function BeachDetail({ beach, isOpen, onClose, onViewHistory }: BeachDetailProps) {
  if (!beach) return null;

  const latestAnalysis = beach.analises[0];

  return (
    <DetailPanel $isOpen={isOpen}>
      <PanelHeader>
        <CloseButton onClick={onClose}>×</CloseButton>
        <BeachTitle>{beach.balneario}</BeachTitle>
        <BeachSubtitle>
          {beach.localizacao || beach.ponto_nome} • {beach.municipio}
        </BeachSubtitle>
      </PanelHeader>

      <PanelContent>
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
              <InfoValue>{beach.municipio}</InfoValue>
            </InfoItem>
            <InfoItem>
              <InfoLabel>Ponto de Monitoramento</InfoLabel>
              <InfoValue>{beach.ponto_nome}</InfoValue>
            </InfoItem>
            {beach.localizacao && (
              <InfoItem>
                <InfoLabel>Localização</InfoLabel>
                <InfoValue>{beach.localizacao}</InfoValue>
              </InfoItem>
            )}
            {beach.distancia !== undefined && (
              <InfoItem>
                <InfoLabel>Distância do Totem</InfoLabel>
                <InfoValue>{beach.distancia.toFixed(1)} km</InfoValue>
              </InfoItem>
            )}
            <InfoItem>
              <InfoLabel>Coordenadas</InfoLabel>
              <InfoValue>
                {parseFloat(beach.latitude).toFixed(5)}°, {parseFloat(beach.longitude).toFixed(5)}°
              </InfoValue>
            </InfoItem>
          </InfoGrid>
        </Section>

        {beach.analises.length > 1 && onViewHistory && (
          <>
            <Divider />
            <Section>
              <HistoryButton onClick={onViewHistory}>
                <Calendar size={20} />
                Ver Histórico de Análises ({beach.analises.length})
              </HistoryButton>
            </Section>
          </>
        )}

        <Divider />

        <Section>
          <SectionTitle>
            <Info size={20} />
            Sobre a Balneabilidade
          </SectionTitle>
          <InfoGrid>
            <InfoItem>
              <InfoValue style={{ fontSize: '0.9rem', fontWeight: 400, lineHeight: 1.6 }}>
                A balneabilidade indica se a água da praia está adequada para banho. A classificação
                é baseada em análises de coliformes fecais e Escherichia coli, seguindo a resolução
                CONAMA 274/2000.
                <br /><br />
                <strong>Própria:</strong> Níveis seguros para banho
                <br />
                <strong>Imprópria:</strong> Níveis acima do limite recomendado
              </InfoValue>
            </InfoItem>
          </InfoGrid>
        </Section>
      </PanelContent>
    </DetailPanel>
  );
}
