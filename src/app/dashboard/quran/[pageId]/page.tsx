"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronLeft, Bookmark } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { AyahCard } from "@/components/ui/quran/ayah-card";
import { Pagination } from "@/components/ui/quran/pagination";
import { AudioProvider } from "@/contexts/audio-context";
import { useApi } from "@/hooks/use-api";
import { useState, useEffect } from "react";
import {
  Ayah,
  VerseResponse,
  Note,
  BookmarkResponse,
} from "@/interfaces/app/dashboard/quran/quran-interfaces";

export default function SurahPage() {
  const params = useParams();
  const router = useRouter();
  const pageId = params.pageId as string;
  const [isBookmarkLoading, setIsBookmarkLoading] = useState(false);

  const {
    data: versesData,
    isLoading,
    error,
  } = useApi<VerseResponse>(`/verses/page/${pageId}`);
  const pageAyahs = versesData?.verses || [];
  const totalPages = 604;

  const { data: notesData, refetch: refetchNotes } = useApi<Note[]>(
    `/notes/page/${pageId}`
  );

  const {
    data: bookmarkData,
    refetch: refetchBookmarks,
    execute: executeBookmarkApi,
  } = useApi<BookmarkResponse>(`/bookmarks/page/${pageId}`);

  const { execute: executeHistoryApi } = useApi("/history", {
    skip: true,
    initialLoading: false,
  });

  const getNoteByAyahId = (ayahId: number) => {
    console.log(notesData);
    return notesData?.find((note) => note.ayahId === ayahId) || undefined;
  };

  useEffect(() => {
    if (!isLoading && pageAyahs.length > 0) {
      const recordHistory = async () => {
        try {
          const firstAyah = pageAyahs[0];

          await executeHistoryApi({
            method: "POST",
            body: {
              pageId: parseInt(pageId),
              surahId: firstAyah.chapter_id,
              ayahNumber: pageAyahs.length,
              surahName: firstAyah.chapter_name_simple,
              juzNumber: firstAyah.juz_number,
            },
          });
        } catch (error) {
          console.error("Error recording reading history:", error);
        }
      };

      recordHistory();
    }
  }, [pageId, isLoading, pageAyahs]);

  const isBookmarked = !!bookmarkData;
  const currentBookmark = bookmarkData;

  const handleBookmarkToggle = async () => {
    if (isBookmarkLoading) return;

    setIsBookmarkLoading(true);
    try {
      if (isBookmarked && currentBookmark) {
        // Delete bookmark
        await executeBookmarkApi({
          endpoint: `/bookmarks/${currentBookmark.id}`,
          method: "DELETE",
        });
      } else {
        // Create bookmark
        const firstSurahOnPage = pageAyahs[0];
        if (firstSurahOnPage) {
          await executeBookmarkApi({
            endpoint: "/bookmarks",
            method: "POST",
            body: {
              title: `Page ${pageId}`,
              surahName: firstSurahOnPage.chapter_name_simple,
              pageId: parseInt(pageId),
            },
          });
        }
      }
      await refetchBookmarks();
    } catch (error) {
      console.error("Error toggling bookmark:", error);
    } finally {
      setIsBookmarkLoading(false);
    }
  };

  const handlePreviousPage = () => {
    const previousPage = parseInt(pageId) - 1;
    if (previousPage > 0) {
      router.push(`/dashboard/quran/${previousPage}`);
    }
  };

  const handleNextPage = () => {
    const nextPage = parseInt(pageId) + 1;
    if (nextPage <= totalPages) {
      router.push(`/dashboard/quran/${nextPage}`);
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <div className="sticky top-0 z-10 h-[60px] border-b flex items-center px-6 bg-background">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard/quran")}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>

          <div className="ml-auto">
            <Button variant="ghost" size="sm" disabled>
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="space-y-6">
            {/* Surah Card Skeleton */}
            <Card className="p-6 bg-gradient-to-r from-primary/5 to-primary/5 mb-4">
              <div className="flex items-center justify-between">
                <Skeleton className="h-6 w-32" />
                <Skeleton className="h-5 w-20" />
              </div>
            </Card>

            {/* Ayahs Skeleton */}
            <Card className="p-8">
              <div className="space-y-6">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="border-b pb-4 last:border-b-0">
                    <div className="flex gap-4">
                      <Skeleton className="h-8 w-8 rounded-full flex-shrink-0" />
                      <div className="flex-1 space-y-3">
                        <Skeleton className="h-6 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-1/3" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </main>
      </div>
    );
  }

  if (error || !pageAyahs.length) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <div className="sticky top-0 z-10 h-[60px] border-b flex items-center px-6 bg-background">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard/quran")}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>

          <div className="ml-auto">
            <Button variant="ghost" size="sm" disabled>
              <Bookmark className="w-4 h-4" />
            </Button>
          </div>
        </div>
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-3">
            <p className="text-sm text-destructive">
              {error || "No verses found for this page"}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <AudioProvider>
      <div className="flex-1 w-full flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-10 h-[60px] border-b flex items-center px-6 bg-background">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push("/dashboard/quran")}
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>

          <div className="ml-auto">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBookmarkToggle}
              disabled={isBookmarkLoading}
              className={
                isBookmarked ? "text-yellow-600 hover:text-yellow-700" : ""
              }
            >
              <Bookmark
                className={`w-4 h-4 ${isBookmarked ? "fill-current" : ""}`}
              />
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="space-y-6">
            {/* Verses Card */}
            <div className="space-y-6">
              {pageAyahs.length > 0 ? (
                (() => {
                  const groupedAyahs: { [key: string]: Ayah[] } = {};
                  pageAyahs.forEach((ayah) => {
                    if (!groupedAyahs[ayah.chapter_name_simple]) {
                      groupedAyahs[ayah.chapter_name_simple] = [];
                    }
                    groupedAyahs[ayah.chapter_name_simple].push(ayah);
                  });

                  return Object.entries(groupedAyahs).map(
                    ([chapterName, ayahs]) => (
                      <div key={chapterName}>
                        {/* Surah Card */}
                        <Card className="p-6 bg-gradient-to-r from-primary/5 to-primary/5 mb-4">
                          <div className="flex items-center justify-between">
                            <h2 className="font-semibold text-lg text-foreground">
                              {chapterName}
                            </h2>
                            <p className="text-sm text-primary font-medium">
                              {ayahs.length} verses
                            </p>
                          </div>
                        </Card>

                        {/* Ayahs for this Surah */}
                        <Card className="p-8">
                          <div className="space-y-6">
                            {ayahs.map((ayah) => (
                              <AyahCard
                                key={ayah.id}
                                ayahId={ayah.id}
                                pageId={parseInt(pageId)}
                                verseNumber={ayah.verse_number}
                                textUthmani={ayah.text_uthmani}
                                translation={ayah.translations[0].text}
                                juzNumber={ayah.juz_number}
                                chapterName={ayah.chapter_name_simple}
                                note={getNoteByAyahId(ayah.id)}
                                onNoteUpdate={() => refetchNotes()}
                                audio={ayah.audio}
                              />
                            ))}
                          </div>
                        </Card>
                      </div>
                    )
                  );
                })()
              ) : (
                <Card className="p-8">
                  <div className="text-center py-12 text-muted-foreground">
                    No ayahs found for this page.
                  </div>
                </Card>
              )}
            </div>

            {/* Pagination Controls */}
            <Pagination
              currentPage={parseInt(pageId)}
              totalPages={totalPages}
              onPreviousPage={handlePreviousPage}
              onNextPage={handleNextPage}
            />
          </div>
        </main>
      </div>
    </AudioProvider>
  );
}
