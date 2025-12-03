import styled from 'styled-components';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { Analysis, BeachCondition } from '../../types/beach';
import { formatDate } from '../../utils/date';

const Card = styled.div<{ $condition: BeachCondition | 'SEM_DADOS' }>`
  background: ${({ theme, $condition }) => {
    if ($condition === 'PRÓPRIA') return theme.colors.successBg;
    if ($condition === 'IMPRÓPRIA') return theme.colors.dangerBg;
    return theme.colors.warningBg;
  }};
  border-left: 6px solid ${({ theme, $condition }) => {
    if ($condition === 'PRÓPRIA') return theme.colors.success;
    if ($condition === 'IMPRÓPRIA') return theme.colors.danger;
    return theme.colors.warning;
  }};
  padding: ${({ theme }) => theme.spacing.lg};
  border-radius: ${({ theme }) => theme.borderRadius.medium};
  box-shadow: ${({ theme }) => theme.shadows.small};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.md};
  }

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.md};
  }
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.md};

  @media (max-height: 700px) {
    gap: ${({ theme }) => theme.spacing.sm};
    margin-bottom: ${({ theme }) => theme.spacing.sm};
  }
`;

const Icon = styled.div<{ $condition: BeachCondition | 'SEM_DADOS' }>`
  width: 50px;
  height: 50px;
  border-radius: ${({ theme }) => theme.borderRadius.circle};
  background: ${({ theme, $condition }) => {
    if ($condition === 'PRÓPRIA') return theme.colors.success;
    if ($condition === 'IMPRÓPRIA') return theme.colors.danger;
    return theme.colors.warning;
  }};
  color: ${({ theme }) => theme.colors.white};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  font-weight: bold;
  flex-shrink: 0;
`;

const StatusInfo = styled.div`
  flex: 1;
`;

const StatusTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.large};
  font-weight: bold;
  margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  color: ${({ theme }) => theme.colors.textDark};

  @media (max-height: 700px) {
    font-size: ${({ theme }) => theme.fontSizes.medium};
    margin: 0 0 ${({ theme }) => theme.spacing.xs} 0;
  }
`;

const StatusDate = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.small};
  color: ${({ theme }) => theme.colors.textMuted};
  margin: 0;
`;

const Details = styled.div`
  display: grid;
  gap: ${({ theme }) => theme.spacing.sm};
  margin-top: ${({ theme }) => theme.spacing.md};
  padding-top: ${({ theme }) => theme.spacing.md};
  border-top: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-height: 700px) {
    gap: ${({ theme }) => theme.spacing.xs};
    margin-top: ${({ theme }) => theme.spacing.sm};
    padding-top: ${({ theme }) => theme.spacing.sm};
  }
`;

const DetailRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: ${({ theme }) => theme.fontSizes.normal};

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: ${({ theme }) => theme.fontSizes.small};
  }
`;

const DetailLabel = styled.span`
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

const DetailValue = styled.span`
  color: ${({ theme }) => theme.colors.textDark};
  font-weight: 600;
`;

const NoDataMessage = styled.p`
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: ${({ theme }) => theme.fontSizes.normal};
  margin: ${({ theme }) => theme.spacing.sm} 0 0 0;
  font-style: italic;
`;

interface StatusCardProps {
  analysis?: Analysis;
}

export function StatusCard({ analysis }: StatusCardProps) {
  if (!analysis) {
    return (
      <Card $condition="SEM_DADOS">
        <Header>
          <Icon $condition="SEM_DADOS">
            <AlertCircle size={24} />
          </Icon>
          <StatusInfo>
            <StatusTitle>Sem Dados Disponíveis</StatusTitle>
            <StatusDate>Nenhuma análise recente</StatusDate>
          </StatusInfo>
        </Header>
        <NoDataMessage>
          Não há análises de balneabilidade recentes para esta praia.
        </NoDataMessage>
      </Card>
    );
  }

  const condition = analysis.condicao;
  const IconComponent = condition === 'PRÓPRIA' ? CheckCircle2 : XCircle;
  const statusText = condition === 'PRÓPRIA'
    ? 'Própria para Banho'
    : 'Imprópria para Banho';

  return (
    <Card $condition={condition}>
      <Header>
        <Icon $condition={condition}>
          <IconComponent size={24} />
        </Icon>
        <StatusInfo>
          <StatusTitle>{statusText}</StatusTitle>
          <StatusDate>Análise de {formatDate(analysis.data)}</StatusDate>
        </StatusInfo>
      </Header>

      {(analysis.coliformes_fecais || analysis.escherichia_coli) && (
        <Details>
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
          <DetailRow>
            <DetailLabel>Limite CONAMA:</DetailLabel>
            <DetailValue>1000 NMP/100mL</DetailValue>
          </DetailRow>
        </Details>
      )}
    </Card>
  );
}
