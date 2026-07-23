import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";

const siteUrl = "https://www.galnails.es"; // TODO: sustituir por el dominio real de producción

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/legal/aviso-legal`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/legal/privacidad`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/legal/cookies`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${siteUrl}/consejos/${post.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...blogRoutes];
}
