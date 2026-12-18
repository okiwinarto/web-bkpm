import type { MetadataRoute } from "next";
import { EDUCATION_ARTICLES } from "@/data/articles";
import { CLINIC_INFO } from "@/data/clinic";
import { CLINIC_SERVICES } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CLINIC_INFO.siteUrl.replace(/\/+$/, "");
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/layanan",
    "/jadwal-dokter",
    "/reservasi",
    "/edukasi",
    "/privasi",
    "/syarat-ketentuan",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: now,
    changeFrequency: path === "/jadwal-dokter" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  const serviceRoutes: MetadataRoute.Sitemap = CLINIC_SERVICES.map(
    (service) => ({
      url: `${baseUrl}/layanan/${service.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  const articleRoutes: MetadataRoute.Sitemap = EDUCATION_ARTICLES.map(
    (article) => ({
      url: `${baseUrl}/edukasi/${article.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.65,
    }),
  );

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
