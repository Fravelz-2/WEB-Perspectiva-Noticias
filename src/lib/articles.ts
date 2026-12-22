import { cache } from "react";
import type { Article, SectionSlug } from "./types";
import { SEED_ARTICLES } from "./seed-data";

const PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents`;

const EDITION_LIMIT = 40;
const published = {
  fieldFilter: {
    field: { fieldPath: "status" },
    op: "EQUAL",
    value: { stringValue: "published" },
  },
};

function asExample(article: Article): Article {
  return { ...article, title: `[Ejemplo] ${article.title}`, breaking: false };
}

const examples = SEED_ARTICLES.map(asExample);

type FirestoreValue = {
  stringValue?: string;
  booleanValue?: boolean;
  timestampValue?: string;
};

type FirestoreDoc = {
  name?: string;
  fields?: Record<string, FirestoreValue>;
};

function readString(
  fields: Record<string, FirestoreValue> | undefined,
  key: string,
  fallback = "",
) {
  return fields?.[key]?.stringValue ?? fallback;
}

function docToArticle(doc: FirestoreDoc): Article | null {
  if (!doc.fields) return null;
  const id = doc.name?.split("/").pop() ?? readString(doc.fields, "slug");
  const status = readString(doc.fields, "status");
  if (status !== "published") return null;
  const section = readString(doc.fields, "section", "politica") as SectionSlug;
  const article: Article = {
    id,
    title: readString(doc.fields, "title"),
    slug: readString(doc.fields, "slug", id),
    dek: readString(doc.fields, "dek"),
    body: readString(doc.fields, "body"),
    kicker: readString(doc.fields, "kicker"),
    section,
    authorName: readString(doc.fields, "authorName"),
    authorTitle: readString(doc.fields, "authorTitle"),
    coverImage: readString(doc.fields, "coverImage"),
    coverCaption: readString(doc.fields, "coverCaption"),
    status,
    featured: Boolean(doc.fields.featured?.booleanValue),
    breaking: Boolean(doc.fields.breaking?.booleanValue),
    publishedAt:
      doc.fields.publishedAt?.timestampValue ?? new Date().toISOString(),
    updatedAt: doc.fields.updatedAt?.timestampValue ?? new Date().toISOString(),
  };
  // Recognize the same bundled examples as the mobile reader, even when
  // Firestore stores their dates without fractional seconds.
  const sample = SEED_ARTICLES.some(
    (item) =>
      item.slug === article.slug &&
      item.title === article.title &&
      item.body === article.body &&
      Date.parse(item.publishedAt) === Date.parse(article.publishedAt),
  );
  return sample || doc.fields.isExample?.booleanValue
    ? asExample(article)
    : article;
}

async function runQuery(body: unknown): Promise<Article[]> {
  if (!PROJECT || !API_KEY) return [];
  const res = await fetch(`${BASE}:runQuery?key=${API_KEY}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(8000),
    next: { revalidate: 60 },
  });
  if (!res.ok) return [];
  const rows = (await res.json()) as { document?: FirestoreDoc }[];
  return rows
    .map((row) => row.document)
    .filter((doc): doc is FirestoreDoc => Boolean(doc))
    .map(docToArticle)
    .filter((a): a is Article => Boolean(a));
}

// Reuse one Firestore POST across metadata, article, section and ticker
// within a server render. Next's data cache revalidates across requests.
export const getPublishedArticles = cache(async (): Promise<Article[]> => {
  try {
    const articles = await runQuery({
      structuredQuery: {
        from: [{ collectionId: "articles" }],
        where: published,
        orderBy: [
          { field: { fieldPath: "publishedAt" }, direction: "DESCENDING" },
        ],
        limit: EDITION_LIMIT,
      },
    });
    return articles.length ? articles : examples;
  } catch {
    return examples;
  }
});

export const getArticleBySlug = cache(
  async (slug: string): Promise<Article | null> => {
    const all = await getPublishedArticles();
    const current = all.find((article) => article.slug === slug);
    if (current || all.length < EDITION_LIMIT) return current ?? null;

    // Saved links outlive the homepage. Fetch just the missing public article.
    try {
      const [article] = await runQuery({
        structuredQuery: {
          from: [{ collectionId: "articles" }],
          where: {
            compositeFilter: {
              op: "AND",
              filters: [
                published,
                {
                  fieldFilter: {
                    field: { fieldPath: "slug" },
                    op: "EQUAL",
                    value: { stringValue: slug },
                  },
                },
              ],
            },
          },
          limit: 1,
        },
      });
      return article?.slug === slug ? article : null;
    } catch {
      return null;
    }
  },
);

export async function getArticlesBySection(
  section: SectionSlug,
): Promise<Article[]> {
  const all = await getPublishedArticles();
  return all.filter((a) => a.section === section);
}

export function pickHomeLayout(articles: Article[]) {
  const featured = articles.find((a) => a.featured) ?? articles[0];
  const rest = articles.filter((a) => a.id !== featured?.id);
  return {
    featured,
    secondary: rest.slice(0, 3),
    rest: rest.slice(3),
    breaking: articles.filter((a) => a.breaking),
    opinion: articles.filter((a) => a.section === "opinion"),
    mundo: rest.filter((a) => a.section === "mundo"),
    cultura: rest.filter((a) => a.section === "cultura"),
  };
}
