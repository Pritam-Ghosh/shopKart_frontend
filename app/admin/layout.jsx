
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/AdminSidebar";

import { api, ENDPOINT } from "@/lib/api";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  const isLoginPage = pathname === "/admin/login";
  const [loading, setLoading] = useState(!isLoginPage);

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    } 

    const checkAdmin = async () => {
      try {
        setLoading(true);

        const response = await api.get(ENDPOINT.profile);

        if (response.data.user.role !== "admin") {
          router.replace("/admin/login");
          return;
        }

        setLoading(false);
      } catch (error) {
        router.replace("/admin/login");
      }
    };

    checkAdmin();
  }, [pathname, isLoginPage, router]);

  if (isLoginPage) {
    return children;
  }

  if (loading) {
    return <>loading...</>;
  }

  return (
    <div className="min-h-screen bg-[#f8f8fc]">
      <AdminSidebar />
      <main className="min-h-screen min-w-0 lg:ml-64">
        <div className="p-5">
          {children}
        </div>
      </main>
    </div>
  );
}
