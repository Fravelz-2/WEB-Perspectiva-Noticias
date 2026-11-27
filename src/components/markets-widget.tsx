import { SEED_MARKETS } from "@/lib/seed-data";

export function MarketsWidget() {
  return (
    <aside className="border-ink border p-4">
      <h2 className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.28em] uppercase">
        Mercados
      </h2>
      <ul className="mt-3 divide-y divide-[var(--rule-soft)]">
        {SEED_MARKETS.map((row) => (
          <li
            key={row.name}
            className="flex items-baseline justify-between py-2 text-sm"
          >
            <span className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.12em] uppercase">
              {row.name}
            </span>
            <span className="tabular-nums">
              {row.value}{" "}
              <span style={{ color: row.up ? "var(--up)" : "var(--down)" }}>
                {row.up ? "▲" : "▼"} {row.change}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <p className="text-muted mt-2 font-[family-name:var(--font-sans)] text-[10px]">
        Cifras indicativas de cierre. No constituyen recomendación.
      </p>
    </aside>
  );
}
