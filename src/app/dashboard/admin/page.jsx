import { Suspense } from "react";
import { getAdminOverviewData } from "@/lib/adminServerData";
import AdminOverview from "@/components/admin/AdminOverview";
import AdminSkeleton from "@/components/admin/AdminSkeleton";

async function OverviewContent() {
  const data = await getAdminOverviewData();
  return (
    <AdminOverview
      settings={data.settings}
      courses={data.courses}
      testimonials={data.testimonials}
      gallery={data.gallery}
      fetchError={data.fetchError}
    />
  );
}

export default function AdminDashboardOverviewPage() {
  return (
    <Suspense fallback={<AdminSkeleton cards={4} blocks={2} />}>
      <OverviewContent />
    </Suspense>
  );
}
