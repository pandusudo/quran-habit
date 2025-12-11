import {
  Award,
  Book,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  LayoutDashboard,
  Notebook,
  Settings,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

// Menu items.
const items = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Browse Quran",
    href: "/dashboard/quran",
    icon: Book,
  },
  {
    title: "My Notes",
    href: "/dashboard/note",
    icon: Notebook,
  },
  {
    title: "Bookmarks",
    href: "/dashboard/bookmark",
    icon: BookMarked,
  },
  {
    title: "Reading Plan",
    href: "/dashboard/reading-plan",
    icon: BookOpen,
  },
  {
    title: "Achievements",
    href: "/dashboard/achievements",
    icon: Award,
  },
  {
    title: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

export function AppSidebar() {
  return (
    <Sidebar variant="floating" side="left">
      <SidebarContent>
        <SidebarGroup>
          <div className="px-4 py-6 mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <BookOpenCheck className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="text-primary font-bold text-xl tracking-tight">
                  QuranHabit
                </h1>
                <p className="text-xs text-muted-foreground font-medium">
                  Track your quran journey
                </p>
              </div>
            </div>
          </div>

          <SidebarGroupContent>
            <SidebarMenu className="gap-1.5">
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.href}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
