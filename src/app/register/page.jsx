import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getCurrentUser, getDashboardPathForRole } from "@/lib/authServer";
import siteConfig from "@/config/siteConfig";
import Navbar from "@/components/public/shared/Navbar";
import Footer from "@/components/public/shared/Footer";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = {
  title: `Register | ${siteConfig.academyName}`,
  description: `Create an account at ${siteConfig.academyName}.`,
};

async function RegisterGate() {
  const user = await getCurrentUser();
  if (user) {
    redirect(getDashboardPathForRole(user.role));
  }

  return <RegisterForm />;
}

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-bg-soft text-text-primary">
      <Navbar user={null} />
      <main className="flex flex-1 items-center justify-center px-4 py-12 sm:py-16">
        <Suspense
          fallback={
            <div className="w-full max-w-md rounded-2xl border border-border-mist bg-bg-light p-8 text-center text-sm text-text-muted">
              Loading registration form...
            </div>
          }
        >
          <RegisterGate />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
