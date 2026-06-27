"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sun,
  Droplets,
  Home as HomeIcon,
  Users,
  Phone,
  ArrowRight,
  Thermometer,
  Wind,
  HeartPulse,
  ShieldCheck,
  Clock,
  ChevronRight,
} from "lucide-react";
import { useConseilsStore } from "@/lib/stores/useConseilsStore";
import { useArticlesStore } from "@/lib/stores/useArticlesStore";
import { LoadingState, ErrorState, EmptyState } from "@/components/StateViews";
import ConseilCard from "@/components/ConseilCard";
import ArticleCard from "@/components/ArticleCard";

const REFLEXES = [
  {
    icon: Droplets,
    title: "Boire régulièrement",
    text: "Hydratez-vous souvent, même sans soif. Privilégiez l'eau.",
  },
  {
    icon: HomeIcon,
    title: "Rester au frais",
    text: "Fermez volets et fenêtres en journée, aérez la nuit.",
  },
  {
    icon: Wind,
    title: "Éviter le soleil",
    text: "Ne sortez pas entre 11h et 17h. Cherchez l'ombre.",
  },
  {
    icon: HeartPulse,
    title: "Surveiller les proches",
    text: "Donnez des nouvelles aux personnes âgées et isolées.",
  },
];

const STATS = [
  { value: "4", label: "Réflexes essentiels" },
  { value: "11h–17h", label: "Créneau à éviter" },
  { value: "15", label: "En cas d'urgence" },
  { value: "24/7", label: "Vigilance" },
];

