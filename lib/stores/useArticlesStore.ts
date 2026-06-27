import { create } from "zustand";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES, type Article } from "@/lib/supabase/tables";

const articleRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  price: z.coerce.number(),
  category: z.string().nullable(),
  image_url: z.string().nullable(),
  created_at: z.string(),
});

type ArticlesState = {
  items: Article[];
  loading: boolean;
  error: string | null;
  lastFetched: number | null;
  fetchArticles: (opts?: { force?: boolean }) => Promise<void>;
};

export const useArticlesStore = create<ArticlesState>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  lastFetched: null,
  fetchArticles: async (opts) => {
    const force = opts?.force ?? false;
    const { loading, lastFetched } = get();
    if (loading) return;
    if (!force && lastFetched && Date.now() - lastFetched < 30_000) return;

    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.articles)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const parsed = z.array(articleRowSchema).safeParse(data ?? []);
      if (!parsed.success) {
        throw new Error("Les articles reçus sont mal formatés.");
      }

      set({
        items: parsed.data as Article[],
        loading: false,
        lastFetched: Date.now(),
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Impossible de charger les articles.";
      set({ loading: false, error: message });
    }
  },
}));
