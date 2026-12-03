import { Suspense } from "react";
import { getAdminTestimonials } from "@/lib/adminServerData";
import TestimonialsManager from "@/components/admin/TestimonialsManager";

async function TestimonialsContent() {
  const testimonials = await getAdminTestimonials();
  return <TestimonialsManager initialTestimonials={testimonials} />;
}

export default function AdminTestimonialsPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-xl border border-border-mist bg-bg-light p-8 text-sm text-text-muted">
          Loading student testimonials...
        </div>
      }
    >
      <TestimonialsContent />
    </Suspense>
  );
}
