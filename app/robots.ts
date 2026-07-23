import type { MetadataRoute } from "next";

const siteUrl = "https://www.galnails.es"; // TODO: sustituir por el dominio real de producción

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
