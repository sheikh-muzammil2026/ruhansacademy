import { Suspense } from "react";
import { getAdminGallery } from "@/lib/adminServerData";
import GalleryManager from "@/components/admin/GalleryManager";
import AdminSkeleton from "@/components/admin/AdminSkeleton";

async function GalleryContent() {
  const data = await getAdminGallery();
  return (
    <GalleryManager initialGallery={data.items} fetchError={data.fetchError} />
  );
}

export default function AdminGalleryPage() {
  return (
    <Suspense fallback={<AdminSkeleton cards={0} blocks={2} />}>
      <GalleryContent />
    </Suspense>
  );
}
