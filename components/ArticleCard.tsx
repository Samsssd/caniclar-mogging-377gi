"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Article } from "@/lib/supabase/tables";
import { formatPrice, articleCategoryStyle } from "@/lib/utils";

export default function ArticleCard({
  article,
  index = 0,
}: {
  article: Article;
  index?: number;
}) {
  const cat = articleCategoryStyle(article.category);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.4) }}
    >
      <Link
        href={`/articles/${article.id}`}
        className="group flex h-full flex-col overflow-hidden rounded-3xl border border-sand-200 bg-paper transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sun-500/10"
      >
        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-sand-100">
          {article.image_url ? (
            <Image
              src={article.image_url}
              alt={article.title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-sun-100 to-sand-200">
              <span className="font-serif text-5xl font-bold text-sun-300/60">
                {article.title.charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          {/* price badge */}
          <span className="absolute left-4 top-4 rounded-full bg-night/85 px-3 py-1 text-sm font-bold text-sun-300 backdrop-blur-sm">
            {formatPrice(article.price)}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-center gap-2">
            {cat && (
              <span
                className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide ${cat.chip}`}
              >
                {cat.label}
              </span>
            )}
          </div>

          <h3 className="mt-3 font-serif text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-sun-700">
            {article.title}
          </h3>

          {article.description && (
            <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-soft">
              {article.description}
            </p>
          )}

          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-sun-700">
            Découvrir
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
