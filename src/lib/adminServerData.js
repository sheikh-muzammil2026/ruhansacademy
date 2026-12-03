import { serverApiFetch } from "@/lib/apiClient";
import { getCurrentUser, getSessionCookieHeader } from "@/lib/authServer";
import siteConfig from "@/config/siteConfig";

async function fetchWithSessionCookie(path) {
  const cookieHeader = await getSessionCookieHeader();
  if (!cookieHeader) {
    return null;
  }

  return serverApiFetch(path, {
    cache: "no-store",
    headers: {
      Cookie: cookieHeader,
    },
  });
}

export async function getAuthenticatedAdmin() {
  return getCurrentUser();
}

export async function getAdminSiteSettings() {
  try {
    const res = await fetchWithSessionCookie("/site-settings");
    const data = res?.data || {};
    return {
      hero: { ...siteConfig.defaults.hero, ...(data.hero || {}) },
      stats:
        Array.isArray(data.stats) && data.stats.length === 4
          ? data.stats
          : siteConfig.defaults.stats,
    };
  } catch {
    return {
      hero: siteConfig.defaults.hero,
      stats: siteConfig.defaults.stats,
    };
  }
}

export async function getAdminCourses() {
  try {
    const res = await fetchWithSessionCookie("/admin/courses");
    return {
      categories: res?.data?.categories || [],
      videos: res?.data?.videos || [],
    };
  } catch {
    return { categories: [], videos: [] };
  }
}

export async function getAdminTestimonials() {
  try {
    const res = await fetchWithSessionCookie("/admin/testimonials");
    return Array.isArray(res?.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function getAdminGallery() {
  try {
    const res = await fetchWithSessionCookie("/admin/gallery");
    return Array.isArray(res?.data) ? res.data : [];
  } catch {
    return [];
  }
}

export async function getAdminOverviewData() {
  const [settings, courses, testimonials, gallery] = await Promise.all([
    getAdminSiteSettings(),
    getAdminCourses(),
    getAdminTestimonials(),
    getAdminGallery(),
  ]);

  return {
    settings,
    courses,
    testimonials,
    gallery,
  };
}
