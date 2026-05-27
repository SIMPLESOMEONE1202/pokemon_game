import { RotateCcw } from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';
import HealthBar from './HealthBar.jsx';
import MoveButton from './MoveButton.jsx';

export default function BattleUI() {
  const { player, enemy, availableMoves, isResolving, performMove, log, restartBattle } = useGame();

  if (!player || !enemy) return null;

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="grid gap-3">
        <HealthBar label={enemy.name} value={enemy.currentHp} max={enemy.maxHp} type={enemy.type} align="right" />
        <HealthBar label={player.name} value={player.currentHp} max={player.maxHp} type={player.type} />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between gap-3">
          <h2 className="font-display text-2xl font-black">Moves</h2>
          <button
            className="grid h-10 w-10 place-items-center rounded border-2 border-[#142432] bg-white shadow-pixel transition hover:-translate-y-0.5"
            onClick={restartBattle}
            title="Restart"
            type="button"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {availableMoves.map((move) => (
            <MoveButton
              disabled={isResolving}
              key={move.id}
              move={move}
              onClick={() => performMove(move.id)}
            />
          ))}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden rounded border-2 border-[#142432] bg-[#142432] p-3 text-white">
        <h3 className="mb-2 font-display text-lg font-black">Battle Log</h3>
        <ol className="space-y-2 overflow-auto pr-1 text-sm leading-5 text-white/82">
          {log.map((entry, index) => (
            <li className={index === 0 ? 'text-white' : ''} key={`${entry}-${index}`}>
              {entry}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
