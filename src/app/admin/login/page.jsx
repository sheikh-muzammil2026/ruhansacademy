import { redirect } from "next/navigation";
import siteConfig from "@/config/siteConfig";

export default function LegacyAdminLoginRedirect() {
  redirect(siteConfig.authRoutes.login);
}
