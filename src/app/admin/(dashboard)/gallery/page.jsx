import { Suspense } from "react";
import { getAdminGallery } from "@/lib/adminServerData";
import GalleryManager from "@/components/admin/GalleryManager";

async function GalleryContent() {
  const gallery = await getAdminGallery();
  return <GalleryManager initialGallery={gallery} />;
}

export default function AdminGalleryPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-border-mist bg-bg-light p-8 text-sm text-text-muted">
          Loading gallery media...
        </div>
      }
    >
      <GalleryContent />
    </Suspense>
  );
}
