import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen, Trash2, Calendar } from "lucide-react";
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
} from "@/components/ui/alert-dialog";

interface BookmarkCardProps {
  id: number;
  pageId: number;
  surahName: string;
  title?: string;
  createdAt?: string;
  onDelete?: (id: number) => void;
  onNavigate?: (pageId: number) => void;
  isDeleting?: boolean;
}

export function BookmarkCard({
  id,
  pageId,
  surahName,
  title,
  createdAt,
  onDelete,
  onNavigate,
  isDeleting = false,
}: BookmarkCardProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDeleteDialog(true);
  };

  const handleConfirmDelete = () => {
    if (onDelete && !isDeleting) {
      onDelete(id);
      setShowDeleteDialog(false);
    }
  };

  const handleNavigate = () => {
    if (onNavigate) {
      onNavigate(pageId);
    }
  };

  return (
    <>
      <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out">
        <div className="p-5 space-y-4">
          {/* Header with Page Number */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
                <span className="text-lg font-bold text-primary">{pageId}</span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-foreground text-base truncate">
                  {title || `Page ${pageId}`}
                </h3>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <BookOpen className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                  <span className="text-primary font-medium truncate">
                    {surahName}
                  </span>
                </div>
              </div>
            </div>

            {/* Delete Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDeleteClick}
              disabled={isDeleting}
              className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8 p-0 flex-shrink-0"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>

          {/* Created Date */}
          {createdAt && (
            <div className="bg-muted/30 rounded-lg px-3 py-2 border border-border/50">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Calendar className="w-3.5 h-3.5 flex-shrink-0" />
                <span className="font-medium">
                  Bookmarked on{" "}
                  {new Date(createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
            </div>
          )}

          {/* Action Button */}
          <Button
            onClick={handleNavigate}
            className="w-full hover:bg-primary/90 transition-colors"
            variant="default"
          >
            <BookOpen className="w-4 h-4 mr-2" />
            Read Page
          </Button>
        </div>
      </Card>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Bookmark</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the bookmark for "
              {title || `Page ${pageId}`}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
