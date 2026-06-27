import { create } from "zustand";
import { z } from "zod";
import { supabase } from "@/lib/supabase/client";
import { TABLES, type Conseil } from "@/lib/supabase/tables";

const conseilRowSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string().nullable(),
  category: z.string().nullable(),
  created_at: z.string(),
});

type ConseilsState = {
  items: Conseil[];
  loading: boolean;
  error: string | null;
  lastFetched: number | null;
  fetchConseils: (opts?: { force?: boolean }) => Promise<void>;
};

export const useConseilsStore = create<ConseilsState>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  lastFetched: null,
  fetchConseils: async (opts) => {
    const force = opts?.force ?? false;
    const { loading, lastFetched } = get();
    if (loading) return;
    // Avoid re-fetching within 30s unless forced.
    if (!force && lastFetched && Date.now() - lastFetched < 30_000) return;

    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from(TABLES.conseils)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) throw error;

      const parsed = z.array(conseilRowSchema).safeParse(data ?? []);
      if (!parsed.success) {
        throw new Error("Les conseils reçus sont mal formatés.");
      }

      set({
        items: parsed.data as Conseil[],
        loading: false,
        lastFetched: Date.now(),
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Impossible de charger les conseils.";
      set({ loading: false, error: message });
    }
  },
}));
