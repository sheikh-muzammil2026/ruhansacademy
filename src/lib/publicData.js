import { cacheLife, cacheTag } from "next/cache";
import { serverApiFetch } from "@/lib/apiClient";

export async function getHomepageData() {
  "use cache";
  cacheLife("minutes");
  cacheTag("homepage");

  try {
    const response = await serverApiFetch("/homepage");
    const payload = response?.data || {};

    return {
      hero: payload.hero || null,
      stats: Array.isArray(payload.stats) ? payload.stats : [],
      categories: Array.isArray(payload.categories) ? payload.categories : [],
      videos: Array.isArray(payload.videos) ? payload.videos : [],
      testimonials: Array.isArray(payload.testimonials)
        ? payload.testimonials
        : [],
      gallery: Array.isArray(payload.gallery) ? payload.gallery : [],
      fromBackend: true,
    };
  } catch {
    // Graceful empty fallback; each section component applies its own local defaults
    return {
      hero: null,
      stats: [],
      categories: [],
      videos: [],
      testimonials: [],
      gallery: [],
      fromBackend: false,
    };
  }
}

export async function getCoursesPageData() {
  "use cache";
  cacheLife("minutes");
  cacheTag("courses");
  cacheTag("homepage");

  try {
    const response = await serverApiFetch("/courses");
    const payload = response?.data || {};

    return {
      categories: Array.isArray(payload.categories) ? payload.categories : [],
      videos: Array.isArray(payload.videos) ? payload.videos : [],
      fromBackend: true,
    };
  } catch {
    return {
      categories: [],
      videos: [],
      fromBackend: false,
    };
  }
}
