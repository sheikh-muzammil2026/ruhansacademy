import { Suspense } from "react";
import siteConfig from "@/config/siteConfig";
import { getCoursesPageData } from "@/lib/publicData";
import Navbar from "@/components/public/shared/Navbar";
import NavbarServer from "@/components/public/shared/NavbarServer";
import Footer from "@/components/public/shared/Footer";
import CoursesSection from "@/components/public/home/CoursesSection";

export const metadata = {
  title: `Courses | ${siteConfig.academyName}`,
  description: `Browse category-wise video courses and playlists from ${siteConfig.academyName}.`,
};

export default async function CoursesPage() {
  const data = await getCoursesPageData();

  return (
    <div className="flex min-h-screen flex-col bg-bg-light text-text-primary">
      <Suspense fallback={<Navbar user={null} />}>
        <NavbarServer />
      </Suspense>
      <main className="flex-1">
        <CoursesSection categories={data.categories} videos={data.videos} />
      </main>
      <Footer />
    </div>
  );
}
