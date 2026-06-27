"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { Conseil } from "@/lib/supabase/tables";
import { conseilCategoryStyle } from "@/lib/utils";

export default function ConseilCard({
  conseil,
  index = 0,
}: {
  conseil: Conseil;
  index?: number;
}) {
  const cat = conseilCategoryStyle(conseil.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.4) }}
    >
      <Link
        href={`/conseils/${conseil.id}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sand-200 bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sun-300 hover:shadow-xl hover:shadow-sun-500/10"
      >
        {/* number watermark */}
        <span className="pointer-events-none absolute -right-2 -top-4 font-serif text-7xl font-bold text-sand-200/70 transition-colors group-hover:text-sun-100">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="relative flex items-center justify-between">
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
          <ArrowUpRight className="h-5 w-5 text-ink-faint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sun-600" />
        </div>

        <h3 className="relative mt-4 font-serif text-xl font-semibold leading-snug text-ink">
          {conseil.title}
        </h3>

        {conseil.description && (
          <p className="relative mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
            {conseil.description}
          </p>
        )}

        <span className="relative mt-5 inline-flex items-center gap-1 text-sm font-semibold text-sun-700">
          Lire le conseil
          <ArrowUpRight className="h-4 w-4" />
        </span>
      </Link>
    </motion.div>
  );
}
