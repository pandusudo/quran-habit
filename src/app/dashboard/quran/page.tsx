"use client";

import { useState } from "react";
import { SurahCard } from "@/components/ui/quran/surah-card";
import { QuranFilter } from "@/components/ui/quran/quran-filter";
import { QuranFilterOptions } from "@/interfaces/components/ui/quran/quran-filter-interfaces";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { useApi } from "@/hooks/use-api";
import {
  Surah,
  ChaptersResponse,
} from "@/interfaces/app/dashboard/quran/quran-interfaces";

export default function QuranPage() {
  const [filter, setFilter] = useState<QuranFilterOptions>({
    type: "surah",
    value: null,
    searchQuery: "",
  });

  const {
    data: chaptersData,
    isLoading,
    error,
  } = useApi<ChaptersResponse>("/chapters");
  const surahData = chaptersData?.chapters || [];

  const handleFilterChange = (newFilter: QuranFilterOptions) => {
    setFilter(newFilter);
  };

  const filteredSurahs = surahData.filter((surah: Surah) => {
    if (filter.searchQuery) {
      return (
        surah.name_simple
          .toLowerCase()
          .includes(filter.searchQuery.toLowerCase()) ||
        surah.name_simple.includes(filter.searchQuery) ||
        surah.id.toString().includes(filter.searchQuery)
      );
    }
    if (filter.value !== null && filter.type === "surah") {
      return surah.id === filter.value;
    }
    if (filter.value !== null && filter.type === "page") {
      return (
        filter.value >= surah.pages[0] &&
        filter.value <= surah.pages[surah.pages.length - 1]
      );
    }
    return true;
  });

  return (
    <div className="flex-1 w-full flex flex-col">
      <DashboardHeader title="Al-Quran" />

      <main className="flex-1 overflow-auto container mx-auto p-6">
        <div className="space-y-6">
          {/* Filter Component */}
          <QuranFilter onFilterChange={handleFilterChange} />

          {error && (
            <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-3">
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {isLoading ? (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {[...Array(10)].map((_, i) => (
                  <div key={i} className="rounded-lg border p-4">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                          <Skeleton className="h-6 w-32" />
                          <Skeleton className="h-5 w-24" />
                        </div>
                        <Skeleton className="h-10 w-10 rounded-full flex-shrink-0" />
                      </div>
                      <Skeleton className="h-4 w-20" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : filteredSurahs.length > 0 ? (
            <div className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                {filteredSurahs.map((surah: Surah) => (
                  <SurahCard
                    pageNumber={surah.pages[0]}
                    name={surah.name_arabic}
                    englishName={surah.name_simple}
                    number={surah.id}
                    numberOfAyahs={surah.verses_count}
                    key={`surah-${surah.id}`}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              No surahs found matching your search.
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
