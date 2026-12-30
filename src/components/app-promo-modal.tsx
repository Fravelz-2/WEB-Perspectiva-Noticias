"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { mobileApp } from "@/content/mobileApp";
import { APP_PROMO_STORAGE_KEY, shouldShowAppPromo } from "@/lib/app-promo";
import { IconClose } from "./icons";

const OPEN_DELAY_MS = 1500;

const FOCUS =
  "focus-visible:outline-blue focus-visible:outline-2 focus-visible:outline-offset-2";

function readClosedAt(): string | null {
  try {
    return localStorage.getItem(APP_PROMO_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveClosedAt() {
  try {
    localStorage.setItem(APP_PROMO_STORAGE_KEY, String(Date.now()));
  } catch {
    // Sin almacenamiento, el modal vuelve a salir en la próxima visita.
  }
}

export function AppPromoModal() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!shouldShowAppPromo(pathname, readClosedAt(), Date.now())) return;

    const timer = window.setTimeout(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    }, OPEN_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  if (!mobileApp.apkUrl) return null;

  const close = () => dialogRef.current?.close();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="app-promo-title"
      aria-describedby="app-promo-description"
      onClose={saveClosedAt}
      className="bg-paper text-ink border-ink! m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md overflow-y-auto border p-0 backdrop:bg-black/65"
    >
      <div className="relative px-6 pt-5 pb-5 text-center sm:px-8">
        <button
          type="button"
          aria-label="Cerrar"
          onClick={close}
          className={`hover:text-blue absolute top-2 right-2 flex size-11 items-center justify-center ${FOCUS} focus-visible:-outline-offset-4`}
        >
          <IconClose />
        </button>
        {/* Decorativo: el título ya nombra el medio. */}
        <Image
          src="/brand/logo-p.png"
          alt=""
          width={96}
          height={96}
          className="mx-auto object-contain"
        />
        <p className="text-blue mt-1 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.24em] uppercase">
          Aplicación móvil
        </p>
        <h2
          id="app-promo-title"
          className="mt-2 font-[family-name:var(--font-display)] text-[1.75rem] leading-[1.1] text-balance sm:text-3xl"
        >
          {mobileApp.title}
        </h2>
        <p
          id="app-promo-description"
          className="border-ink! mt-4 border-t pt-4 text-base leading-relaxed text-pretty"
        >
          {mobileApp.description}
        </p>
        {/* `!`: la regla global `a:hover` va sin capa y ganaría a la utilidad. */}
        <a
          href={mobileApp.apkUrl}
          download
          onClick={close}
          className={`border-ink! bg-ink text-paper hover:border-blue! hover:bg-blue hover:text-paper! mt-5 flex min-h-12 items-center justify-center border px-5 py-2.5 font-[family-name:var(--font-sans)] text-[12px] tracking-[0.18em] uppercase ${FOCUS}`}
        >
          Descargar APK
        </a>
        <p className="text-muted mt-3 text-[13px] leading-snug text-pretty">
          Pesa unos 58 MB y requiere Android 7.0 o superior. Al abrir el
          archivo, Android puede pedirte permiso para instalar desde esta
          fuente.
        </p>
        <button
          type="button"
          onClick={close}
          className={`hover:text-blue mt-2 min-h-11 px-4 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.18em] uppercase underline underline-offset-4 ${FOCUS}`}
        >
          Ahora no
        </button>
      </div>
    </dialog>
  );
}
