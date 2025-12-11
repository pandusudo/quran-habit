import { ReactNode } from "react";

interface DashboardHeaderProps {
  title: string;
  children?: ReactNode;
}

export function DashboardHeader({ title, children }: DashboardHeaderProps) {
  return (
    <div className="sticky top-0 z-10 h-[60px] border-b flex items-center justify-between px-6 bg-background">
      <h1 className="font-semibold text-lg">{title}</h1>
      {children && <div>{children}</div>}
    </div>
  );
}
