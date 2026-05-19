import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const projectRoutes = projects.map((project) => ({
    url: `https://yourdomain.com/projects/${project.slug}`,
    lastModified: new Date(),
  }));

  return [
    {
      url: "https://yourdomain.com",
      lastModified: new Date(),
    },

    {
      url: "https://yourdomain.com/about",
      lastModified: new Date(),
    },

    {
      url: "https://yourdomain.com/projects",
      lastModified: new Date(),
    },

    {
      url: "https://yourdomain.com/contact",
      lastModified: new Date(),
    },

    ...projectRoutes,
  ];
}
