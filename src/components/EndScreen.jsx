import { RotateCcw, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';

export default function EndScreen() {
  const { winner, player, enemy, log, startSelection, restartBattle } = useGame();
  const victory = winner === 'player';

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="rounded border-2 border-[#142432] bg-white p-4 shadow-pixel">
        <div className="mb-3 grid h-14 w-14 place-items-center rounded border-2 border-[#142432] bg-[#ffbe0b]">
          <Trophy className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="font-display text-4xl font-black">{victory ? 'Victory' : 'Defeat'}</h2>
        <p className="mt-2 text-sm leading-6 text-[#42505c]">
          {victory
            ? `${player?.name} knocked out ${enemy?.name}. The arena lights are yours.`
            : `${enemy?.name} held the line. Pick a new matchup and run it back.`}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        <button
          className="inline-flex items-center justify-center gap-2 rounded border-2 border-[#142432] bg-[#2ec4b6] px-4 py-3 font-display font-black text-[#10242f] shadow-pixel transition hover:-translate-y-0.5"
          onClick={startSelection}
          type="button"
        >
          <Trophy className="h-5 w-5" aria-hidden="true" />
          New Match
        </button>
        <button
          className="inline-flex items-center justify-center gap-2 rounded border-2 border-[#142432] bg-white px-4 py-3 font-display font-black text-[#10242f] shadow-pixel transition hover:-translate-y-0.5"
          onClick={restartBattle}
          type="button"
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          Home
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-auto rounded border-2 border-[#142432] bg-[#142432] p-3 text-sm leading-5 text-white/82">
        {log.map((entry, index) => (
          <p className={index === 0 ? 'mb-2 text-white' : 'mb-2'} key={`${entry}-${index}`}>
            {entry}
          </p>
        ))}
      </div>
    </div>
  );
}
