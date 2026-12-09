import { redirect } from "next/navigation";
import { AUTH_ROUTES } from "@/lib/authConstants";

export default function LegacyAdminLoginRedirect() {
  redirect(AUTH_ROUTES.login);
}
