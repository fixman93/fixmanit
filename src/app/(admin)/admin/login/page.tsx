import type { Metadata } from "next";
import { Logo } from "@/components/site/logo";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main className="relative flex min-h-dvh items-center justify-center px-5 py-16">
      <div aria-hidden className="bg-grid pointer-events-none absolute inset-0" />
      <div className="rounded-card border-line bg-surface relative w-full max-w-sm border p-8 shadow-[0_30px_80px_-40px_rgb(14_22_36/0.4)]">
        <Logo />
        <h1 className="text-ink mt-8 text-2xl font-semibold">Sign in to the admin</h1>
        <p className="text-muted mt-2 text-sm">Authorised FIXMAN team members only.</p>
        <div className="mt-8">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
