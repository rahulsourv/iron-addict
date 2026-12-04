"use client";

import Image from "next/image";
import Link from "next/link";
import { use, useEffect, useState } from "react";
import { browser } from "react-dom";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { AdminUser, adminRequest, ApiError, clearSession, getSession } from "@/lib/adminAuth";
import { AdminSpinner } from "./AdminSpinner";
import GalleryManager from "./GalleryManager";

export default function AdminHome() {
  use(browser("The admin session is stored in localStorage."));
  const router = useRouter();
  const [user, setUser] = useState<AdminUser | null>(() => getSession()?.user ?? null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!getSession()) {
      router.replace("/admin/login");
      return;
    }
    // Confirms the saved token is still accepted (it stops working after a password change or "log out everywhere").
    adminRequest<AdminUser>("/auth/me")
      .then(setUser)
      .catch((error) => {
        if (error instanceof ApiError && error.status === 401) router.replace("/admin/login");
        else setNotice(error.message);
      });
  }, [router]);

  function logOut() {
    clearSession();
    router.replace("/admin/login");
  }

  async function logOutEverywhere() {
    try {
      await adminRequest("/auth/logout-all", { method: "POST" });
    } catch {
      // The local session is cleared below either way.
    }
    logOut();
  }

  if (!user) return <AdminSpinner />;

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
      <header className="flex items-center justify-between gap-4 rounded-full border border-line bg-card py-2 pl-3 pr-2">
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/brand/iron-addicts-logo-on-light.svg" alt="Iron Addicts" width={633} height={290} className="h-11 w-auto" />
          <span className="rounded-full bg-red px-2 py-0.5 text-[11px] font-semibold text-white">Admin</span>
        </Link>
        <button
          onClick={logOut}
          className="flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white transition active:scale-95"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </header>

      <main className="py-10">
        <p className="text-sm text-muted">Logged in as {user.email}</p>
        <h1 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
          Hi, <span className="serif-i text-red">{user.name}</span>
        </h1>

        {notice && <p className="mt-4 rounded-2xl bg-red/10 px-4 py-3 text-sm text-red">{notice}</p>}

        <GalleryManager onSignedOut={logOut} />

        <button onClick={logOutEverywhere} className="mt-8 text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
          Log out on all devices
        </button>
      </main>
    </div>
  );
}
