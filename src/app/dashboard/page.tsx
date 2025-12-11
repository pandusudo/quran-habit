"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { IconWrapper } from "@/components/ui/icon-wrapper";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";
import { useApi } from "@/hooks/use-api";
import { BookOpen, Flame, Target, Trophy, AlertCircle } from "lucide-react";
import Link from "next/link";

interface LatestRead {
  pageId: number;
  surahId: number;
  surahName: string;
}

interface ReadingPlan {
  id: string;
  userId: string;
  title: string;
  icon: string;
  filter: string;
  frequency: string;
  amount: number;
  customDay: string | null;
  chapterId: number;
  chapterName: string;
  chapterPages: string;
}

interface DashboardData {
  streak: number;
  totalPagesRead: number;
  totalChaptersRead: number;
  totalAyahsRead: number;
  haveReadToday?: boolean;
  latestRead?: LatestRead;
  todaysReadingPlans?: ReadingPlan[];
}

export default function DashboardPage() {
  const { data: dashboardData, isLoading } =
    useApi<DashboardData>("/dashboards");

  return (
    <div className="flex-1 w-full flex flex-col">
      <DashboardHeader title="Dashboard" />

      <main className="flex-1 overflow-auto container mx-auto p-6 space-y-6">
        {/* Today's Overview */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            <>
              {[...Array(4)].map((_, i) => (
                <Card key={i} className="p-5">
                  <div className="flex items-center gap-4">
                    <Skeleton className="w-14 h-14 rounded-xl flex-shrink-0" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-3 w-24" />
                      <Skeleton className="h-7 w-16" />
                    </div>
                  </div>
                </Card>
              ))}
            </>
          ) : (
            <>
              <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out">
                <div className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                      <BookOpen className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                        Total Pages
                      </p>
                      <h3 className="text-3xl font-bold text-foreground">
                        {dashboardData?.totalPagesRead || 0}
                      </h3>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out">
                <div className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Flame className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                        Current Streak
                      </p>
                      <div className="flex items-center gap-2">
                        <h3 className="text-3xl font-bold text-foreground">
                          {dashboardData?.streak || 0}
                        </h3>
                        {dashboardData?.haveReadToday === false && (
                          <Tooltip>
                            <TooltipTrigger>
                              <AlertCircle className="w-5 h-5 text-accent-foreground" />
                            </TooltipTrigger>
                            <TooltipContent>
                              You haven't read today
                            </TooltipContent>
                          </Tooltip>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out">
                <div className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Target className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                        Total Chapters
                      </p>
                      <h3 className="text-3xl font-bold text-foreground">
                        {dashboardData?.totalChaptersRead || 0}
                      </h3>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out">
                <div className="p-5">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                      <Trophy className="w-7 h-7 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                        Total Ayahs
                      </p>
                      <h3 className="text-3xl font-bold text-foreground">
                        {dashboardData?.totalAyahsRead || 0}
                      </h3>
                    </div>
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>

        {/* Continue Reading */}
        {dashboardData?.latestRead && (
          <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 ease-out">
            <div className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-5">
                Continue Reading
              </h2>
              <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0 flex-1">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-foreground text-base mb-1 truncate">
                        Surah {dashboardData.latestRead.surahName}
                      </h3>
                      <p className="text-sm text-muted-foreground font-medium">
                        Last read: Page {dashboardData.latestRead.pageId}
                      </p>
                    </div>
                  </div>
                  <Link
                    href={`/dashboard/quran/${dashboardData.latestRead.pageId}`}
                  >
                    <Button className="hover:bg-primary/90 transition-colors flex-shrink-0">
                      Continue
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Today's Reading Plans */}
        {dashboardData?.todaysReadingPlans &&
          dashboardData.todaysReadingPlans.length > 0 && (
            <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg transition-all duration-300 ease-out">
              <div className="p-6">
                <h2 className="text-xl font-bold text-foreground mb-5">
                  Today's Reading Plans
                </h2>
                <div className="space-y-3">
                  {dashboardData.todaysReadingPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="bg-muted/30 rounded-lg p-4 border border-border/50 hover:bg-muted/40 transition-colors"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center border border-primary/20">
                          <Target className="w-5 h-5 text-primary" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-foreground text-base mb-1 truncate">
                            {plan.title}
                          </h3>
                          <p className="text-sm text-muted-foreground font-medium truncate">
                            {plan.chapterName} • {plan.amount}{" "}
                            {plan.filter.toLowerCase()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}
      </main>
    </div>
  );
}
