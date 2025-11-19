import styled from 'styled-components';

const SpinnerContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  padding: ${({ theme }) => theme.spacing.xl};
  gap: ${({ theme }) => theme.spacing.lg};
`;

const Spinner = styled.div`
  width: 60px;
  height: 60px;
  border: 6px solid ${({ theme }) => theme.colors.border};
  border-top-color: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  animation: spin 1s linear infinite;
`;

const LoadingText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.large};
  color: ${({ theme }) => theme.colors.textMuted};
  font-weight: 500;
`;

const LoadingSubtext = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.normal};
  color: ${({ theme }) => theme.colors.textLight};
  text-align: center;
  max-width: 400px;
`;

interface LoadingSpinnerProps {
  message?: string;
  subtext?: string;
}

export function LoadingSpinner({
  message = 'Carregando dados...',
  subtext = 'Buscando informações sobre as praias'
}: LoadingSpinnerProps) {
  return (
    <SpinnerContainer>
      <Spinner />
      <LoadingText>{message}</LoadingText>
      {subtext && <LoadingSubtext>{subtext}</LoadingSubtext>}
    </SpinnerContainer>
  );
}
