import type { Metadata } from "next";
import { IconSprite } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Family Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <IconSprite />
      {children}
    </div>
  );
}
