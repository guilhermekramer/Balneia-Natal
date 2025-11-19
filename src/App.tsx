import { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import styled from 'styled-components';
import { theme } from './styles/theme';
import { GlobalStyles } from './styles/GlobalStyles';
import { Header } from './components/layout/Header';
import { MapView } from './components/map/MapView';
import { BeachDetail } from './components/beach/BeachDetail';
import { BeachHistory } from './components/beach/BeachHistory';
import { LoadingSpinner } from './components/common/LoadingSpinner';
import { ErrorScreen } from './components/common/ErrorScreen';
import { useBeachData } from './hooks/useBeachData';
import { useInactivityReset } from './hooks/useInactivityReset';
import { Beach } from './types/beach';

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: ${({ theme }) => theme.colors.background};
`;

const MainContent = styled.main`
  flex: 1;
  padding: ${({ theme }) => theme.spacing.lg};
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    padding: ${({ theme }) => theme.spacing.md};
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.sm};
  }
`;

function App() {
  const { beaches, loading, error, refetch } = useBeachData();
  const [selectedBeach, setSelectedBeach] = useState<Beach | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  // Kiosk mode: Reset to map view after inactivity
  useInactivityReset(() => {
    setSelectedBeach(null);
    setShowHistory(false);
  });

  const handleBeachSelect = (beach: Beach) => {
    setSelectedBeach(beach);
    setShowHistory(false);
  };

  const handleCloseDetail = () => {
    setSelectedBeach(null);
    setShowHistory(false);
  };

  const handleViewHistory = () => {
    setShowHistory(true);
  };

  const handleCloseHistory = () => {
    setShowHistory(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <AppContainer>
        <Header />

        <MainContent>
          {loading && <LoadingSpinner />}

          {error && <ErrorScreen message={error} onRetry={refetch} />}

          {!loading && !error && beaches.length > 0 && (
            <>
              <MapView
                beaches={beaches}
                selectedBeach={selectedBeach}
                onBeachSelect={handleBeachSelect}
              />

              <BeachDetail
                beach={selectedBeach}
                isOpen={!!selectedBeach && !showHistory}
                onClose={handleCloseDetail}
                onViewHistory={handleViewHistory}
              />

              <BeachHistory
                beach={selectedBeach}
                isOpen={showHistory}
                onClose={handleCloseHistory}
              />
            </>
          )}

          {!loading && !error && beaches.length === 0 && (
            <ErrorScreen
              message="Nenhuma praia encontrada no período selecionado"
              onRetry={refetch}
            />
          )}
        </MainContent>
      </AppContainer>
    </ThemeProvider>
  );
}

export default App;
