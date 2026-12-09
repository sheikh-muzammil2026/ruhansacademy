import { serverApiFetch } from "@/lib/apiClient";
import { getCurrentUser, getSessionCookieHeader } from "@/lib/authServer";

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
      hero: data.hero || null,
      stats: Array.isArray(data.stats) ? data.stats : [],
      fetchError: null,
    };
  } catch (error) {
    return {
      hero: null,
      stats: [],
      fetchError: error?.message || "Failed to load site settings.",
    };
  }
}

export async function getAdminCourses() {
  try {
    const res = await fetchWithSessionCookie("/admin/courses");
    return {
      categories: Array.isArray(res?.data?.categories) ? res.data.categories : [],
      videos: Array.isArray(res?.data?.videos) ? res.data.videos : [],
      fetchError: null,
    };
  } catch (error) {
    return {
      categories: [],
      videos: [],
      fetchError: error?.message || "Failed to load courses catalog.",
    };
  }
}

export async function getAdminTestimonials() {
  try {
    const res = await fetchWithSessionCookie("/admin/testimonials");
    return {
      items: Array.isArray(res?.data) ? res.data : [],
      fetchError: null,
    };
  } catch (error) {
    return {
      items: [],
      fetchError: error?.message || "Failed to load student reviews.",
    };
  }
}

export async function getAdminGallery() {
  try {
    const res = await fetchWithSessionCookie("/admin/gallery");
    return {
      items: Array.isArray(res?.data) ? res.data : [],
      fetchError: null,
    };
  } catch (error) {
    return {
      items: [],
      fetchError: error?.message || "Failed to load gallery items.",
    };
  }
}

export async function getAdminOverviewData() {
  const [settings, courses, testimonialsRes, galleryRes] = await Promise.all([
    getAdminSiteSettings(),
    getAdminCourses(),
    getAdminTestimonials(),
    getAdminGallery(),
  ]);

  const firstError =
    settings.fetchError ||
    courses.fetchError ||
    testimonialsRes.fetchError ||
    galleryRes.fetchError ||
    null;

  return {
    settings,
    courses,
    testimonials: testimonialsRes.items,
    gallery: galleryRes.items,
    fetchError: firstError,
  };
}
