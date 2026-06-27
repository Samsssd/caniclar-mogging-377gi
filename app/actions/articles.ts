"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase/client";
import { TABLES, type Article } from "@/lib/supabase/tables";
import { articleInsertSchema, type ArticleInsert } from "@/lib/schemas/article";

type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function createArticle(
  input: ArticleInsert
): Promise<ActionResult<Article>> {
  const parsed = articleInsertSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const imageUrl = parsed.data.image_url
    ? parsed.data.image_url.trim() === ""
      ? null
      : parsed.data.image_url
    : null;

  const { data, error } = await supabase
    .from(TABLES.articles)
    .insert({
      title: parsed.data.title,
      description: parsed.data.description ?? null,
      price: parsed.data.price,
      category: parsed.data.category ?? null,
      image_url: imageUrl,
    })
    .select()
    .single();

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/articles");
  revalidatePath("/");
  return { ok: true, data: data as Article };
}

export async function updateArticle(
  id: string,
  input: Partial<ArticleInsert>
): Promise<ActionResult<Article>> {
  const parsed = articleInsertSchema.partial().safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const payload: Record<string, unknown> = {};
  if (parsed.data.title !== undefined) payload.title = parsed.data.title;
  if (parsed.data.description !== undefined)
    payload.description = parsed.data.description ?? null;
  if (parsed.data.price !== undefined) payload.price = parsed.data.price;
  if (parsed.data.category !== undefined)
    payload.category = parsed.data.category ?? null;
  if (parsed.data.image_url !== undefined) {
    payload.image_url =
      parsed.data.image_url && parsed.data.image_url.trim() !== ""
        ? parsed.data.image_url
        : null;
  }

  const { data, error } = await supabase
    .from(TABLES.articles)
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/articles");
  revalidatePath(`/articles/${id}`);
  revalidatePath("/");
  return { ok: true, data: data as Article };
}

export async function deleteArticle(id: string): Promise<ActionResult<{ id: string }>> {
  const { error } = await supabase.from(TABLES.articles).delete().eq("id", id);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/articles");
  revalidatePath("/");
  return { ok: true, data: { id } };
}
