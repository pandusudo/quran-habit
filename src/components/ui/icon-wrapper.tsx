import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface IconWrapperProps {
  icon: LucideIcon;
  size?: "sm" | "default";
  className?: string;
}

export function IconWrapper({
  icon: Icon,
  size = "default",
  className,
}: IconWrapperProps) {
  return (
    <div
      className={cn(
        "bg-primary/10 rounded-lg flex items-center justify-center",
        size === "default" ? "h-12 w-12" : "h-10 w-10",
        className
      )}
    >
      <Icon
        className={cn(
          "text-primary",
          size === "default" ? "h-6 w-6" : "h-5 w-5"
        )}
      />
    </div>
  );
}
