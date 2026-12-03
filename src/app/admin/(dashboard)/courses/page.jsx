import { Suspense } from "react";
import { getAdminCourses } from "@/lib/adminServerData";
import CoursesManager from "@/components/admin/CoursesManager";

async function CoursesContent() {
  const data = await getAdminCourses();
  return (
    <CoursesManager
      initialCategories={data.categories}
      initialVideos={data.videos}
    />
  );
}

export default function AdminCoursesPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-border-mist bg-bg-light p-8 text-sm text-text-muted">
          Loading course categories and videos...
        </div>
      }
    >
      <CoursesContent />
    </Suspense>
  );
}
