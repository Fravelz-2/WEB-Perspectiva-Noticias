import { SECTIONS } from "@/lib/sections";

export default function CategoriesPage() {
  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-4xl">
        Categorías
      </h1>
      <p className="text-muted mt-1">
        Secciones de la edición. El mapa vive en el código y en Firestore.
      </p>
      <ul className="border-ink mt-6 divide-y divide-[var(--rule-soft)] border-t">
        {SECTIONS.map((section) => (
          <li
            key={section.slug}
            className="flex items-center justify-between py-4"
          >
            <span className="font-[family-name:var(--font-display)] text-2xl">
              {section.label}
            </span>
            <span className="text-muted font-[family-name:var(--font-sans)] text-[11px] tracking-[0.18em] uppercase">
              /seccion/{section.slug}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
