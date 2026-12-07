import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, "");
  const routes = [
    "",
    "/vehicles",
    "/carpool",
    "/carpool/find-ride",
    "/carpool/offer-ride",
    "/courier",
    "/courier/book",
    "/how-it-works",
    "/about",
    "/contact",
    "/faqs",
    "/privacy-policy",
    "/terms-and-conditions",
    "/cancellation-refund-policy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/vehicles" ? 0.9 : 0.7,
  }));
}
