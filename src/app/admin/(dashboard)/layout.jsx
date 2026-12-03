import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { BookOpen, Phone, UserCheck } from "lucide-react";
import { getCurrentUser } from "@/lib/authServer";
import AdminShell from "@/components/admin/AdminShell";
import siteConfig from "@/config/siteConfig";

export const metadata = {
  title: `Dashboard | ${siteConfig.academyName}`,
};

async function ProtectedAdminLayout({ children }) {
  const user = await getCurrentUser();

  if (!user) {
    redirect(siteConfig.authRoutes.login);
  }

  const isAdmin = user.role === "admin";

  return (
    <AdminShell admin={user}>
      {isAdmin ? (
        children
      ) : (
        <div className="mx-auto max-w-2xl space-y-6">
          <div className="rounded-2xl border border-border-mist bg-bg-light p-6 shadow-xs sm:p-8">
            <div className="inline-flex items-center gap-2 rounded-full bg-bg-soft px-3 py-1 text-xs font-semibold text-brand-navy">
              <UserCheck className="h-3.5 w-3.5 text-brand-red" aria-hidden="true" />
              <span>Student Account Active</span>
            </div>

            <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-text-primary">
              Welcome, {user.fullName || user.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              You are signed in to {siteConfig.academyName}. CMS editing tools
              are reserved for instructor accounts, while you can watch all
              published classes and contact {siteConfig.instructor.name} directly
              for live batch enrollment.
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-border-mist bg-bg-soft p-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase text-text-muted">
                  Email
                </dt>
                <dd className="mt-0.5 font-medium text-text-primary">
                  {user.email}
                </dd>
              </div>
              {user.phone && (
                <div>
                  <dt className="text-xs font-semibold uppercase text-text-muted">
                    Phone
                  </dt>
                  <dd className="mt-0.5 font-medium text-text-primary">
                    {user.phone}
                  </dd>
                </div>
              )}
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/#courses"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-navy px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-navy-hover"
              >
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                <span>Browse Free Video Classes</span>
              </Link>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-red-hover"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Enroll via WhatsApp ({siteConfig.contact.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

export default function AdminDashboardLayout({ children }) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-bg-soft text-sm font-medium text-text-muted">
          Loading dashboard...
        </div>
      }
    >
      <ProtectedAdminLayout>{children}</ProtectedAdminLayout>
    </Suspense>
  );
}
