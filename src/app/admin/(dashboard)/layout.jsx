import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser, getDashboardPathForRole } from "@/lib/authServer";
import { AUTH_ROUTES } from "@/lib/authConstants";

async function LegacyAdminRedirectGate() {
  const user = await getCurrentUser();
  if (!user) {
    redirect(AUTH_ROUTES.login);
  }
  redirect(getDashboardPathForRole(user.role));
}

export default function LegacyAdminDashboardLayout() {
  return (
    <Suspense fallback={null}>
      <LegacyAdminRedirectGate />
    </Suspense>
  );
}
