import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { MobileAppSection } from "./mobile-app-section";
import { mobileApp } from "@/content/mobileApp";

describe("MobileAppSection", () => {
  it("muestra los dos botones como 'Próximamente' sin enlaces si no hay URLs", () => {
    const html = renderToStaticMarkup(<MobileAppSection />);

    expect(html).toContain('id="app"');
    expect(html).toContain("Google Play · Próximamente");
    expect(html).toContain("Descargar APK · Próximamente");
    expect(html.match(/aria-disabled="true"/g)).toHaveLength(2);
    expect(html).not.toMatch(/<a [^>]*>(Google Play|Descargar APK)<\/a>/);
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
