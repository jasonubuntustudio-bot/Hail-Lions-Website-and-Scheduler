import type { MetadataRoute } from "next";
import { AREAS } from "@/lib/area-content";

const site =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://haillions.com";

const staticRoutes: {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[0]["changeFrequency"];
  priority: number;
}[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/book", changeFrequency: "weekly", priority: 0.95 },
  { path: "/quote", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/paintless-dent-repair", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/hail-damage-repair", changeFrequency: "monthly", priority: 0.9 },
  { path: "/services/mobile-dent-repair", changeFrequency: "monthly", priority: 0.85 },
  { path: "/services/classic-car-pdr", changeFrequency: "monthly", priority: 0.8 },
  { path: "/areas", changeFrequency: "monthly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/guarantee", changeFrequency: "monthly", priority: 0.75 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
];

/** Top local landings get slightly higher priority */
const areaPriority: Record<string, number> = {
  houston: 0.9,
  baytown: 0.85,
  katy: 0.85,
  cypress: 0.85,
  "the-woodlands": 0.85,
  spring: 0.82,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const routes = [...staticRoutes];

  for (const area of AREAS) {
    routes.push({
      path: `/areas/${area.slug}`,
      changeFrequency: "monthly",
      priority: areaPriority[area.slug] ?? 0.8,
    });
  }

  return routes.map(({ path, changeFrequency, priority }) => ({
    url: `${site}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