export default function Home() {
  const {
    items: conseils,
    loading: conseilsLoading,
    error: conseilsError,
    fetchConseils,
  } = useConseilsStore();
  const {
    items: articles,
    loading: articlesLoading,
    error: articlesError,
    fetchArticles,
  } = useArticlesStore();

  useEffect(() => {
    fetchConseils();
    fetchArticles();
  }, [fetchConseils, fetchArticles]);

  const featuredConseils = conseils.slice(0, 3);
  const featuredArticles = articles.slice(0, 3);

  return (
    <div className="flex flex-col">
      {/* ===== HERO ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 sun-glow" />
        <div className="absolute right-6 top-10 hidden lg:block">
          <Sun className="h-40 w-40 text-sun-400/30 animate-spin-slow" strokeWidth={1} />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8 lg:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-ember/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ember ring-1 ring-ember/20">
              <Thermometer className="h-3.5 w-3.5" />
              Vague de chaleur · Prévention
            </span>

            <h1 className="mt-6 font-serif text-5xl font-semibold leading-[1.05] tracking-tight text-ink sm:text-6xl lg:text-7xl text-balance">
              Survivre à la chaleur,{" "}
              <span className="relative whitespace-nowrap">
                <span className="relative z-10 bg-gradient-to-r from-sun-600 to-ember bg-clip-text text-transparent">
                  un réflexe
                </span>
                <span className="absolute -bottom-1 left-0 h-3 w-full -skew-x-6 bg-sun-200/60" />
              </span>{" "}
              à la fois.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft text-pretty">
              Caniclar Mogging vous donne les clés pour affronter les canicules :
              conseils pratiques, articles d&apos;information et réflexes
              anti-chaleur pour protéger chacun — surtout les plus vulnérables.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/conseils"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-all hover:bg-sun-700 hover:shadow-xl hover:shadow-sun-500/30"
              >
                <ShieldCheck className="h-4 w-4 text-cool-400" />
                Voir les conseils
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/articles"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-sand-300 bg-paper/60 px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:border-sun-300 hover:bg-paper"
              >
                Lire les articles
              </Link>
            </div>
          </motion.div>

          {/* Stats strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-sand-200 bg-sand-200 sm:grid-cols-4"
          >
            {STATS.map((s) => (
              <div key={s.label} className="bg-paper px-5 py-6 text-center">
                <div className="font-serif text-3xl font-bold text-sun-700">
                  {s.value}
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-faint">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== REFLEXES ===== */}
      <section className="bg-paper-deep/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sun-600">
                Les 4 réflexes
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Les gestes qui sauvent
              </h2>
            </div>
            <Link
              href="/conseils"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-sun-700"
            >
              Tous les conseils
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {REFLEXES.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group relative overflow-hidden rounded-3xl border border-sand-200 bg-paper p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-sun-500/10"
              >
                <span className="absolute right-4 top-4 font-serif text-4xl font-bold text-sand-200/70 transition-colors group-hover:text-sun-100">
                  0{i + 1}
                </span>
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sun-100 to-sand-200 ring-1 ring-sun-200/50">
                  <r.icon className="h-6 w-6 text-sun-700" />
                </span>
                <h3 className="mt-4 font-serif text-lg font-semibold text-ink">
                  {r.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                  {r.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED CONSEILS ===== */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sun-600">
                <ShieldCheck className="h-3.5 w-3.5" />
                Prévention
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Conseils à la une
              </h2>
            </div>
            <Link
              href="/conseils"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-sun-700"
            >
              Tout parcourir
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10">
            {conseilsLoading ? (
              <LoadingState label="Chargement des conseils…" />
            ) : conseilsError ? (
              <ErrorState
                message={conseilsError}
                onRetry={() => fetchConseils({ force: true })}
              />
            ) : featuredConseils.length === 0 ? (
              <EmptyState
                title="Aucun conseil pour l'instant"
                hint="Les conseils de prévention apparaîtront ici dès qu'ils seront publiés."
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredConseils.map((c, i) => (
                  <ConseilCard key={c.id} conseil={c} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== VULNERABLE BANNER ===== */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 heat-radial" />
        <div className="relative grain">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-sun-200 ring-1 ring-white/15">
                  <Users className="h-3.5 w-3.5" />
                  Personnes vulnérables
                </span>
                <h2 className="mt-5 font-serif text-4xl font-semibold leading-tight text-paper text-balance">
                  Protégez ceux qui en ont le plus besoin
                </h2>
                <p className="mt-4 max-w-lg text-base leading-relaxed text-sand-100/80">
                  Les personnes âgées, les jeunes enfants, les femmes enceintes
                  et les personnes malades sont particulièrement exposées. Pensez
                  à leur rendre visite ou à les appeler au moins une fois par
                  jour durant la canicule.
                </p>
                <Link
                  href="/conseils"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-paper px-7 py-3.5 text-sm font-semibold text-ink transition-all hover:bg-sun-100 hover:shadow-xl"
                >
                  <HeartPulse className="h-4 w-4 text-ember" />
                  Comment agir
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-2 gap-4"
              >
                {[
                  { icon: Users, title: "Personnes âgées", text: "Visite quotidienne recommandée" },
                  { icon: HeartPulse, title: "Personnes malades", text: "Surveillance accrue" },
                  { icon: Sun, title: "Jeunes enfants", text: "Hydratation constante" },
                  { icon: Clock, title: "Travailleurs extérieurs", text: "Pauses fréquentes à l'ombre" },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="glass-dark rounded-3xl p-5"
                  >
                    <c.icon className="h-7 w-7 text-cool-400" />
                    <h3 className="mt-3 font-serif text-base font-semibold text-paper">
                      {c.title}
                    </h3>
                    <p className="mt-1 text-xs text-sand-100/70">{c.text}</p>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED ARTICLES ===== */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-sun-600">
                <Sun className="h-3.5 w-3.5" />
                Information
              </span>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-ink sm:text-4xl">
                Articles à lire
              </h2>
            </div>
            <Link
              href="/articles"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-sun-700"
            >
              Tout parcourir
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div className="mt-10">
            {articlesLoading ? (
              <LoadingState label="Chargement des articles…" />
            ) : articlesError ? (
              <ErrorState
                message={articlesError}
                onRetry={() => fetchArticles({ force: true })}
              />
            ) : featuredArticles.length === 0 ? (
              <EmptyState
                title="Aucun article pour l'instant"
                hint="Les articles d'information apparaîtront ici dès qu'ils seront publiés."
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredArticles.map((a, i) => (
                  <ArticleCard key={a.id} article={a} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ===== EMERGENCY CTA ===== */}
      <section className="bg-paper-deep/60 py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-ember/10 ring-1 ring-ember/20">
            <Phone className="h-7 w-7 text-ember" />
          </span>
          <h2 className="mt-5 font-serif text-3xl font-semibold text-ink">
            En cas d&apos;urgence, n&apos;attendez pas
          </h2>
          <p className="mt-3 text-base text-ink-soft">
            Si vous ou un proche présentez des signes inquiétants
            (fièvre, confusion, perte de conscience), appelez immédiatement les
            secours.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="tel:15"
              className="inline-flex items-center gap-2 rounded-full bg-ember px-8 py-4 text-lg font-bold text-paper transition-all hover:bg-ember-deep hover:shadow-xl hover:shadow-ember/30"
            >
              <Phone className="h-5 w-5" />
              Composer le 15
            </a>
            <a
              href="tel:112"
              className="inline-flex items-center gap-2 rounded-full border border-sand-300 bg-paper px-8 py-4 text-base font-semibold text-ink transition-all hover:border-ember/30"
            >
              Urgences européennes · 112
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
