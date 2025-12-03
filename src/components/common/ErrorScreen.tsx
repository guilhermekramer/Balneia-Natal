import styled from 'styled-components';
import { XCircle } from 'lucide-react';

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
`;

const ErrorIcon = styled.div`
  width: 80px;
  height: 80px;
  background: ${({ theme }) => theme.colors.dangerLight};
  border-radius: ${({ theme }) => theme.borderRadius.circle};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  box-shadow: ${({ theme }) => theme.shadows.medium};
`;

const ErrorTitle = styled.h2`
  font-size: ${({ theme }) => theme.fontSizes.xlarge};
  color: ${({ theme }) => theme.colors.danger};
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;

const ErrorMessage = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.medium};
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 500px;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  line-height: 1.6;
`;

const ErrorDetails = styled.div`
  background: ${({ theme }) => theme.colors.dangerBg};
  border-left: 4px solid ${({ theme }) => theme.colors.danger};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.small};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  max-width: 600px;
  width: 100%;
`;

const DetailsList = styled.ul`
  list-style: none;
  text-align: left;
  margin: 0;
  padding: 0;

  li {
    padding: ${({ theme }) => theme.spacing.xs} 0;
    color: ${({ theme }) => theme.colors.textDark};
    font-size: ${({ theme }) => theme.fontSizes.normal};

    &:before {
      content: '•';
      margin-right: ${({ theme }) => theme.spacing.sm};
      color: ${({ theme }) => theme.colors.danger};
      font-weight: bold;
    }
  }
`;

const RetryButton = styled.button`
  background: ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.white};
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.round};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: 600;
  box-shadow: ${({ theme }) => theme.shadows.medium};
  transition: all ${({ theme }) => theme.transitions.fast};

  &:hover {
    background: ${({ theme }) => theme.colors.primaryDark};
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.large};
  }

  &:active {
    transform: translateY(0);
  }
`;

interface ErrorScreenProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorScreen({ message, onRetry }: ErrorScreenProps) {
  return (
    <ErrorContainer>
      <ErrorIcon>
        <XCircle size={40} />
      </ErrorIcon>
      <ErrorTitle>Erro ao Carregar Dados</ErrorTitle>
      <ErrorMessage>{message}</ErrorMessage>

      <ErrorDetails>
        <DetailsList>
          <li>Verifique sua conexão com a internet</li>
          <li>O servidor pode estar temporariamente indisponível</li>
          <li>Tente novamente em alguns instantes</li>
        </DetailsList>
      </ErrorDetails>

      {onRetry && <RetryButton onClick={onRetry}>Tentar Novamente</RetryButton>}
    </ErrorContainer>
  );
}
