import { describe, expect, it } from "vitest";
import { shouldShowAppPromo } from "./app-promo";

const DAY = 24 * 60 * 60 * 1000;
const now = 100 * DAY;

describe("shouldShowAppPromo", () => {
  it.each(["/", "/buscar", "/seccion/mundo", "/articulo/una-noticia"])(
    "se muestra en la primera visita a %s",
    (pathname) => {
      expect(shouldShowAppPromo(pathname, null, now)).toBe(true);
    },
  );

  it("no vuelve a salir hasta siete días después de cerrarlo", () => {
    expect(shouldShowAppPromo("/", String(now - 6 * DAY), now)).toBe(false);
    expect(shouldShowAppPromo("/", String(now - 7 * DAY), now)).toBe(true);
  });

  it("vuelve a salir si la fecha guardada no es válida", () => {
    expect(shouldShowAppPromo("/", "nada", now)).toBe(true);
  });

  it.each(["/suscribirse", "/admin", "/admin/login", "/app", "/no-existe"])(
    "no sale en %s",
    (pathname) => {
      expect(shouldShowAppPromo(pathname, null, now)).toBe(false);
    },
  );
});
