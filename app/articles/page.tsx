"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Filter, ArrowLeft, Newspaper } from "lucide-react";
import { useArticlesStore } from "@/lib/stores/useArticlesStore";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import ArticleCard from "@/components/ArticleCard";

export default function ArticlesPage() {
  const { items, loading, error, fetchArticles } = useArticlesStore();
  const [activeCategory, setActiveCategory] = useState<string>("all");

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((a) => {
      if (a.category) set.add(a.category);
    });
    return ["all", ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    if (activeCategory === "all") return items;
    return items.filter((a) => a.category === activeCategory);
  }, [items, activeCategory]);

  return (
    <div className="flex flex-col">
      {/* Page header */}
      <section className="relative overflow-hidden border-b border-sand-200">
        <div className="absolute inset-0 sun-glow opacity-60" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-faint transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Accueil
          </Link>

          <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full bg-sun-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sun-700 ring-1 ring-sun-200">
                <Newspaper className="h-3.5 w-3.5" />
                Information
              </span>
              <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl text-balance">
                Articles &amp; ressources
              </h1>
              <p className="mt-3 text-base leading-relaxed text-ink-soft text-pretty">
                Comprendre la canicule, ses risques et les solutions pour mieux
                y faire face — articles, guides et équipements de prévention.
              </p>
            </div>

            {!loading && !error && (
              <div className="flex items-center gap-2 rounded-2xl bg-paper px-4 py-3 ring-1 ring-sand-200">
                <Sun className="h-5 w-5 text-sun-500" />
                <span className="font-serif text-2xl font-bold text-ink">
                  {items.length}
                </span>
                <span className="text-sm text-ink-faint">
                  article{items.length > 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:px-8">
        {/* Category filter */}
        {!loading && !error && items.length > 0 && categories.length > 2 && (
          <div className="mb-10 flex flex-wrap items-center gap-2">
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-faint">
              <Filter className="h-3.5 w-3.5" />
              Filtrer
            </span>
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                    active
                      ? "bg-ink text-paper shadow-md"
                      : "bg-paper text-ink-soft ring-1 ring-sand-200 hover:ring-sun-300 hover:text-ink"
                  }`}
                >
                  {cat === "all" ? "Tous" : cat}
                </button>
              );
            })}
          </div>
        )}

        {loading ? (
          <LoadingState label="Chargement des articles…" />
        ) : error ? (
          <ErrorState
            message={error}
            onRetry={() => fetchArticles({ force: true })}
          />
        ) : items.length === 0 ? (
          <EmptyState
            title="Aucun article publié"
            hint="Les articles et ressources apparaîtront ici dès qu'ils seront disponibles. Revenez bientôt pour approfondir le sujet."
          />
        ) : filtered.length === 0 ? (
          <EmptyState
            title="Aucun article dans cette catégorie"
            hint="Essayez une autre catégorie ou affichez tous les articles."
          />
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((a, i) => (
              <ArticleCard key={a.id} article={a} index={i} />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}
