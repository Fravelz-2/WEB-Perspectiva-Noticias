import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { SEED_ARTICLES } from "./seed-data";

const request = vi.fn<typeof fetch>();

function row(slug: string, status = "published") {
  return {
    document: {
      name: `articles/${slug}`,
      fields: {
        status: { stringValue: status },
        slug: { stringValue: slug },
        title: { stringValue: "Una noticia" },
        body: { stringValue: "Texto de la noticia." },
        publishedAt: { timestampValue: "2026-12-01T10:00:00Z" },
      },
    },
  };
}

beforeEach(() => {
  vi.resetModules();
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_PROJECT_ID", "local-test");
  vi.stubEnv("NEXT_PUBLIC_FIREBASE_API_KEY", "local-test");
  vi.stubGlobal("fetch", request);
});

afterEach(() => {
  request.mockReset();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it("abre una nota guardada que ya salió de las 40 de portada", async () => {
  const { getArticleBySlug } = await import("./articles");
  request
    .mockResolvedValueOnce(
      Response.json(Array.from({ length: 40 }, (_, i) => row(`edicion-${i}`))),
    )
    .mockResolvedValueOnce(Response.json([row("archivo")]));
  expect((await getArticleBySlug("archivo"))?.slug).toBe("archivo");
  expect(request).toHaveBeenCalledTimes(2);
  const query = JSON.parse(
    String(request.mock.calls[1][1]?.body),
  ).structuredQuery;
  expect(query.limit).toBe(1);
  expect(query.where.compositeFilter).toEqual({
    op: "AND",
    filters: ["status", "slug"].map((fieldPath, index) => ({
      fieldFilter: {
        field: { fieldPath },
        op: "EQUAL",
        value: { stringValue: ["published", "archivo"][index] },
      },
    })),
  });
});

it("resuelve la edición reciente con una consulta y excluye borradores", async () => {
  const { getArticleBySlug } = await import("./articles");
  request.mockResolvedValueOnce(
    Response.json([row("nota", "draft"), row("nota")]),
  );
  expect((await getArticleBySlug("nota"))?.status).toBe("published");
  expect(request).toHaveBeenCalledTimes(1);
});

it("acota la espera y excluye los ejemplos de última hora", async () => {
  const { getPublishedArticles, pickHomeLayout } = await import("./articles");
  const timeout = vi.spyOn(AbortSignal, "timeout");
  request.mockRejectedValueOnce(new DOMException("Sin red", "TimeoutError"));
  const samples = await getPublishedArticles();
  expect(timeout).toHaveBeenCalledWith(8000);
  expect(request.mock.calls[0][1]?.signal).toBe(timeout.mock.results[0].value);
  expect(samples[0].title).toContain("Ejemplo");
  expect(pickHomeLayout(samples).breaking).toEqual([]);
  expect(SEED_ARTICLES[0].breaking).toBe(true);
});

it("reconoce los ejemplos de Firestore sin ocultar una corrección real", async () => {
  const { getPublishedArticles } = await import("./articles");
  const sample = SEED_ARTICLES[0];
  const { document } = row(sample.slug);
  const fields = {
    ...document.fields,
    title: { stringValue: sample.title },
    body: { stringValue: sample.body },
    publishedAt: { timestampValue: sample.publishedAt.replace(".000Z", "Z") },
    breaking: { booleanValue: true },
  };
  request.mockResolvedValueOnce(
    Response.json([
      { document: { ...document, fields } },
      {
        document: {
          ...document,
          fields: { ...fields, body: { stringValue: "Corrección" } },
        },
      },
    ]),
  );
  const [example, corrected] = await getPublishedArticles();
  expect(example.breaking).toBe(false);
  expect(example.title).toContain("[Ejemplo]");
  expect(corrected.breaking).toBe(true);
  expect(corrected.title).toBe(sample.title);
});
