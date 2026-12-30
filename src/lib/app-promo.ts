export const APP_PROMO_STORAGE_KEY = "perspectiva-noticias:app-promo-closed-at";

const REPEAT_AFTER_MS = 7 * 24 * 60 * 60 * 1000;

/** Solo páginas de lectura: ni suscripción, ni panel, ni rutas desconocidas. */
const READING_PATHS = ["/", "/buscar"];
const READING_PREFIXES = ["/seccion/", "/articulo/"];

export function shouldShowAppPromo(
  pathname: string,
  closedAt: string | null,
  now: number,
): boolean {
  const reading =
    READING_PATHS.includes(pathname) ||
    READING_PREFIXES.some((prefix) => pathname.startsWith(prefix));
  if (!reading) return false;

  const closed = Number(closedAt);
  return !closed || now - closed >= REPEAT_AFTER_MS;
}
