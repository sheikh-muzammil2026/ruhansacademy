import { Suspense } from "react";
import { redirect } from "next/navigation";
import siteConfig from "@/config/siteConfig";
import { AUTH_ROUTES } from "@/lib/authConstants";
import { requireSessionUser } from "@/lib/authServer";
import Navbar from "@/components/public/shared/Navbar";
import Footer from "@/components/public/shared/Footer";
import GuestDashboardClient from "@/components/dashboard/GuestDashboardClient";

export const metadata = {
  title: `Dashboard | ${siteConfig.academyName}`,
  description: `Account portal for ${siteConfig.academyName}.`,
};

async function DashboardRoleGate() {
  const user = await requireSessionUser(AUTH_ROUTES.dashboard);

  // Admins are routed straight to the protected Admin CMS dashboard.
  // Future roles (student, teacher, parent) can branch cleanly here when activated.
  if (user.role === "admin") {
    redirect(AUTH_ROUTES.adminDashboard);
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg-soft text-text-primary">
      <Navbar user={user} />
      <main className="flex-1">
        <GuestDashboardClient user={user} />
      </main>
      <Footer />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg-soft text-sm font-medium text-text-muted">
          Loading account portal...
        </div>
      }
    >
      <DashboardRoleGate />
    </Suspense>
  );
}
