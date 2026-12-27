import Link from "next/link";
import { BrandMark, Tagline } from "./brand-mark";
import { ChannelLinks } from "./channel-links";
import { mobileApp } from "@/content/mobileApp";
import { SECTIONS } from "@/lib/sections";

export function SiteFooter() {
  return (
    <footer className="border-ink mt-10 border-t-[3px] px-4 py-10 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandMark size={52} />
          <Tagline />
          <p className="text-muted mt-4 max-w-sm text-sm">
            Periódico digital de contexto. Informamos, analizamos y conectamos
            desde Bogotá para Colombia y la región.
          </p>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.22em] uppercase">
            Secciones
          </h2>
          <ul className="mt-3 space-y-1 text-sm">
            {SECTIONS.map((s) => (
              <li key={s.slug}>
                <Link href={`/seccion/${s.slug}`}>{s.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.22em] uppercase">
            Redacción
          </h2>
          <ul className="mt-3 space-y-1 text-sm">
            <li>
              <Link href="/admin">Panel de edición</Link>
            </li>
            <li>
              <Link href="/suscribirse">Edición digital</Link>
            </li>
            <li>
              {/* La app Flutter no es una ruta de Next: enlace normal, no next/link. */}
              <a href={mobileApp.webAppUrl}>App en el navegador</a>
            </li>
            <li>
              <a href="mailto:redaccion@perspectivanoticias.co">
                redaccion@perspectivanoticias.co
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.22em] uppercase">
            Canales
          </h2>
          <ChannelLinks />
        </div>
      </div>
      <p className="text-muted mx-auto mt-8 max-w-6xl font-[family-name:var(--font-sans)] text-[10px] tracking-[0.18em] uppercase">
        © {new Date().getFullYear()} Perspectiva Noticias · Todos los derechos
        reservados
      </p>
    </footer>
  );
}
