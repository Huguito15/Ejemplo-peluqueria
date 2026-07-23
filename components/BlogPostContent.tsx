"use client";

import Link from "next/link";
import { ArrowLeft, Clock } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import type { BlogPost } from "@/content/blog";
import { PhotoPlaceholder } from "./PhotoPlaceholder";
import { Reveal } from "./Reveal";

export function BlogPostContent({ post }: { post: BlogPost }) {
  const { dict, locale } = useI18n();

  return (
    <article className="py-16 sm:py-20">
      <div className="container-app max-w-3xl">
        <Link
          href="/#consejos"
          className="mb-8 inline-flex items-center gap-1.5 text-sm font-semibold text-plum-600 dark:text-blush-300"
        >
          <ArrowLeft className="h-4 w-4" /> {dict.blog.back}
        </Link>

        <Reveal>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-blush-600 dark:text-blush-300">
            {post.tag[locale]}
          </p>
          <h1 className="mt-2 font-display text-3xl leading-tight text-plum-600 dark:text-ivory-100 sm:text-4xl">
            {post.title[locale]}
          </h1>
          <p className="mt-3 flex items-center gap-1.5 text-sm text-ink/50 dark:text-ivory-100/50">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime} {dict.blog.readTime}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 aspect-video overflow-hidden rounded-2xl">
          <PhotoPlaceholder label={post.title[locale]} tone="blush" />
        </Reveal>

        <div className="mt-10 max-w-none">
          {post.paragraphs.map((p) => (
            <p key={p[locale]} className="mb-5 leading-relaxed text-ink/80 dark:text-ivory-100/80">
              {p[locale]}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}
