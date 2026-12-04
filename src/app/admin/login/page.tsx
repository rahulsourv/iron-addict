import { Suspense } from "react";
import LoginForm from "@/components/admin/LoginForm";
import { AdminSpinner } from "@/components/admin/AdminSpinner";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<AdminSpinner />}>
      <LoginForm />
    </Suspense>
  );
}
