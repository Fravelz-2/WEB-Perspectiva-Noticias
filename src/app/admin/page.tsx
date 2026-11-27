"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/admin/auth-provider";
import { listAllArticles } from "@/lib/articles-admin";
import type { Article } from "@/lib/types";

export default function AdminHomePage() {
  const { isAdmin } = useAuth();
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    if (!isAdmin) return;
    listAllArticles()
      .then(setArticles)
      .catch(() => setArticles([]));
  }, [isAdmin]);

  const published = articles.filter((a) => a.status === "published").length;

  return (
    <div>
      <h1 className="font-[family-name:var(--font-display)] text-4xl">
        Redacción
      </h1>
      <p className="text-muted mt-2">
        Mesa de edición de Perspectiva Noticias.
      </p>
      <dl className="mt-8 grid gap-4 font-[family-name:var(--font-sans)] sm:grid-cols-3">
        <div className="border-ink border p-4">
          <dt className="text-[10px] tracking-[0.2em] uppercase">Piezas</dt>
          <dd className="mt-2 font-[family-name:var(--font-display)] text-3xl">
            {articles.length}
          </dd>
        </div>
        <div className="border-ink border p-4">
          <dt className="text-[10px] tracking-[0.2em] uppercase">Publicadas</dt>
          <dd className="mt-2 font-[family-name:var(--font-display)] text-3xl">
            {published}
          </dd>
        </div>
        <div className="border-ink border p-4">
          <dt className="text-[10px] tracking-[0.2em] uppercase">Borradores</dt>
          <dd className="mt-2 font-[family-name:var(--font-display)] text-3xl">
            {articles.length - published}
          </dd>
        </div>
      </dl>
      <div className="mt-8 flex gap-4 text-sm">
        <Link
          className="bg-[#efe7d6] px-4 py-2 font-[family-name:var(--font-sans)] text-[11px] tracking-[0.16em] text-[#121212] uppercase"
          href="/admin/articulos/nuevo"
        >
          Nuevo artículo
        </Link>
        <Link className="border-ink border px-4 py-2" href="/">
          Ver periódico
        </Link>
      </div>
    </div>
  );
}
