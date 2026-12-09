import { Suspense } from "react";
import { getAdminSiteSettings } from "@/lib/adminServerData";
import HeroStatsManager from "@/components/admin/HeroStatsManager";
import AdminSkeleton from "@/components/admin/AdminSkeleton";

async function HeroStatsContent() {
  const settings = await getAdminSiteSettings();
  return (
    <HeroStatsManager
      initialSettings={settings}
      fetchError={settings.fetchError}
    />
  );
}

export default function AdminHeroStatsPage() {
  return (
    <Suspense fallback={<AdminSkeleton cards={0} blocks={2} />}>
      <HeroStatsContent />
    </Suspense>
  );
}
