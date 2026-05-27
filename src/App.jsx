import { GameProvider, useGame } from './context/GameContext.jsx';
import BattleUI from './components/BattleUI.jsx';
import CreatureSelect from './components/CreatureSelect.jsx';
import EndScreen from './components/EndScreen.jsx';
import GameCanvas from './components/GameCanvas.jsx';
import { Swords, Sparkles } from 'lucide-react';

function GameShell() {
  const game = useGame();
  const { screen, startSelection, restartBattle } = game;

  return (
    <main className="min-h-screen overflow-hidden bg-[#10242f] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-4 sm:px-6 lg:px-8">
        <header className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <button
            className="flex items-center gap-3 rounded border-2 border-white/20 bg-white/10 px-3 py-2 text-left shadow-pixel backdrop-blur transition hover:bg-white/15"
            onClick={restartBattle}
            type="button"
          >
            <Sparkles className="h-5 w-5 text-[#ffd166]" aria-hidden="true" />
            <span>
              <span className="block font-display text-xl font-black leading-none tracking-normal">
                PokeBattle Arena
              </span>
              <span className="text-xs uppercase tracking-[0.18em] text-white/60">
                Retro turn-based combat
              </span>
            </span>
          </button>
          <div className="rounded border border-white/15 bg-black/20 px-3 py-2 text-sm text-white/75">
            MVP build · React + Phaser
          </div>
        </header>

        <section className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="relative min-h-[420px] overflow-hidden rounded border-2 border-white/15 bg-[#173743] shadow-pixel">
            <GameCanvas />
            {screen === 'home' && (
              <div className="absolute inset-0 flex items-center justify-center bg-[rgba(16,36,47,0.62)] p-6">
                <div className="max-w-xl text-center">
                  <h1 className="font-display text-5xl font-black leading-none text-white sm:text-7xl">
                    PokeBattle Arena
                  </h1>
                  <p className="mx-auto mt-4 max-w-md text-base text-white/78 sm:text-lg">
                    Pick a creature, read the turn order, and outplay the AI in a fast arena duel.
                  </p>
                  <button
                    className="mt-8 inline-flex items-center gap-2 rounded border-2 border-[#ffe66d] bg-[#ffbe0b] px-6 py-3 font-display text-lg font-black text-[#10242f] shadow-pixel transition hover:-translate-y-0.5 hover:bg-[#ffd166]"
                    onClick={startSelection}
                    type="button"
                  >
                    <Swords className="h-5 w-5" aria-hidden="true" />
                    Start Battle
                  </button>
                </div>
              </div>
            )}
          </div>

          <aside className="min-h-[420px] rounded border-2 border-white/15 bg-[#f7f2dc] p-3 text-[#142432] shadow-pixel sm:p-4">
            {screen === 'select' && <CreatureSelect />}
            {screen === 'battle' && <BattleUI />}
            {screen === 'ended' && <EndScreen />}
            {screen === 'home' && (
              <div className="flex h-full flex-col justify-end gap-4 p-2">
                <div>
                  <h2 className="font-display text-3xl font-black">Arena Brief</h2>
                  <p className="mt-2 text-sm leading-6 text-[#42505c]">
                    Three starter creatures are ready for a 1v1 battle. Type matchups, critical hits,
                    guard turns, and healing moves are already wired into the battle engine.
                  </p>
                </div>
                <button
                  className="inline-flex items-center justify-center gap-2 rounded border-2 border-[#142432] bg-[#2ec4b6] px-4 py-3 font-display font-black text-[#10242f] shadow-pixel transition hover:-translate-y-0.5"
                  onClick={startSelection}
                  type="button"
                >
                  <Swords className="h-5 w-5" aria-hidden="true" />
                  Choose Creature
                </button>
              </div>
            )}
          </aside>
        </section>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <GameProvider>
      <GameShell />
    </GameProvider>
  );
}
