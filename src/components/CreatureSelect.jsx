import { Check, Gauge, Heart, Shield, Swords } from 'lucide-react';
import { useGame } from '../context/GameContext.jsx';
import { getMoveById } from '../data/moves.js';

function Stat({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-2 rounded border border-[#142432]/15 bg-white/70 px-2 py-1">
      <span className="flex items-center gap-1 text-xs font-black uppercase tracking-[0.12em] text-[#42505c]">
        <Icon className="h-4 w-4" aria-hidden="true" />
        {label}
      </span>
      <span className="font-display text-lg font-black">{value}</span>
    </div>
  );
}

export default function CreatureSelect() {
  const { creatures, startBattle } = useGame();

  return (
    <div className="flex h-full flex-col gap-4">
      <div>
        <h2 className="font-display text-3xl font-black">Choose Fighter</h2>
        <p className="mt-1 text-sm leading-6 text-[#42505c]">
          Each starter brings a different route through the type triangle.
        </p>
      </div>

      <div className="grid min-h-0 flex-1 gap-3 overflow-auto pr-1">
        {creatures.map((creature) => (
          <article className="rounded border-2 border-[#142432] bg-white p-3 shadow-pixel" key={creature.id}>
            <div className="flex gap-3">
              <div
                className="grid h-20 w-20 shrink-0 place-items-center rounded border-2 border-[#142432]"
                style={{ background: creature.color }}
              >
                <span className="font-display text-3xl font-black text-white drop-shadow">{creature.name[0]}</span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-2xl font-black leading-none">{creature.name}</h3>
                    <p className="mt-1 text-xs font-black uppercase tracking-[0.16em] text-[#42505c]">
                      {creature.type}
                    </p>
                  </div>
                  <button
                    className="grid h-10 w-10 place-items-center rounded border-2 border-[#142432] bg-[#ffbe0b] shadow-pixel transition hover:-translate-y-0.5"
                    onClick={() => startBattle(creature.id)}
                    title={`Select ${creature.name}`}
                    type="button"
                  >
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <Stat icon={Heart} label="HP" value={creature.hp} />
                  <Stat icon={Swords} label="Atk" value={creature.attack} />
                  <Stat icon={Shield} label="Def" value={creature.defense} />
                  <Stat icon={Gauge} label="Spd" value={creature.speed} />
                </div>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {creature.moves.map((moveId) => {
                const move = getMoveById(moveId);
                return (
                  <span
                    className="rounded border border-[#142432]/25 bg-[#f7f2dc] px-2 py-1 text-xs font-bold text-[#42505c]"
                    key={moveId}
                  >
                    {move.name}
                  </span>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
