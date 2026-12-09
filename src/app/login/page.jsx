import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser, getDashboardPathForRole } from "@/lib/authServer";
import { AUTH_ROUTES } from "@/lib/authConstants";
import siteConfig from "@/config/siteConfig";
import Navbar from "@/components/public/shared/Navbar";
import Footer from "@/components/public/shared/Footer";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = {
  title: `Login | ${siteConfig.academyName}`,
  description: `Sign in to your ${siteConfig.academyName} account.`,
};

async function LoginGate({ searchParamsPromise }) {
  const user = await getCurrentUser();
  if (user) {
    redirect(getDashboardPathForRole(user.role));
  }

  const params = (await searchParamsPromise) || {};
  const redirectTo =
    typeof params.from === "string" &&
    params.from.startsWith("/") &&
    !params.from.startsWith("//")
      ? params.from
      : AUTH_ROUTES.dashboard;

  return <LoginForm redirectTo={redirectTo} />;
}

export default function LoginPage({ searchParams }) {
  return (
    <div className="flex min-h-screen flex-col bg-bg-soft text-text-primary">
      <Navbar user={null} />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="w-full max-w-md rounded-2xl border border-border-mist bg-bg-light p-8 text-center text-sm text-text-muted">
              Loading sign-in form...
            </div>
          }
        >
          <LoginGate searchParamsPromise={searchParams} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
