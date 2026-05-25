import type { MetadataRoute } from "next";
import { locales, siteUrl } from "./[locale]/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: locale === "en" ? 1 : 0.9,
    alternates: {
      languages: {
        en: `${siteUrl}/en`,
        et: `${siteUrl}/et`
      }
    }
  }));
}
