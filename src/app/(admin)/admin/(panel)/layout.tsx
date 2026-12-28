import { Suspense } from "react";
import { requireAdminPage, hasRole } from "@/lib/auth/dal";
import { connectDb } from "@/lib/db";
import { ContactMessage } from "@/models/ContactMessage";
import { AdminSidebar } from "@/components/admin/sidebar";

async function Shell({ children }: { children: React.ReactNode }) {
  const user = await requireAdminPage();
  await connectDb();
  const newMessages = hasRole(user, "editor")
    ? await ContactMessage.countDocuments({ status: "new" })
    : 0;
  return (
    <div className="lg:flex">
      <AdminSidebar
        user={{ name: user.name, email: user.email, role: user.role }}
        newMessages={newMessages}
      />
      <main id="main" className="min-w-0 flex-1">
        {children}
      </main>
    </div>
  );
}

function ShellFallback() {
  return (
    <div className="text-muted flex min-h-dvh items-center justify-center text-sm" role="status">
      Loading…
    </div>
  );
}

/** Every admin page is rendered per request behind this boundary (session read). */
export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<ShellFallback />}>
      <Shell>{children}</Shell>
    </Suspense>
  );
}
