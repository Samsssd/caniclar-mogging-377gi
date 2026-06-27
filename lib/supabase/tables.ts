// Central registry of prefixed Supabase table names for this app.
// Always reference table names through TABLES — never type a raw table string elsewhere.

export const TABLES = {
  conseils: "app_6e866cea_conseils",
  articles: "app_6e866cea_articles",
} as const;

export type Conseil = {
  id: string;
  title: string;
  description: string | null;
  category: string | null;
  created_at: string;
};

export type Article = {
  id: string;
  title: string;
  description: string | null;
  price: number;
  category: string | null;
  image_url: string | null;
  created_at: string;
};
