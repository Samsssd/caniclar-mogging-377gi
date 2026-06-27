"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase/client";
import { TABLES, type Conseil } from "@/lib/supabase/tables";
import { conseilInsertSchema, type ConseilInsert } from "@/lib/schemas/conseil";

type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export async function createConseil(
  input: ConseilInsert
): Promise<ActionResult<Conseil>> {
  const parsed = conseilInsertSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues.map((i) => i.message).join(", "),
    };
  }

  const { data, error } = await supabase
    .from(TABLES.conseils)
    .insert({
      title: parsed.data.title,
      description: parsed.data.description ?? null,
      category: parsed.data.category ?? null,
    })
    .select()
    .single();

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/conseils");
  revalidatePath("/");
  return { ok: true, data: data as Conseil };
}

export async function updateConseil(
  id: string,
  input: Partial<ConseilInsert>
): Promise<ActionResult<Conseil>> {
  const parsed = conseilInsertSchema.partial().safeParse(input);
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
  if (parsed.data.category !== undefined)
    payload.category = parsed.data.category ?? null;

  const { data, error } = await supabase
    .from(TABLES.conseils)
    .update(payload)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/conseils");
  revalidatePath(`/conseils/${id}`);
  revalidatePath("/");
  return { ok: true, data: data as Conseil };
}

export async function deleteConseil(id: string): Promise<ActionResult<{ id: string }>> {
  const { error } = await supabase.from(TABLES.conseils).delete().eq("id", id);

  if (error) {
    return { ok: false, error: error.message };
  }

  revalidatePath("/conseils");
  revalidatePath("/");
  return { ok: true, data: { id } };
}
