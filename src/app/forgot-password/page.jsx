import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser, getDashboardPathForRole } from "@/lib/authServer";
import siteConfig from "@/config/siteConfig";
import Navbar from "@/components/public/shared/Navbar";
import Footer from "@/components/public/shared/Footer";
import ForgotPasswordForm from "@/components/auth/ForgotPasswordForm";

export const metadata = {
  title: `Forgot Password | ${siteConfig.academyName}`,
  description: `Reset your ${siteConfig.academyName} account password securely with an email verification code.`,
};

async function ForgotPasswordGate() {
  const user = await getCurrentUser();
  if (user) {
    redirect(getDashboardPathForRole(user.role));
  }

  return <ForgotPasswordForm />;
}

export default function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-soft text-text-primary">
      <Navbar user={null} />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="w-full max-w-md rounded-2xl border border-border-mist bg-bg-light p-8 text-center text-sm text-text-muted">
              Loading password reset form...
            </div>
          }
        >
          <ForgotPasswordGate />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
