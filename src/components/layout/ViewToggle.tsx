import styled from 'styled-components';
import { List, Map } from 'lucide-react';

const ToggleContainer = styled.div`
  position: fixed;
  top: ${({ theme }) => theme.spacing.xl};
  right: ${({ theme }) => theme.spacing.xl};
  z-index: ${({ theme }) => theme.zIndex.fixed};
  display: flex;
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.borderRadius.round};
  box-shadow: ${({ theme }) => theme.shadows.large};
  overflow: hidden;

  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    top: ${({ theme }) => theme.spacing.md};
    right: ${({ theme }) => theme.spacing.md};
  }

  @media (max-height: 700px) {
    top: ${({ theme }) => theme.spacing.md};
    right: ${({ theme }) => theme.spacing.md};
  }
`;

const ToggleButton = styled.button<{ $isActive: boolean }>`
  padding: ${({ theme }) => theme.spacing.md} ${({ theme }) => theme.spacing.lg};
  background: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.primary : theme.colors.white};
  color: ${({ theme, $isActive }) =>
    $isActive ? theme.colors.white : theme.colors.textDark};
  font-size: ${({ theme }) => theme.fontSizes.medium};
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all ${({ theme }) => theme.transitions.fast};
  display: flex;
  align-items: center;
  gap: ${({ theme }) => theme.spacing.sm};
  min-width: 100px;
  justify-content: center;

  &:hover {
    background: ${({ theme, $isActive }) =>
      $isActive ? theme.colors.primaryDark : theme.colors.background};
  }

  &:active {
    transform: scale(0.98);
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    min-width: 80px;
    font-size: ${({ theme }) => theme.fontSizes.normal};
  }

  @media (max-height: 700px) {
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    font-size: ${({ theme }) => theme.fontSizes.normal};
  }
`;

export type ViewMode = 'map' | 'list';

interface ViewToggleProps {
  currentView: ViewMode;
  onToggle: (view: ViewMode) => void;
}

export function ViewToggle({ currentView, onToggle }: ViewToggleProps) {
  return (
    <ToggleContainer>
      <ToggleButton
        $isActive={currentView === 'list'}
        onClick={() => onToggle('list')}
        title="Ver como lista"
      >
        <List size={20} />
        <span>Lista</span>
      </ToggleButton>
      <ToggleButton
        $isActive={currentView === 'map'}
        onClick={() => onToggle('map')}
        title="Ver no mapa"
      >
        <Map size={20} />
        <span>Mapa</span>
      </ToggleButton>
    </ToggleContainer>
  );
}
