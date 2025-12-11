import { LucideIcon } from "lucide-react";
import { Button } from "../button";
import { Card } from "../card";
import { Progress } from "../progress";
import {
  BookOpen,
  CheckCircle2,
  Sun,
  Calendar,
  Target,
  Bookmark,
  Star,
  Trash2,
} from "lucide-react";
import { DAYS } from "@/constants/misc";
import { CreatePlanDialog } from "./create-plan-dialog";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../alert-dialog";

interface ReadingPlanCardProps {
  id?: string;
  title: string;
  icon: string;
  filter: string;
  amount: number;
  frequency: string;
  customDay?: number;
  currentProgress?: number;
  isDone?: boolean;
  chapterName?: string;
  chapterId?: number;
  chapterPages?: string;
  onUpdate?: (planId: string, data: any) => void;
  onDelete?: (id: string) => void;
}

export function ReadingPlanCard({
  id,
  title,
  icon,
  filter,
  amount,
  frequency,
  customDay,
  chapterName,
  chapterId,
  chapterPages,
  currentProgress = 0,
  isDone = false,
  onUpdate,
  onDelete,
}: ReadingPlanCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const iconMap: { [key: string]: LucideIcon } = {
    sun: Sun,
    calendar: Calendar,
    target: Target,
    book: BookOpen,
    bookmark: Bookmark,
    star: Star,
  };

  const getIconComponent = () => {
    const lowerIcon = icon.toLowerCase();
    return iconMap[lowerIcon] || BookOpen;
  };

  const getFilterLabel = () => {
    switch (filter.toUpperCase()) {
      case "SURAH":
        return `Surah ${chapterName || ""}`;
      case "JUZ":
        return `${amount} Juz${amount > 1 ? "" : ""}`;
      case "AYAH":
        return `${amount} Ayah${amount > 1 ? "s" : ""}`;
      case "PAGE":
        return `${amount} Page${amount > 1 ? "s" : ""}`;
      default:
        return `${amount} ${filter}`;
    }
  };

  const getFrequencyLabel = () => {
    switch (frequency.toUpperCase()) {
      case "DAILY":
        return "Daily";
      case "WEEKLY":
        return "Weekly";
      case "MONTHLY":
        return "Monthly";
      case "CUSTOM_DAY":
        return `Every ${DAYS[(customDay || 1) - 1] || ""}`;
      default:
        return frequency;
    }
  };

  const handleDelete = () => {
    if (id && onDelete) {
      onDelete(id);
      setShowDeleteDialog(false);
    }
  };

  return (
    <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out flex flex-col h-full">
      <div className="p-5 flex flex-col h-full">
        {/* Header Section */}
        <div className="flex items-start justify-between mb-5 gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            {(() => {
              const IconComponent = getIconComponent();
              return (
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <IconComponent className="w-6 h-6 text-primary" />
                </div>
              );
            })()}
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-foreground text-base truncate">
                {title}
              </h3>
              <p className="text-sm text-muted-foreground font-medium">
                {getFrequencyLabel()}
              </p>
            </div>
          </div>
          {isDone && (
            <div className="flex items-center gap-2.5 flex-shrink-0 bg-primary/10 px-3 py-2 rounded-lg border border-primary/20">
              <CheckCircle2 className="text-primary h-5 w-5 flex-shrink-0" />
              <p className="text-sm font-semibold text-primary whitespace-nowrap">
                Completed
              </p>
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="space-y-4 flex-1 flex flex-col">
          {/* Reading Info */}
          <div className="bg-muted/30 rounded-lg p-3.5 border border-border/50">
            <div className="flex items-center gap-2.5">
              <BookOpen className="w-4 h-4 text-primary flex-shrink-0" />
              <span className="text-sm font-medium text-foreground">
                {getFilterLabel()}
              </span>
            </div>
          </div>

          {/* Progress Section */}
          <div className="bg-muted/20 rounded-lg p-3.5 border border-border/50">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                  Progress
                </span>
                <span className="text-sm font-bold text-foreground">
                  {currentProgress}%
                </span>
              </div>
              <Progress value={currentProgress} className="h-2" />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2 mt-auto pt-2">
            <CreatePlanDialog
              editMode
              planId={id}
              initialData={{
                title,
                icon,
                filter,
                amount,
                frequency,
                customDay,
                chapterId,
                chapterName,
                chapterPages,
              }}
              trigger={
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 hover:bg-primary/5 hover:text-primary hover:border-primary/30 transition-colors"
                >
                  Edit Plan
                </Button>
              }
              onUpdatePlan={onUpdate}
            />
            <Button
              variant="destructive"
              size="sm"
              className="flex-1 hover:bg-destructive/90 transition-colors"
              onClick={() => setShowDeleteDialog(true)}
            >
              <Trash2 className="w-4 h-4 mr-1.5" />
              Delete
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Reading Plan</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{title}"? This action cannot be
              undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}
