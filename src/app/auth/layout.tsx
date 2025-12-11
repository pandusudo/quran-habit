"use client";

import { useUser } from "@/hooks/use-user";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user } = useUser();
  const r = useRouter();
  const p = usePathname();

  useEffect(() => {
    console.log(user, "<<< auth layout useEffect");
    if (user !== null && user !== undefined) {
      r.replace(`http://localhost:3000/dashboard`);
    }
  }, [user, r, p]);

  return children;
}
