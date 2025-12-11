"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Calendar,
  Sun,
  Target,
  BookOpen,
  Bookmark,
  Star,
  ChevronDown,
} from "lucide-react";
import { useApi } from "@/hooks/use-api";
import { DAYS } from "@/constants/misc";

const ICON_OPTIONS = [
  { name: "sun", icon: Sun },
  { name: "calendar", icon: Calendar },
  { name: "target", icon: Target },
  { name: "book", icon: BookOpen },
  { name: "bookmark", icon: Bookmark },
  { name: "star", icon: Star },
];

interface Surah {
  id: number;
  name_simple: string;
  name_arabic: string;
  verses_count: number;
  pages: number[];
}

interface CreatePlanDialogProps {
  editMode?: boolean;
  planId?: string;
  initialData?: {
    title?: string;
    icon?: string;
    filter?: string;
    amount?: number;
    frequency?: string;
    customDay?: number;
    chapterId?: number;
    chapterName?: string;
    chapterPages?: string;
  };
  trigger?: React.ReactNode;
  onCreatePlan?: (data: {
    title: string;
    selectedIcon: string;
    filterType: string;
    amount: string | undefined;
    frequency: string;
    selectedDay?: number;
    chapterId?: number;
    chapterName?: string;
    chapterPages?: string;
  }) => void;
  onUpdatePlan?: (planId: string, data: any) => void;
}

export function CreatePlanDialog({
  editMode = false,
  planId,
  initialData,
  trigger,
  onCreatePlan,
  onUpdatePlan,
}: CreatePlanDialogProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [title, setTitle] = useState(initialData?.title || "");
  const [selectedIcon, setSelectedIcon] = useState(
    initialData?.icon?.toLowerCase() || "sun"
  );
  const [filterType, setFilterType] = useState(
    initialData?.filter?.toLowerCase() || "page"
  );
  const [amount, setAmount] = useState(initialData?.amount?.toString() || "");
  const [frequency, setFrequency] = useState(
    initialData?.frequency === "CUSTOM_DAY"
      ? "custom"
      : initialData?.frequency?.toLowerCase() || "daily"
  );
  const [selectedDay, setSelectedDay] = useState<number | undefined>(
    initialData?.customDay
  );
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);

  const { data: surahs, isLoading: isSurahsLoading } = useApi<{
    chapters: Surah[];
  }>("/chapters");

  const handleCreatePlan = () => {
    const planData = {
      title,
      selectedIcon,
      filterType,
      amount: filterType === "surah" ? undefined : amount,
      frequency,
      ...(frequency === "custom" && { selectedDay }),
      ...(filterType === "surah" && {
        chapterId: selectedSurah?.id,
        chapterName: selectedSurah?.name_simple,
        chapterPages: JSON.stringify(selectedSurah?.pages),
      }),
    };

    console.log(planData);

    if (editMode && planId) {
      onUpdatePlan?.(planId, planData);
    } else {
      onCreatePlan?.(planData);
    }

    setIsDialogOpen(false);
    if (!editMode) {
      resetForm();
    }
  };

  const resetForm = () => {
    setTitle("");
    setSelectedIcon("sun");
    setFilterType("page");
    setAmount("");
    setFrequency("daily");
    setSelectedDay(undefined);
    setSelectedSurah(null);
  };

  return (
    <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline" size="sm">
            Create New Plan
          </Button>
        )}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {editMode ? "Edit Reading Plan" : "Create New Reading Plan"}
          </DialogTitle>
          <DialogDescription>
            {editMode
              ? "Update your reading plan with new preferences."
              : "Set up a new reading plan with your preferred reading frequency and goals."}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {/* Title and Icon Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Plan Title</label>
            <div className="flex gap-2 items-end">
              {/* Icon Dropdown */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="flex-shrink-0 px-3">
                    {(() => {
                      const selectedOption = ICON_OPTIONS.find(
                        (opt) => opt.name === selectedIcon
                      );
                      if (selectedOption) {
                        const IconComponent = selectedOption.icon;
                        return <IconComponent className="w-4 h-4" />;
                      }
                      return null;
                    })()}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {ICON_OPTIONS.map((option) => {
                    const IconComponent = option.icon;
                    return (
                      <DropdownMenuItem
                        key={option.name}
                        onClick={() => setSelectedIcon(option.name)}
                        className="flex items-center gap-2 cursor-pointer"
                      >
                        <IconComponent className="w-4 h-4" />
                        <span>
                          {option.name.charAt(0).toUpperCase() +
                            option.name.slice(1)}
                        </span>
                      </DropdownMenuItem>
                    );
                  })}
                </DropdownMenuContent>
              </DropdownMenu>
              {/* Title Input */}
              <Input
                type="text"
                placeholder="e.g., Fajr Reading, Friday Special"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1"
              />
            </div>
          </div>

          {/* Filter Type Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Count Based On</label>
            <div className="grid grid-cols-4 gap-2">
              {["page", "ayah", "juz", "surah"].map((option) => (
                <button
                  key={option}
                  onClick={() => setFilterType(option)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    filterType === option
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Amount Input or Surah Selection */}
          {filterType === "surah" ? (
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Surah</label>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between"
                    disabled={isSurahsLoading}
                  >
                    {selectedSurah ? (
                      <span className="flex items-center gap-2">
                        <span>{selectedSurah.id}.</span>
                        <span>{selectedSurah.name_simple}</span>
                        <span className="text-muted-foreground">
                          ({selectedSurah.name_arabic})
                        </span>
                      </span>
                    ) : (
                      <span>
                        {isSurahsLoading
                          ? "Loading surahs..."
                          : "Select a surah"}
                      </span>
                    )}
                    <ChevronDown className="h-4 w-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-full max-h-[300px] overflow-y-auto">
                  {surahs?.chapters?.map((surah) => (
                    <DropdownMenuItem
                      key={surah.id}
                      onClick={() => setSelectedSurah(surah)}
                      className="flex items-center gap-2 w-md cursor-pointer"
                    >
                      <span className="font-medium">{surah.id}.</span>
                      <span>{surah.name_simple}</span>
                      <span className="text-muted-foreground">
                        ({surah.name_arabic})
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Amount of{" "}
                {filterType.charAt(0).toUpperCase() + filterType.slice(1)}s
              </label>
              <Input
                type="number"
                placeholder={`Enter number of ${filterType}s`}
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                min="1"
              />
            </div>
          )}

          {/* Frequency Selection */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Frequency</label>
            <div className="grid grid-cols-3 gap-2">
              {["daily", "weekly", "monthly"].map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    setFrequency(option);
                    setSelectedDay(undefined);
                  }}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    frequency === option
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  }`}
                >
                  {option.charAt(0).toUpperCase() + option.slice(1)}
                </button>
              ))}
            </div>
            <button
              onClick={() => setFrequency("custom")}
              className={`w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                frequency === "custom"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              Custom Day
            </button>
          </div>

          {/* Custom Day Selection */}
          {frequency === "custom" && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Select Day</label>
              <div className="grid grid-cols-4 gap-2">
                {DAYS.map((day, index) => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(index + 1)}
                    className={`px-2 py-2 rounded-md text-xs font-medium transition-colors ${
                      selectedDay === index + 1
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={handleCreatePlan}
            disabled={
              !title ||
              (filterType === "surah" ? !selectedSurah : !amount) ||
              (frequency === "custom" && !selectedDay)
            }
          >
            {editMode ? "Update Plan" : "Create Plan"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
