import { Suspense } from "react";
import { getAdminCourses } from "@/lib/adminServerData";
import CoursesManager from "@/components/admin/CoursesManager";
import AdminSkeleton from "@/components/admin/AdminSkeleton";

async function CoursesContent() {
  const data = await getAdminCourses();
  return (
    <CoursesManager
      initialCategories={data.categories}
      initialVideos={data.videos}
      fetchError={data.fetchError}
    />
  );
}

export default function AdminCoursesPage() {
  return (
    <Suspense fallback={<AdminSkeleton cards={0} blocks={2} />}>
      <CoursesContent />
    </Suspense>
  );
}
