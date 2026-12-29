import type { MetadataRoute } from "next";
import { initialData } from "@/lib/initial-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.codedesignla.com";
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/servicios`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/proyectos`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/acerca-de`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/contacto`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];

  const projects: MetadataRoute.Sitemap = initialData.projects.map(
    (project: any) => ({
      url: `${baseUrl}/proyectos/${project.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }),
  );

  return [...pages, ...projects];
}
