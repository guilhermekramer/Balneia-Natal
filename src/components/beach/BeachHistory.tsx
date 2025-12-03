import styled from 'styled-components';
import { Check, X } from 'lucide-react';
import { Beach } from '../../types/beach';
import { formatDate } from '../../utils/date';

const HistoryPanel = styled.div<{ $isOpen: boolean }>`
  position: fixed;
  top: 120px;
  right: ${({ $isOpen }) => ($isOpen ? '0' : '-500px')};
  width: 500px;
  max-width: 90vw;
  height: calc(100vh - 120px);
  background: ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.large};
  z-index: ${({ theme }) => theme.zIndex.modal + 1};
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
    width: 420px;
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

const Title = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  margin: 0 40px 0 0;
  font-weight: bold;

  @media (max-height: 700px) {
    font-size: ${({ theme }) => theme.fontSizes.large};
  }
`;

const Subtitle = styled.p`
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

const Timeline = styled.div`
  position: relative;
  padding-left: ${({ theme }) => theme.spacing.lg};

  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${({ theme }) => theme.colors.border};
  }

  @media (max-height: 700px) {
    padding-left: ${({ theme }) => theme.spacing.md};
  }
`;

const TimelineItem = styled.div`
  position: relative;
  padding-bottom: ${({ theme }) => theme.spacing.lg};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  &:last-child {
    padding-bottom: 0;
    margin-bottom: 0;
  }

  @media (max-height: 700px) {
    padding-bottom: ${({ theme }) => theme.spacing.md};
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const TimelineDot = styled.div<{ $condition: 'PRÓPRIA' | 'IMPRÓPRIA' }>`
  position: absolute;
  left: -${({ theme }) => theme.spacing.lg};
  top: 0;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: ${({ theme, $condition }) =>
    $condition === 'PRÓPRIA' ? theme.colors.success : theme.colors.danger};
  border: 3px solid ${({ theme }) => theme.colors.white};
  box-shadow: ${({ theme }) => theme.shadows.small};
  transform: translateX(-7px);
  z-index: 1;
`;

const AnalysisCard = styled.div<{ $condition: 'PRÓPRIA' | 'IMPRÓPRIA' }>`
  background: ${({ theme, $condition }) =>
    $condition === 'PRÓPRIA' ? theme.colors.successBg : theme.colors.dangerBg};
  border-left: 4px solid ${({ theme, $condition }) =>
    $condition === 'PRÓPRIA' ? theme.colors.success : theme.colors.danger};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.small};

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.sm};
  }
`;

const AnalysisDate = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
  margin-bottom: ${({ theme }) => theme.spacing.xs};
`;

const AnalysisStatus = styled.div<{ $condition: 'PRÓPRIA' | 'IMPRÓPRIA' }>`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: bold;
  color: ${({ theme, $condition }) =>
    $condition === 'PRÓPRIA' ? theme.colors.success : theme.colors.danger};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.xs};
`;

const AnalysisDetails = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.xs};
  font-size: ${({ theme }) => theme.fontSizes.small};
  margin-top: ${({ theme }) => theme.spacing.sm};

  @media (max-height: 700px) {
    gap: ${({ theme }) => theme.spacing.xs};
    margin-top: ${({ theme }) => theme.spacing.xs};
  }
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  color: ${({ theme }) => theme.colors.textDark};
`;

const DetailLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
`;

const DetailValue = styled.span`
  font-weight: 600;
`;

const Summary = styled.div`
  background: ${({ theme }) => theme.colors.background};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  margin-bottom: ${({ theme }) => theme.spacing.lg};

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.sm};
    margin-bottom: ${({ theme }) => theme.spacing.md};
  }
`;

const SummaryTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  color: ${({ theme }) => theme.colors.textDark};
`;

const SummaryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: ${({ theme }) => theme.spacing.md};
`;

const SummaryItem = styled.div`
  text-align: center;
`;

const SummaryValue = styled.div<{ $color: string }>`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  font-weight: bold;
  color: ${({ $color }) => $color};
`;

const SummaryLabel = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted};
  margin-top: ${({ theme }) => theme.spacing.xs};
`;

interface BeachHistoryProps {
  beach: Beach | null;
  isOpen: boolean;
  onClose: () => void;
}

export function BeachHistory({ beach, isOpen, onClose }: BeachHistoryProps) {
  if (!beach) return null;

  const properCount = beach.analises.filter((a) => a.condicao === 'PRÓPRIA').length;
  const improperCount = beach.analises.filter((a) => a.condicao === 'IMPRÓPRIA').length;

  return (
    <HistoryPanel $isOpen={isOpen}>
      <PanelHeader>
        <CloseButton onClick={onClose}>×</CloseButton>
        <Title>Histórico de Análises</Title>
        <Subtitle>{beach.balneario}</Subtitle>
      </PanelHeader>

      <PanelContent>
        <Summary>
          <SummaryTitle>Resumo do Período</SummaryTitle>
          <SummaryGrid>
            <SummaryItem>
              <SummaryValue $color="#28a745">{properCount}</SummaryValue>
              <SummaryLabel>Própria</SummaryLabel>
            </SummaryItem>
            <SummaryItem>
              <SummaryValue $color="#dc3545">{improperCount}</SummaryValue>
              <SummaryLabel>Imprópria</SummaryLabel>
            </SummaryItem>
          </SummaryGrid>
        </Summary>

        <Timeline>
          {beach.analises.map((analysis, index) => (
            <TimelineItem key={`${analysis.data}-${index}`}>
              <TimelineDot $condition={analysis.condicao} />
              <AnalysisCard $condition={analysis.condicao}>
                <AnalysisDate>{formatDate(analysis.data)}</AnalysisDate>
                <AnalysisStatus $condition={analysis.condicao}>
                  {analysis.condicao === 'PRÓPRIA' ? <Check size={18} /> : <X size={18} />}
                  {analysis.condicao === 'PRÓPRIA' ? 'Própria para Banho' : 'Imprópria para Banho'}
                </AnalysisStatus>
                <AnalysisDetails>
                  {analysis.coliformes_fecais && (
                    <DetailRow>
                      <DetailLabel>Coliformes Fecais:</DetailLabel>
                      <DetailValue>{analysis.coliformes_fecais}</DetailValue>
                    </DetailRow>
                  )}
                  {analysis.escherichia_coli && (
                    <DetailRow>
                      <DetailLabel>Escherichia Coli:</DetailLabel>
                      <DetailValue>{analysis.escherichia_coli}</DetailValue>
                    </DetailRow>
                  )}
                </AnalysisDetails>
              </AnalysisCard>
            </TimelineItem>
          ))}
        </Timeline>
      </PanelContent>
    </HistoryPanel>
  );
}
