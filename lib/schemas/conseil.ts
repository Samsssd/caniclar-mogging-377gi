import { z } from "zod";

export const conseilInsertSchema = z.object({
  title: z.string().trim().min(1, "Le titre est requis"),
  description: z.string().trim().optional(),
  category: z.string().trim().optional(),
});

export type ConseilInsert = z.infer<typeof conseilInsertSchema>;
