import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookOpen } from "lucide-react";

interface NoteCardProps {
  id: number;
  content: string;
  surahName: string;
  ayahNumber: number;
  pageId?: number;
  color?: string;
  createdAt?: string;
  onViewContext?: (pageId: number) => void;
}

export function NoteCard({
  id,
  content,
  surahName,
  ayahNumber,
  pageId,
  color,
  createdAt,
  onViewContext,
}: NoteCardProps) {
  const handleViewContext = () => {
    if (pageId && onViewContext) {
      onViewContext(pageId);
    }
  };

  return (
    <Card
      key={id}
      className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out"
      style={color ? { borderLeftColor: color, borderLeftWidth: "3px" } : {}}
    >
      <div className="p-5 space-y-4">
        {/* Header with Surah Info */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-primary" />
            </div>
            <div className="flex items-center gap-2 min-w-0">
              <span className="font-semibold text-foreground truncate">
                {surahName}
              </span>
              <span className="text-sm text-muted-foreground flex-shrink-0">
                Ayah {ayahNumber}
              </span>
            </div>
          </div>
          {createdAt && (
            <span className="text-xs text-muted-foreground flex-shrink-0 font-medium">
              {new Date(createdAt).toLocaleDateString()}
            </span>
          )}
        </div>

        {/* Note Content */}
        <div className="bg-muted/30 rounded-lg p-4 border border-border/50">
          <p className="text-foreground leading-relaxed text-sm">{content}</p>
        </div>

        {/* Footer */}
        {pageId && (
          <div className="pt-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleViewContext}
              className="h-8 text-xs text-muted-foreground hover:text-primary hover:bg-primary/5 transition-colors -ml-2"
            >
              <span className="flex items-center gap-1.5">
                View in context
                <span className="group-hover:translate-x-0.5 transition-transform">
                  →
                </span>
              </span>
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
