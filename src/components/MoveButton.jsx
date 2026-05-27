import { Shield, Sparkles, Swords } from 'lucide-react';

function MoveIcon({ move }) {
  if (move.effect === 'heal') return <Sparkles className="h-5 w-5" aria-hidden="true" />;
  if (move.effect === 'guard') return <Shield className="h-5 w-5" aria-hidden="true" />;
  return <Swords className="h-5 w-5" aria-hidden="true" />;
}

export default function MoveButton({ move, disabled, onClick }) {
  return (
    <button
      className="group flex min-h-[92px] flex-col justify-between rounded border-2 border-[#142432] bg-white p-3 text-left shadow-pixel transition hover:-translate-y-0.5 hover:bg-[#fff8dc] disabled:translate-y-0 disabled:opacity-55"
      disabled={disabled}
      onClick={onClick}
      title={move.description}
      type="button"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="font-display text-lg font-black leading-tight">{move.name}</span>
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded border-2 border-[#142432] bg-[#2ec4b6] text-[#142432]">
          <MoveIcon move={move} />
        </span>
      </span>
      <span className="mt-3 flex items-center justify-between gap-2 text-xs font-black uppercase tracking-[0.14em] text-[#42505c]">
        <span>{move.type}</span>
        <span>{move.power > 0 ? `${move.power} PWR` : move.effect}</span>
      </span>
    </button>
  );
}
