"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ReadingPlanCard } from "@/components/ui/reading-plan/reading-plan-card";
import { AddPlanCard } from "@/components/ui/reading-plan/add-plan-card";
import { CreatePlanDialog } from "@/components/ui/reading-plan/create-plan-dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { useApi } from "@/hooks/use-api";
import { toTitleCase } from "@/lib/utils";

export default function ReadingPlanPage() {
  const { data, isLoading, error, execute, refetch } =
    useApi<any>("/reading-plans");

  const handleCreatePlan = async (formData: {
    title: string;
    selectedIcon: string;
    filterType: string;
    amount?: string | undefined;
    frequency: string;
    selectedDay?: number;
    chapterId?: number;
    chapterName?: string;
    chapterPages?: string;
  }) => {
    const payload = {
      title: formData.title,
      icon: formData.selectedIcon,
      filter: formData.filterType.toUpperCase(),
      amount: formData.amount ? parseInt(formData.amount, 10) : undefined,
      frequency:
        formData.frequency === "custom"
          ? "CUSTOM_DAY"
          : formData.frequency.toUpperCase(),
      customDay: formData.selectedDay,
      chapterId: formData.chapterId,
      chapterName: formData.chapterName,
      chapterPages: formData.chapterPages,
    };

    try {
      const result = await execute({
        endpoint: "/reading-plans",
        method: "POST",
        body: payload,
      });

      if (result) {
        console.log("Plan created successfully:", result);
        refetch();
      }
    } catch (err) {
      console.error("Error creating plan:", err);
    }
  };

  const handleUpdatePlan = async (planId: string, formData: any) => {
    const payload = {
      title: formData.title,
      icon: formData.selectedIcon,
      filter: formData.filterType.toUpperCase(),
      amount: formData.amount ? parseInt(formData.amount, 10) : undefined,
      frequency:
        formData.frequency === "custom"
          ? "CUSTOM_DAY"
          : formData.frequency.toUpperCase(),
      customDay: formData.selectedDay,
      chapterId: formData.chapterId,
      chapterName: formData.chapterName,
      chapterPages: formData.chapterPages,
    };

    try {
      const result = await execute({
        endpoint: `/reading-plans/${planId}`,
        method: "PUT",
        body: payload,
      });

      if (result) {
        console.log("Plan updated successfully:", result);
        refetch();
      }
    } catch (err) {
      console.error("Error updating plan:", err);
    }
  };

  const handleDeletePlan = async (planId: string) => {
    try {
      const result = await execute({
        endpoint: `/reading-plans/${planId}`,
        method: "DELETE",
      });

      refetch();
    } catch (err) {
      console.error("Error deleting plan:", err);
    }
  };

  const filterPlansByFrequency = (frequency: string) => {
    if (!Array.isArray(data)) return [];
    return data.filter(
      (plan: any) => plan.frequency.toUpperCase() === frequency.toUpperCase()
    );
  };

  const renderPlans = (frequency: string) => {
    const plans = filterPlansByFrequency(frequency);

    if (isLoading) {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((i) => (
            <div key={i} className="space-y-3 p-6 border rounded-lg">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <Skeleton className="h-6 w-32" />
                </div>
                <Skeleton className="h-5 w-16" />
              </div>
              <Skeleton className="h-2 w-full" />
              <div className="flex justify-between items-center">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (plans.length === 0) {
      return (
        <div className="grid gap-4 md:grid-cols-2">
          <AddPlanCard
            onCreatePlan={handleCreatePlan}
            label={`Add New ${toTitleCase(frequency)} Plan`}
            frequency={frequency}
          />
        </div>
      );
    }

    return (
      <div className="grid gap-4 md:grid-cols-2">
        {plans.map((plan: any) => (
          <ReadingPlanCard
            key={plan.id}
            id={plan.id}
            title={plan.title}
            icon={plan.icon}
            filter={plan.filter}
            amount={plan.amount}
            frequency={plan.frequency}
            customDay={plan.customDay}
            currentProgress={plan.progress}
            isDone={plan.completed}
            chapterName={plan.chapterName}
            chapterId={plan.chapterId}
            chapterPages={plan.chapterPages}
            onUpdate={handleUpdatePlan}
            onDelete={handleDeletePlan}
          />
        ))}
        <AddPlanCard
          onCreatePlan={handleCreatePlan}
          label={`Add New ${toTitleCase(frequency)} Plan`}
          frequency={frequency}
        />
      </div>
    );
  };

  return (
    <div className="flex-1 w-full flex flex-col">
      <DashboardHeader title="Reading Plan">
        <CreatePlanDialog onCreatePlan={handleCreatePlan} />
      </DashboardHeader>

      <main className="flex-1 overflow-auto container mx-auto p-6 space-y-6">
        <Tabs defaultValue="daily" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-4">
            <TabsTrigger value="daily">Daily Plans</TabsTrigger>
            <TabsTrigger value="weekly">Weekly Plans</TabsTrigger>
            <TabsTrigger value="monthly">Monthly Plans</TabsTrigger>
            <TabsTrigger value="custom">Custom Day</TabsTrigger>
          </TabsList>

          <TabsContent value="daily" className="space-y-6">
            {renderPlans("DAILY")}
          </TabsContent>

          <TabsContent value="weekly" className="space-y-6">
            {renderPlans("WEEKLY")}
          </TabsContent>

          <TabsContent value="monthly" className="space-y-6">
            {renderPlans("MONTHLY")}
          </TabsContent>

          <TabsContent value="custom" className="space-y-6">
            {renderPlans("CUSTOM_DAY")}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
