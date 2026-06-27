"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  Thermometer,
  Clock,
  Share2,
  Droplets,
  Phone,
  ChevronRight,
} from "lucide-react";
import { useConseilsStore } from "@/lib/stores/useConseilsStore";
import { LoadingState, ErrorState } from "@/components/StateViews";
import { conseilCategoryStyle, formatDate } from "@/lib/utils";
import type { Conseil } from "@/lib/supabase/tables";

export default function ConseilDetailClient({ id }: { id: string }) {
  const { items, loading, error, fetchConseils } = useConseilsStore();
  const [notFoundState, setNotFoundState] = useState(false);

  useEffect(() => {
    fetchConseils();
  }, [fetchConseils]);

  useEffect(() => {
    // After a fetch completes without error and the item isn't there, mark not found.
    if (!loading && !error && items.length > 0) {
      setNotFoundState(!items.some((c) => c.id === id));
    }
  }, [loading, error, items, id]);

  const conseil: Conseil | undefined = items.find((c) => c.id === id);
  const cat = conseil ? conseilCategoryStyle(conseil.category) : null;

  const related = conseil
    ? items
        .filter(
          (c) =>
            c.id !== conseil.id &&
            c.category === conseil.category &&
            conseil.category
        )
        .slice(0, 3)
    : [];

  if (loading && !conseil) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <LoadingState label="Chargement du conseil…" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <ErrorState
          message={error}
          onRetry={() => fetchConseils({ force: true })}
        />
      </div>
    );
  }

  if (notFoundState || (!loading && !conseil)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-dashed border-sand-300 bg-paper-deep/50 px-6 py-16 text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-sand-100">
            <ShieldCheck className="h-8 w-8 text-ink-faint" />
          </span>
          <h1 className="font-serif text-2xl font-semibold text-ink">
            Conseil introuvable
          </h1>
          <p className="max-w-sm text-sm text-ink-faint">
            Ce conseil n&apos;existe plus ou n&apos;a pas pu être chargé.
          </p>
          <Link
            href="/conseils"
            className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-sun-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Tous les conseils
          </Link>
        </div>
      </div>
    );
  }

  if (!conseil) return null;

  return (
    <article className="flex flex-col">
      {/* Header band */}
      <header className="relative overflow-hidden border-b border-sand-200">
        <div className="absolute inset-0 sun-glow opacity-50" />
        <div className="relative mx-auto max-w-3xl px-4 pb-12 pt-10 sm:px-6 lg:px-8">
          <Link
            href="/conseils"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-faint transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Tous les conseils
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {cat ? (
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wide ${cat.chip}`}
              >
                <ShieldCheck className="h-3 w-3" />
                {cat.label}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-ink-faint">
                <ShieldCheck className="h-3 w-3" />
                Conseil
              </span>
            )}
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-faint">
              <Clock className="h-3.5 w-3.5" />
              {formatDate(conseil.created_at)}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl text-balance"
          >
            {conseil.title}
          </motion.h1>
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
            {conseil.description ? (
              <div className="prose-canicule">
                {conseil.description.split("\n").map((para, i) =>
                  para.trim() ? (
                    <p key={i} className="mb-4 text-lg leading-relaxed text-ink-soft">
                      {para}
                    </p>
                  ) : null
                )}
              </div>
            ) : (
              <p className="text-lg leading-relaxed text-ink-faint">
                Aucune description détaillée disponible pour ce conseil.
              </p>
            )}

            {/* Quick reminder card */}
            <div className="mt-10 flex items-start gap-4 rounded-3xl border border-cool-300/40 bg-cool-300/5 p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cool-300/15">
                <Droplets className="h-5 w-5 text-cool-600" />
              </span>
              <div>
                <h3 className="font-serif text-lg font-semibold text-ink">
                  N&apos;oubliez pas
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                  En cas de symptôme inquiétant (fièvre élevée, confusion,
                  perte de conscience), contactez immédiatement les secours.
                </p>
                <a
                  href="tel:15"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ember px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-ember-deep"
                >
                  <Phone className="h-4 w-4" />
                  Appeler le 15
                </a>
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="rounded-3xl border border-sand-200 bg-paper p-5">
              <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-ink-faint">
                <Thermometer className="h-3.5 w-3.5 text-sun-500" />
                Partager
              </h3>
              <button
                type="button"
                onClick={() => {
                  if (typeof navigator !== "undefined" && navigator.share) {
                    navigator
                      .share({ title: conseil.title, url: window.location.href })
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
                Partager ce conseil
              </button>
            </div>

            <div className="rounded-3xl border border-sand-200 bg-paper-deep/60 p-5">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-ink-faint">
                Index
              </h3>
              <dl className="mt-3 space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-faint">Catégorie</dt>
                  <dd className="font-medium text-ink">
                    {conseil.category ?? "—"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-ink-faint">Publié le</dt>
                  <dd className="font-medium text-ink">
                    {formatDate(conseil.created_at)}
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
                  href={`/conseils/${r.id}`}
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
