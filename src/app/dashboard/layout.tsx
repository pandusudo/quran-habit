"use client";

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { useUser } from "@/hooks/use-user";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const r = useRouter();
  const p = usePathname();

  useEffect(() => {
    if (user === null) {
      r.replace(`http://localhost:3000`);
    }
  }, [user, r, p]);

  return (
    <SidebarProvider>
      <AppSidebar />
      <main style={{ width: "100%" }}>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  );
}
