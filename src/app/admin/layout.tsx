import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin — Iron Addicts",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return <div className="min-h-dvh bg-paper">{children}</div>;
}
