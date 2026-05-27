import { createContext, useContext } from 'react';
import useBattle from '../hooks/useBattle.js';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const game = useBattle();

  return <GameContext.Provider value={game}>{children}</GameContext.Provider>;
}

export function useGame() {
  const value = useContext(GameContext);

  if (!value) {
    throw new Error('useGame must be used inside GameProvider');
  }

  return value;
}
