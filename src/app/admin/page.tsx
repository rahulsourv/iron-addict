import { Suspense } from "react";
import AdminHome from "@/components/admin/AdminHome";
import { AdminSpinner } from "@/components/admin/AdminSpinner";

export default function AdminPage() {
  return (
    <Suspense fallback={<AdminSpinner />}>
      <AdminHome />
    </Suspense>
  );
}
