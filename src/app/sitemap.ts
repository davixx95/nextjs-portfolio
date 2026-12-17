import type { MetadataRoute } from "next";
import { BUILD_DATE } from "@/lib/profile";

const SITE_URL = "https://davide.fedele.dev";

// Generated at build time, so lastModified is always the last deploy.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/resume.pdf`,
      lastModified: BUILD_DATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
