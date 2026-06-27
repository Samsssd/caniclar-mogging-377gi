import { z } from "zod";

export const articleInsertSchema = z.object({
  title: z.string().trim().min(1, "Le titre est requis"),
  description: z.string().trim().optional(),
  price: z.coerce.number().nonnegative("Le prix doit être positif ou nul"),
  category: z.string().trim().optional(),
  image_url: z.string().trim().url("L'URL de l'image est invalide").optional().or(z.literal("")),
});

export type ArticleInsert = z.infer<typeof articleInsertSchema>;
