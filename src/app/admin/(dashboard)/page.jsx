import { redirect } from "next/navigation";
import { AUTH_ROUTES } from "@/lib/authConstants";

export default function LegacyAdminIndexPage() {
  redirect(AUTH_ROUTES.adminDashboard);
}
