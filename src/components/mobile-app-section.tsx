import Image from "next/image";
import { mobileApp, type MobileApp } from "@/content/mobileApp";

const BUTTON_BASE =
  "inline-flex min-h-11 items-center justify-center gap-2 border px-5 py-2.5 text-center font-[family-name:var(--font-sans)] text-[11px] tracking-[0.18em] uppercase";
const FOCUS =
  "focus-visible:outline-blue focus-visible:outline-2 focus-visible:outline-offset-2";

function StoreButton({
  href,
  label,
  soonLabel,
  variant,
  download = false,
}: {
  href?: string;
  label: string;
  soonLabel: string;
  variant: "primary" | "secondary";
  download?: boolean;
}) {
  if (!href) {
    return (
      <span
        aria-disabled="true"
        className={`${BUTTON_BASE} border-muted text-muted cursor-not-allowed border-dashed opacity-80 select-none`}
      >
        {soonLabel}
      </span>
    );
  }

  const colors =
    variant === "primary"
      ? "border-ink bg-ink text-paper hover:bg-blue hover:border-blue hover:text-paper"
      : "border-ink text-ink hover:bg-ink hover:text-paper";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      download={download ? "" : undefined}
      className={`${BUTTON_BASE} ${colors} ${FOCUS} cursor-pointer`}
    >
      {label}
    </a>
  );
}

export function MobileAppSection({ app = mobileApp }: { app?: MobileApp }) {
  return (
    <section
      id="app"
      aria-labelledby="app-title"
      className="border-ink mt-10 scroll-mt-6 border-t-[3px] pt-6"
    >
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-10">
        <div>
          <p className="text-blue font-[family-name:var(--font-sans)] text-[11px] tracking-[0.24em] uppercase">
            Aplicación móvil
          </p>
          <h2
            id="app-title"
            className="mt-2 font-[family-name:var(--font-display)] text-3xl leading-[1.1] sm:text-4xl"
          >
            {app.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed">
            {app.description}
          </p>

          <ul className="mt-5 max-w-xl space-y-2 text-[0.97rem] leading-snug">
            {app.features.map((feature) => (
              <li
                key={feature}
                className="border-b border-[var(--rule-soft)] pb-2 last:border-b-0"
              >
                {feature}
              </li>
            ))}
          </ul>

          {app.webAppUrl ? (
            <div className="mt-6">
              <h3 className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.22em] uppercase">
                Sin instalar nada
              </h3>
              {/* Enlace normal, no next/link: /app/ es la app Flutter, no una página de Next. */}
              <a
                href={app.webAppUrl}
                className={`${BUTTON_BASE} border-ink bg-ink text-paper hover:bg-blue hover:border-blue hover:text-paper ${FOCUS} mt-3 cursor-pointer`}
              >
                Leer en el navegador
              </a>
              <p className="text-muted mt-3 max-w-xl text-[13px] leading-snug">
                La app completa (canal, «Para ti», guardados y ajustes) en tu
                navegador, en el móvil o en el ordenador.
              </p>
            </div>
          ) : null}

          <div className="mt-6">
            <h3 className="font-[family-name:var(--font-sans)] text-[11px] tracking-[0.22em] uppercase">
              Descarga la app
            </h3>
            <div className="mt-3 flex flex-col gap-3 sm:flex-row">
              <StoreButton
                href={app.playStoreUrl}
                label="Google Play"
                soonLabel="Google Play · Próximamente"
                variant="primary"
              />
              <StoreButton
                href={app.apkUrl}
                label="Descargar APK"
                soonLabel="Descargar APK · Próximamente"
                variant="secondary"
                download
              />
            </div>
            <p className="text-muted mt-3 max-w-xl text-[13px] leading-snug">
              Si instalas el APK, Android te pedirá permitir la instalación
              desde esta fuente. Requiere Android 7.0 o superior. iOS
              próximamente.
            </p>
          </div>
        </div>

        <div
          role="region"
          tabIndex={0}
          aria-label="Capturas de la app Perspectiva Noticias"
          className={`bg-paper-2 -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 py-6 sm:mx-0 sm:px-6 ${FOCUS}`}
        >
          {app.screenshots.map((shot, index) => (
            <figure
              key={shot.src}
              className="w-[11.5rem] shrink-0 snap-center sm:w-[12.5rem]"
            >
              <div className="border-ink bg-ink relative aspect-[585/1266] overflow-hidden rounded-[1.75rem] border-[5px] shadow-[4px_4px_0_var(--rule-soft)]">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="200px"
                  loading={index === 0 ? undefined : "lazy"}
                  className="rounded-[1.25rem] object-cover"
                />
              </div>
              <figcaption className="text-muted mt-2 text-center font-[family-name:var(--font-sans)] text-[11px] tracking-[0.14em] uppercase">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
