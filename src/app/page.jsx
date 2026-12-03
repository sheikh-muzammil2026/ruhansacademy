import { Suspense } from "react";
import { getHomepageData } from "@/lib/publicData";
import Navbar from "@/components/public/shared/Navbar";
import NavbarServer from "@/components/public/shared/NavbarServer";
import Footer from "@/components/public/shared/Footer";
import HeroSection from "@/components/public/home/HeroSection";
import CoursesSection from "@/components/public/home/CoursesSection";
import StatsSection from "@/components/public/home/StatsSection";
import TestimonialsSection from "@/components/public/home/TestimonialsSection";
import GallerySection from "@/components/public/home/GallerySection";

export default async function HomePage() {
  const data = await getHomepageData();

  return (
    <div className="flex min-h-screen flex-col bg-bg-light text-text-primary">
      <Suspense fallback={<Navbar user={null} />}>
        <NavbarServer />
      </Suspense>
      <main className="flex-1">
        <HeroSection hero={data.hero} />
        <CoursesSection categories={data.categories} videos={data.videos} />
        <StatsSection stats={data.stats} />
        <TestimonialsSection testimonials={data.testimonials} />
        <GallerySection gallery={data.gallery} />
      </main>
      <Footer />
    </div>
  );
}
