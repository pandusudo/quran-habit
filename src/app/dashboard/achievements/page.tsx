"use client";

import { DashboardHeader } from "@/components/ui/dashboard-header";
import { useApi } from "@/hooks/use-api";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import * as LucideIcons from "lucide-react";
import { LucideIcon } from "lucide-react";

const getIconComponent = (iconName: string | null): LucideIcon => {
  if (!iconName) return LucideIcons.Trophy;

  const pascalCase = iconName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

  const IconComponent = (LucideIcons as any)[pascalCase];

  return IconComponent || LucideIcons.Trophy;
};

interface Achievement {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  iconUrl: string | null;
  createdAt: string;
  updatedAt: string;
  unlocked: boolean;
  unlockedAt: string | null;
}

export default function AchievementsPage() {
  const {
    data: achievements,
    isLoading,
    error,
    refetch,
  } = useApi<Achievement[]>("/achievements");
  console.log(achievements);

  if (isLoading) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <DashboardHeader title="Achievements" />
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Card key={i} className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <Skeleton className="w-12 h-12 rounded-full" />
                  <Skeleton className="w-20 h-6" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="w-3/4 h-6" />
                  <Skeleton className="w-full h-4" />
                </div>
              </Card>
            ))}
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <DashboardHeader title="Achievements" />
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-4">
            <p className="text-sm text-destructive">
              Failed to load achievements: {error}
            </p>
            <button
              onClick={() => refetch()}
              className="mt-3 text-sm font-medium text-destructive hover:text-destructive/90"
            >
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full flex flex-col">
      <DashboardHeader title="Achievements" />
      <main className="flex-1 overflow-auto container mx-auto p-6">
        {achievements?.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
              <LucideIcons.Trophy className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium">No achievements yet</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Start using the app to unlock achievements!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements?.map((achievement) => (
              <Card
                key={achievement.id}
                className={`p-6 transition-all hover:shadow-md ${
                  achievement.unlocked
                    ? "border-primary/20 bg-gradient-to-br from-card to-primary/5"
                    : "border-border bg-muted/50 opacity-60"
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="relative">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        achievement.unlocked
                          ? "bg-primary/10 text-primary"
                          : "bg-muted text-muted-foreground"
                      }`}
                    >
                      {achievement.unlocked ? (
                        (() => {
                          const IconComponent = getIconComponent(
                            achievement.iconUrl
                          );
                          return <IconComponent className="w-6 h-6" />;
                        })()
                      ) : (
                        <LucideIcons.Lock className="w-6 h-6" />
                      )}
                    </div>
                  </div>
                  {achievement.unlocked && achievement.unlockedAt && (
                    <span className="text-xs text-muted-foreground font-medium bg-muted px-2.5 py-1 rounded-full">
                      {new Date(achievement.unlockedAt).toLocaleDateString(
                        "en-US",
                        {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </span>
                  )}
                </div>

                <div>
                  <h3
                    className={`font-semibold mb-1 ${
                      achievement.unlocked
                        ? "text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {achievement.name}
                  </h3>
                  <p
                    className={`text-sm line-clamp-2 ${
                      achievement.unlocked
                        ? "text-muted-foreground"
                        : "text-muted-foreground/60"
                    }`}
                  >
                    {achievement.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
