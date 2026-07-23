"use client";

import Link from "next/link";
import { Clock, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { blogPosts } from "@/content/blog";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { Reveal } from "./Reveal";

export function BlogSection() {
  const { dict, locale } = useI18n();

  return (
    <section id="consejos" className="bg-ivory-100 py-20 dark:bg-plum-900 sm:py-28">
      <div className="container-app">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-blush-600 dark:text-blush-300">
            {dict.blog.eyebrow}
          </p>
          <h2 className="section-heading">{dict.blog.title}</h2>
          <p className="mt-4 text-ink/70 dark:text-ivory-100/70">{dict.blog.subtitle}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {blogPosts.map((post, i) => (
            <Reveal key={post.slug} delay={(i % 4) * 0.08}>
              <Link
                href={`/consejos/${post.slug}`}
                className="group block h-full overflow-hidden rounded-2xl border border-plum-600/10 bg-white shadow-card dark:border-ivory-100/10 dark:bg-plum-800"
              >
                <div className="aspect-[4/3]">
                  <PhotoPlaceholder label={post.title[locale]} tone={(["blush", "gold", "plum", "ivory"] as const)[i % 4]} captioned={false} />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-blush-600 dark:text-blush-300">
                    {post.tag[locale]}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg leading-snug text-plum-600 dark:text-ivory-100">
                    {post.title[locale]}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink/65 dark:text-ivory-100/65">
                    {post.excerpt[locale]}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-ink/50 dark:text-ivory-100/50">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime} {dict.blog.readTime}
                    </span>
                    <span className="flex items-center gap-1 font-semibold text-plum-600 group-hover:gap-2 dark:text-blush-300">
                      {dict.blog.readMore}
                      <ArrowRight className="h-3.5 w-3.5 transition-all" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
