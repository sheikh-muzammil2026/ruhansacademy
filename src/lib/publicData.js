import { cacheLife, cacheTag } from "next/cache";
import siteConfig from "@/config/siteConfig";
import { serverApiFetch } from "@/lib/apiClient";

export async function getHomepageData() {
  "use cache";
  cacheLife("minutes");
  cacheTag("homepage");

  try {
    const response = await serverApiFetch("/homepage");
    const payload = response?.data || {};

    return {
      hero: {
        ...siteConfig.defaults.hero,
        ...(payload.hero || {}),
      },
      stats:
        Array.isArray(payload.stats) && payload.stats.length > 0
          ? payload.stats
          : siteConfig.defaults.stats,
      categories:
        Array.isArray(payload.categories) && payload.categories.length > 0
          ? payload.categories
          : siteConfig.defaults.categories,
      videos: Array.isArray(payload.videos) ? payload.videos : [],
      testimonials:
        Array.isArray(payload.testimonials) && payload.testimonials.length > 0
          ? payload.testimonials
          : siteConfig.defaults.testimonials,
      gallery: Array.isArray(payload.gallery) ? payload.gallery : [],
      fromBackend: true,
    };
  } catch {
    // Graceful fallback when Express server is unavailable during build or initial setup
    return {
      hero: siteConfig.defaults.hero,
      stats: siteConfig.defaults.stats,
      categories: siteConfig.defaults.categories,
      videos: siteConfig.defaults.videos,
      testimonials: siteConfig.defaults.testimonials,
      gallery: siteConfig.defaults.gallery,
      fromBackend: false,
    };
  }
}
