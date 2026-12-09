import { Suspense } from "react";
import { requireAdminUser } from "@/lib/authServer";
import { AUTH_ROUTES } from "@/lib/authConstants";
import AdminShell from "@/components/admin/AdminShell";
import siteConfig from "@/config/siteConfig";

export const metadata = {
  title: `Admin Dashboard | ${siteConfig.academyName}`,
};

async function ProtectedAdminLayout({ children }) {
  // Strictly verifies Better Auth session + live MongoDB role === "admin"
  const adminUser = await requireAdminUser(AUTH_ROUTES.adminDashboard);

  return <AdminShell admin={adminUser}>{children}</AdminShell>;
}

export default function AdminDashboardLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg-soft text-sm font-medium text-text-muted">
          Verifying administrator access...
        </div>
      }
    >
      <ProtectedAdminLayout>{children}</ProtectedAdminLayout>
    </Suspense>
  );
}
