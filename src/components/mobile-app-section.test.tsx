import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MobileAppSection } from "./mobile-app-section";
import { mobileApp } from "@/content/mobileApp";

describe("MobileAppSection", () => {
  it("muestra los dos botones como 'Próximamente' sin enlaces si no hay URLs", () => {
    const html = renderToStaticMarkup(
      <MobileAppSection
        app={{ ...mobileApp, playStoreUrl: undefined, apkUrl: undefined }}
      />,
    );

    expect(html).toContain('id="app"');
    expect(html).toContain("Google Play · Próximamente");
    expect(html).toContain("Descargar APK · Próximamente");
    expect(html.match(/aria-disabled="true"/g)).toHaveLength(2);
    expect(html).not.toMatch(/<a [^>]*>(Google Play|Descargar APK)<\/a>/);
  });

  it("el APK real es un archivo del sitio y Google Play aún no tiene URL", () => {
    expect(mobileApp.playStoreUrl).toBeUndefined();
    expect(mobileApp.apkUrl).toBe("/downloads/perspectiva-noticias.apk");
    expect(
      existsSync(path.join(process.cwd(), "public", mobileApp.apkUrl!)),
    ).toBe(true);

    const html = renderToStaticMarkup(<MobileAppSection />);
    expect(html).toMatch(
      /<a [^>]*href="\/downloads\/perspectiva-noticias\.apk"[^>]*download=""[^>]*>Descargar APK<\/a>/,
    );
    expect(html).toContain("Google Play · Próximamente");
  });

  it("convierte los botones en enlaces cuando existen las URLs", () => {
    const html = renderToStaticMarkup(
      <MobileAppSection
        app={{
          ...mobileApp,
          playStoreUrl: "https://example.test/play",
          apkUrl: "https://example.test/app.apk",
        }}
      />,
    );

    expect(html).toMatch(
      /<a [^>]*href="https:\/\/example\.test\/play"[^>]*rel="noopener noreferrer"[^>]*>Google Play<\/a>/,
    );
    expect(html).toMatch(
      /<a [^>]*href="https:\/\/example\.test\/app\.apk"[^>]*download=""[^>]*>Descargar APK<\/a>/,
    );
    expect(html).not.toContain("Próximamente");
  });

  it("enlaza a la app web servida en /app con un enlace normal", () => {
    expect(mobileApp.webAppUrl).toBe("/app");
    // El build de Flutter (scripts/build-app-web.sh) debe estar en public/app/.
    const index = path.join(process.cwd(), "public", "app", "index.html");
    expect(existsSync(index)).toBe(true);
    expect(readFileSync(index, "utf8")).toContain('<base href="/app/">');
    const html = renderToStaticMarkup(<MobileAppSection />);
    expect(html).toMatch(/<a href="\/app"[^>]*>Leer en el navegador<\/a>/);
    expect(html).not.toMatch(/href="\/app"[^>]*target=/);
  });

  it("no muestra el botón de la app web si no hay URL", () => {
    const html = renderToStaticMarkup(
      <MobileAppSection app={{ ...mobileApp, webAppUrl: undefined }} />,
    );
    expect(html).not.toContain("Leer en el navegador");
  });

  it("las capturas existen en public/", () => {
    for (const shot of mobileApp.screenshots) {
      expect(existsSync(path.join(process.cwd(), "public", shot.src))).toBe(
        true,
      );
    }
  });
});
