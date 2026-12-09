import { Suspense } from "react";
import { getAdminTestimonials } from "@/lib/adminServerData";
import TestimonialsManager from "@/components/admin/TestimonialsManager";
import AdminSkeleton from "@/components/admin/AdminSkeleton";

async function TestimonialsContent() {
  const data = await getAdminTestimonials();
  return (
    <TestimonialsManager
      initialTestimonials={data.items}
      fetchError={data.fetchError}
    />
  );
}

export default function AdminTestimonialsPage() {
  return (
    <Suspense fallback={<AdminSkeleton cards={0} blocks={2} />}>
      <TestimonialsContent />
    </Suspense>
  );
}
