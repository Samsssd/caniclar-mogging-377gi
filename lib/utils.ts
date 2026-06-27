import type { Conseil, Article } from "@/lib/supabase/tables";

/* ------------------------------------------------------------------ */
/*  Price formatting                                                   */
/* ------------------------------------------------------------------ */

export function formatPrice(value: number): string {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/* ------------------------------------------------------------------ */
/*  Category styling                                                   */
/* ------------------------------------------------------------------ */

export type CategoryStyle = {
  label: string;
  chip: string;
};

const CHIP_PALETTES = [
  "bg-cool-500/15 text-cool-700",
  "bg-sun-100 text-sun-800",
  "bg-ember/10 text-ember",
  "bg-sun-200/60 text-sun-900",
  "bg-cool-300/20 text-cool-700",
  "bg-sand-200/60 text-ink-soft",
];

function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h << 5) - h + s.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

// Pretty labels for known prevention categories.
const CONSEIL_LABELS: Record<string, string> = {
  hydratation: "Hydratation",
  eau: "Hydratation",
  habitation: "Habitat",
  habitat: "Habitat",
  logement: "Habitat",
  sorties: "Sorties",
  exterieur: "Extérieur",
  "exterieur ": "Extérieur",
  vulnerable: "Personnes vulnérables",
  vulnerables: "Personnes vulnérables",
  seniors: "Seniors",
  personnes_agees: "Seniors",
  alimentation: "Alimentation",
  repas: "Alimentation",
  activite: "Activité physique",
  sport: "Activité physique",
  sommeil: "Sommeil",
  repos: "Sommeil",
  entourage: "Entourage",
  proches: "Entourage",
  travail: "Travail",
  transport: "Transports",
  urgences: "Urgences",
};

const ARTICLE_LABELS: Record<string, string> = {
  equipement: "Équipement",
  materiel: "Matériel",
  documentation: "Documentation",
  guide: "Guides",
  accessoire: "Accessoires",
  accessoires: "Accessoires",
  textile: "Textile",
  soin: "Soins",
  boissons: "Boissons",
  nutrition: "Nutrition",
};

function resolveStyle(
  category: string | null,
  labels: Record<string, string>
): CategoryStyle | null {
  if (!category || !category.trim()) return null;
  const key = normalize(category);
  const label = labels[key] ?? category;
  const chip = CHIP_PALETTES[hashString(key) % CHIP_PALETTES.length];
  return { label, chip };
}

export function conseilCategoryStyle(
  category: string | null
): CategoryStyle | null {
  return resolveStyle(category, CONSEIL_LABELS);
}

export function articleCategoryStyle(
  category: string | null
): CategoryStyle | null {
  return resolveStyle(category, ARTICLE_LABELS);
}

/* ------------------------------------------------------------------ */
/*  Date helpers                                                       */
/* ------------------------------------------------------------------ */

export function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function relativeTime(iso: string): string {
  try {
    const then = new Date(iso).getTime();
    const now = Date.now();
    const diff = Math.round((now - then) / 1000);
    const rtf = new Intl.RelativeTimeFormat("fr-FR", { numeric: "auto" });
    const units: [Intl.RelativeTimeFormatUnit, number][] = [
      ["year", 60 * 60 * 24 * 365],
      ["month", 60 * 60 * 24 * 30],
      ["day", 60 * 60 * 24],
      ["hour", 60 * 60],
      ["minute", 60],
    ];
    for (const [unit, secs] of units) {
      if (Math.abs(diff) >= secs || unit === "minute") {
        return rtf.format(-Math.round(diff / secs), unit);
      }
    }
    return rtf.format(-Math.round(diff / 60), "minute");
  } catch {
    return iso;
  }
}

/* ------------------------------------------------------------------ */
/*  Augmented row types for convenience in components                  */
/* ------------------------------------------------------------------ */

export type ConseilWithStyle = Conseil & {
  categoryStyle: CategoryStyle | null;
};
export type ArticleWithStyle = Article & {
  categoryStyle: CategoryStyle | null;
};

export function withConseilStyle(c: Conseil): ConseilWithStyle {
  return { ...c, categoryStyle: conseilCategoryStyle(c.category) };
}
export function withArticleStyle(a: Article): ArticleWithStyle {
  return { ...a, categoryStyle: articleCategoryStyle(a.category) };
}
