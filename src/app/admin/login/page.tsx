import type { Metadata } from "next";
import Link from "next/link";
import { Seal } from "@/components/ui/Emblem";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <div className="admin-login">
      <div className="admin-login-card">
        <Seal size="md" />
        <p className="eyebrow">Family admin</p>
        <h1>Sign in</h1>
        <p className="admin-muted">Review and publish the tributes shared on the memorial website.</p>
        <LoginForm next={next} />
        <Link href="/" className="admin-back">← Back to the memorial</Link>
      </div>
    </div>
  );
}
