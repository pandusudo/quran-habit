"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { useApi } from "@/hooks/use-api";
import { Bookmark, Search, BookOpen } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { BookmarkCard } from "@/components/ui/bookmark/bookmark-card";

interface BookmarkData {
  id: number;
  pageId: number;
  surahName: string;
  title?: string;
  createdAt?: string;
  userId?: number;
}

export default function BookmarksPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const router = useRouter();

  const {
    data: bookmarksData,
    isLoading,
    error,
    refetch,
    execute: executeBookmarkApi,
  } = useApi<BookmarkData[]>("/bookmarks");

  const bookmarks =
    bookmarksData && Array.isArray(bookmarksData) ? bookmarksData : [];

  console.log(bookmarks);

  // Filter bookmarks based on search query
  const filteredBookmarks = bookmarks.filter(
    (bookmark) =>
      bookmark.surahName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bookmark.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      bookmark.pageId.toString().includes(searchQuery)
  );

  const handleDeleteBookmark = async (bookmarkId: number) => {
    if (deletingId) return;

    setDeletingId(bookmarkId);
    try {
      await executeBookmarkApi({
        endpoint: `/bookmarks/${bookmarkId}`,
        method: "DELETE",
      });
      await refetch();
    } catch (error) {
      console.error("Error deleting bookmark:", error);
    } finally {
      setDeletingId(null);
    }
  };

  const handleNavigateToPage = (pageId: number) => {
    router.push(`/dashboard/quran/${pageId}`);
  };

  if (isLoading) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <DashboardHeader title="My Bookmarks" />
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="space-y-6">
            {/* Search Skeleton */}
            <div className="flex gap-4">
              <Skeleton className="flex-1 h-10" />
              <Skeleton className="h-10 w-20" />
            </div>

            {/* Bookmarks Skeleton */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-5 w-8" />
                      <Skeleton className="h-8 w-8" />
                    </div>
                    <div className="space-y-2">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-20" />
                    </div>
                    <Skeleton className="h-9 w-full" />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <DashboardHeader title="My Bookmarks" />
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-4">
            <p className="text-sm text-destructive">
              Failed to load bookmarks: {error}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full flex flex-col">
      <DashboardHeader title="My Bookmarks">
        <div className="flex items-center text-sm text-muted-foreground">
          <Bookmark className="w-4 h-4 mr-1" />
          {bookmarks.length} {bookmarks.length === 1 ? "bookmark" : "bookmarks"}
        </div>
      </DashboardHeader>

      <main className="flex-1 overflow-auto container mx-auto p-6">
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search bookmarks by title, surah name, or page number..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            {searchQuery && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSearchQuery("")}
              >
                Clear
              </Button>
            )}
          </div>

          {/* Search Results Info */}
          {searchQuery && (
            <div className="text-sm text-muted-foreground">
              Found {filteredBookmarks.length} of {bookmarks.length} bookmarks
            </div>
          )}

          {/* Bookmarks Grid */}
          {filteredBookmarks.length === 0 ? (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                  <Bookmark className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">
                    {searchQuery ? "No bookmarks found" : "No bookmarks yet"}
                  </h3>
                  <p className="text-muted-foreground">
                    {searchQuery
                      ? "Try adjusting your search query"
                      : "Start bookmarking pages while reading the Quran to see them here"}
                  </p>
                </div>
                {!searchQuery && (
                  <Button
                    onClick={() => router.push("/dashboard/quran")}
                    className="mt-4"
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Start Reading
                  </Button>
                )}
              </div>
            </Card>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredBookmarks.map((bookmark) => (
                <BookmarkCard
                  key={bookmark.id}
                  id={bookmark.id}
                  pageId={bookmark.pageId}
                  surahName={bookmark.surahName}
                  title={bookmark.title}
                  createdAt={bookmark.createdAt}
                  onDelete={handleDeleteBookmark}
                  onNavigate={handleNavigateToPage}
                  isDeleting={deletingId === bookmark.id}
                />
              ))}
            </div>
          )}

          {/* Refresh Button */}
          <div className="flex justify-center pt-6">
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              disabled={isLoading}
            >
              Refresh Bookmarks
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
