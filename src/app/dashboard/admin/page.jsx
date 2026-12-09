import { Suspense } from "react";
import { getAdminOverviewData } from "@/lib/adminServerData";
import AdminOverview from "@/components/admin/AdminOverview";

async function OverviewContent() {
  const data = await getAdminOverviewData();
  return (
    <AdminOverview
      settings={data.settings}
      courses={data.courses}
      testimonials={data.testimonials}
      gallery={data.gallery}
    />
  );
}

export default function AdminDashboardOverviewPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-border-mist bg-bg-light p-8 text-sm text-text-muted">
          Loading academy overview...
        </div>
      }
    >
      <OverviewContent />
    </Suspense>
  );
}
