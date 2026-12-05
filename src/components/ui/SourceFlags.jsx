/**
 * Where our raw material comes from, as small flag badges.
 * Flags are inline SVG (emoji flags don't render on Windows).
 */
export const sources = [
  { code: "us", country: "USA", item: "Whey" },
  { code: "nz", country: "New Zealand", item: "Whey" },
  { code: "de", country: "Germany", item: "Creapure® creatine" },
];

export default function SourceFlags({ className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {sources.map((s) => (
        <li key={s.code} className="flex items-center gap-2.5 border border-line py-1.5 pl-2 pr-3">
          <Flag code={s.code} />
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-warm">{s.country}</span>
          <span aria-hidden className="h-3 w-px bg-line" />
          <span className="text-xs text-mute">{s.item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Flag({ code, className = "" }) {
  const Art = flags[code];
  return (
    <svg viewBox="0 0 30 20" className={`h-4 w-6 shrink-0 overflow-hidden rounded-[2px] ring-1 ring-white/15 ${className}`} aria-hidden>
      <Art />
    </svg>
  );
}

const flags = {
  de: () => (
    <>
      <rect width="30" height="6.67" fill="#000" />
      <rect y="6.67" width="30" height="6.67" fill="#DD0000" />
      <rect y="13.33" width="30" height="6.67" fill="#FFCE00" />
    </>
  ),
  us: () => (
    <>
      <rect width="30" height="20" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 20) / 13} width="30" height={20 / 13} fill="#B22234" />
      ))}
      <rect width="12" height={(20 / 13) * 7} fill="#3C3B6E" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1, 2, 3, 4].map((c) => <circle key={`${r}${c}`} cx={1.4 + c * 2.3} cy={1.5 + r * 2.4} r="0.45" fill="#fff" />)
      )}
    </>
  ),
  nz: () => (
    <>
      <rect width="30" height="20" fill="#012169" />
      {/* Union Jack canton, clipped to the top-left quarter */}
      <svg width="15" height="10" viewBox="0 0 60 30">
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
        <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2" />
        <path d="M30,0 V30 M0,15 H60" stroke="#fff" strokeWidth="10" />
        <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
      </svg>
      {/* Southern Cross */}
      {[
        [22.5, 4.2],
        [19.8, 9.2],
        [25.2, 8.3],
        [22.5, 16],
      ].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="1.1" fill="#C8102E" stroke="#fff" strokeWidth="0.45" />
      ))}
    </>
  ),
};
