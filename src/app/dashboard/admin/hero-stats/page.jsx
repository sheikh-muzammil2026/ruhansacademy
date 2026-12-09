import { Suspense } from "react";
import { getAdminSiteSettings } from "@/lib/adminServerData";
import HeroStatsManager from "@/components/admin/HeroStatsManager";

async function HeroStatsContent() {
  const settings = await getAdminSiteSettings();
  return <HeroStatsManager initialSettings={settings} />;
}

export default function AdminHeroStatsPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-border-mist bg-bg-light p-8 text-sm text-text-muted">
          Loading Hero &amp; Stats settings...
        </div>
      }
    >
      <HeroStatsContent />
    </Suspense>
  );
}
