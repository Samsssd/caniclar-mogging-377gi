"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sun,
  Clock,
  Share2,
  Newspaper,
  ChevronRight,
  Tag,
  Layers,
} from "lucide-react";
import { useArticlesStore } from "@/lib/stores/useArticlesStore";
import { LoadingState, ErrorState } from "@/components/StateViews";
import { articleCategoryStyle, formatPrice, formatDate } from "@/lib/utils";
import type { Article } from "@/lib/supabase/tables";

export default function ArticleDetailClient({ id }: { id: string }) {
  const { items, loading, error, fetchArticles } = useArticlesStore();
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  useEffect(() => {
    if (!loading && !error && items.length > 0) {
      setNotFoundState(!items.some((a) => a.id === id));
    }
  }, [loading, error, items, id]);

  const article: Article | undefined = items.find((a) => a.id === id);
  const cat = article ? articleCategoryStyle(article.category) : null;

  const related = article
    ? items
        .filter(
          (a) =>
            a.id !== article.id &&
            a.category === article.category &&
            article.category
        )
        .slice(0, 3)
    : [];

  if (loading && !article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <LoadingState label="Chargement de l'article…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <ErrorState
          message={error}
          onRetry={() => fetchArticles({ force: true })}
        />
      </div>
    );
  }

  if (notFoundState || (!loading && !article)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-sand-300 bg-paper-deep/50 px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sand-100">
            <Newspaper className="h-8 w-8 text-ink-faint" />
          </span>
          <h1 className="font-serif text-2xl font-semibold text-ink">
            Article introuvable
          </h1>
          <p className="max-w-sm text-sm text-ink-faint">
            Cet article n&apos;existe plus ou n&apos;a pas pu être chargé.
          </p>
          <Link
            href="/articles"
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-sun-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Tous les articles
          </Link>
        </div>
      </div>
    );
  }

  if (!article) return null;

  return (
    <article className="flex flex-col">
      {/* Header band */}
      <header className="relative overflow-hidden border-b border-sand-200">
        <div className="absolute inset-0 sun-glow opacity-50" />
        <div className="relative mx-auto max-w-3xl px-4 pb-10 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-faint transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Tous les articles
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {cat ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${cat.chip}`}
              >
                <Tag className="h-3 w-3" />
                {cat.label}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                <Newspaper className="h-3 w-3" />
                Article
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-faint">
              <Clock className="h-3.5 w-3.5" />
              {formatDate(article.created_at)}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl text-balance"
          >
            {article.title}
          </motion.h1>

          {/* Price highlight */}
          <div className="mt-6 flex items-center gap-3">
            <span className="font-serif text-3xl font-bold text-sun-700">
              {formatPrice(article.price)}
            </span>
            <span className="text-sm text-ink-faint">Prix indicatif</span>
          </div>
        </div>
      </header>

      {/* Body */}
      <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_220px]">
          {/* Main content */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {/* Hero image */}
            {article.image_url && (
              <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-3xl border border-sand-200 bg-sand-100">
                <Image
                  src={article.image_url}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 768px"
                  className="object-cover"
                />
              </div>
            )}

            {article.description ? (
              <div>
                {article.description.split("\n").map((para, i) =>
                  para.trim() ? (
                    <p
                      key={i}
                      className="mb-4 text-lg leading-relaxed text-ink-soft"
                    >
                      {para}
                    </p>
                  ) : null
                )}
              </div>
            ) : (
              <p className="text-lg leading-relaxed text-ink-faint">
                Aucune description détaillée disponible pour cet article.
              </p>
            )}
          </motion.div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-3xl border border-sand-200 bg-paper p-5">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-faint">
                <Sun className="h-3.5 w-3.5 text-sun-500" />
                Partager
              </h3>
              <button
                type="button"
                onClick={() => {
                  if (typeof navigator !== "undefined" && navigator.share) {
                    navigator
                      .share({
                        title: article.title,
                        url: window.location.href,
                      })
                      .catch(() => {});
                  } else if (typeof navigator !== "undefined") {
                    navigator.clipboard
                      ?.writeText(window.location.href)
                      .catch(() => {});
                  }
                }}
                className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-sun-700"
              >
                <Share2 className="h-4 w-4" />
                Partager cet article
              </button>
            </div>

            <div className="rounded-3xl border border-sand-200 bg-paper-deep/60 p-5">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-faint">
                <Layers className="h-3.5 w-3.5 text-sun-500" />
                Index
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-faint">Catégorie</dt>
                  <dd className="font-medium text-ink">
                    {article.category ?? "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-faint">Prix</dt>
                  <dd className="font-semibold text-sun-700">
                    {formatPrice(article.price)}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-faint">Publié le</dt>
                  <dd className="font-medium text-ink">
                    {formatDate(article.created_at)}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-16 border-t border-sand-200 pt-12">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              Dans la même catégorie
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.id}
                  href={`/articles/${r.id}`}
                  className="group flex items-center justify-between gap-3 rounded-2xl border border-sand-200 bg-paper p-5 transition-all hover:border-sun-300 hover:shadow-lg hover:shadow-sun-500/10"
                >
                  <span className="font-serif text-base font-semibold text-ink">
                    {r.title}
                  </span>
                  <ChevronRight className="h-5 w-5 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-sun-600" />
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
