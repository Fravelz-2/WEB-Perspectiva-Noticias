import { existsSync } from "node:fs";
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
});
