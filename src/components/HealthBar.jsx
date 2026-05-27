export default function HealthBar({ label, value, max, type, align = 'left' }) {
  const ratio = max > 0 ? Math.max(0, Math.min(1, value / max)) : 0;
  const fill =
    ratio > 0.5
      ? 'bg-[#2ec4b6]'
      : ratio > 0.25
        ? 'bg-[#ffbe0b]'
        : 'bg-[#e71d36]';

  return (
    <div className={align === 'right' ? 'text-right' : 'text-left'}>
      <div className="mb-1 flex items-end justify-between gap-2">
        <span className="font-display text-lg font-black">{label}</span>
        <span className="rounded bg-[#142432] px-2 py-1 text-xs font-bold uppercase tracking-[0.16em] text-white">
          {type}
        </span>
      </div>
      <div className="h-4 overflow-hidden rounded border-2 border-[#142432] bg-[#d6d1bd]">
        <div className={`${fill} h-full transition-all duration-500`} style={{ width: `${ratio * 100}%` }} />
      </div>
      <p className="mt-1 text-xs font-bold text-[#42505c]">
        {value} / {max} HP
      </p>
    </div>
  );
}
