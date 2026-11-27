"use client";

import { useTheme } from "./theme-provider";

export function ThemeToggle({ compact = false }: { compact?: boolean }) {
  const { theme, toggle } = useTheme();
  const label = theme === "paper" ? "Tinta" : "Papel";
  return (
    <button
      type="button"
      onClick={toggle}
      className="border-ink hover:bg-ink hover:text-paper border px-2 py-1 font-[family-name:var(--font-sans)] text-[10px] tracking-[0.18em] uppercase transition-colors"
      aria-label={`Cambiar a modo ${label}`}
    >
      {compact ? (theme === "paper" ? "Oscuro" : "Claro") : `Edición ${label}`}
    </button>
  );
}
