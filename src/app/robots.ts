import type { MetadataRoute } from "next";
import { CLINIC_INFO } from "@/data/clinic";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = CLINIC_INFO.siteUrl.replace(/\/+$/, "");
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
