"use client";

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DashboardHeader } from "@/components/ui/dashboard-header";
import { NoteCard } from "@/components/ui/note/note-card";
import { useApi } from "@/hooks/use-api";
import { FileText, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";

interface Note {
  id: number;
  content: string;
  surahName: string;
  ayahNumber: number;
  pageId?: number;
  color?: string;
  createdAt?: string;
}

export default function NotesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const {
    data: notesData,
    isLoading,
    error,
    refetch,
  } = useApi<Note[]>("/notes");
  console.log(isLoading);

  const notes = notesData || [];

  const handleViewContext = (pageId: number) => {
    router.push(`/dashboard/quran/${pageId}`);
  };

  // Filter notes based on search query
  const filteredNotes = notes.filter(
    (note) =>
      note.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.surahName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.ayahNumber.toString().includes(searchQuery)
  );

  if (isLoading) {
    return (
      <div className="flex-1 w-full flex flex-col">
        <DashboardHeader title="My Notes" />
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="space-y-6">
            {/* Search Skeleton */}
            <div className="flex gap-4">
              <Skeleton className="flex-1 h-10" />
              <Skeleton className="h-10 w-20" />
            </div>

            {/* Notes Skeleton */}
            <div className="grid gap-4">
              {[...Array(6)].map((_, i) => (
                <Card key={i} className="p-6">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-5 w-32" />
                      <Skeleton className="h-4 w-20" />
                    </div>
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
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
        <DashboardHeader title="My Notes" />
        <main className="flex-1 overflow-auto container mx-auto p-6">
          <div className="bg-destructive/10 border border-destructive/50 rounded-lg p-4">
            <p className="text-sm text-destructive">
              Failed to load notes: {error}
            </p>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex-1 w-full flex flex-col">
      <DashboardHeader title="My Notes">
        <div className="flex items-center text-sm text-muted-foreground">
          <FileText className="w-4 h-4 mr-1" />
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </div>
      </DashboardHeader>

      <main className="flex-1 overflow-auto container mx-auto p-6">
        <div className="space-y-6">
          {/* Search Bar */}
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search notes by content, surah name, or ayah number..."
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
              Found {filteredNotes.length} of {notes.length} notes
            </div>
          )}

          {/* Notes List */}
          {filteredNotes.length === 0 ? (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                  <FileText className="w-8 h-8 text-muted-foreground" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-medium">
                    {searchQuery ? "No notes found" : "No notes yet"}
                  </h3>
                  <p className="text-muted-foreground">
                    {searchQuery
                      ? "Try adjusting your search query"
                      : "Start reading the Quran and add notes to verses to see them here"}
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            <div className="grid gap-4">
              {filteredNotes.map((note) => (
                <NoteCard
                  key={note.id}
                  id={note.id}
                  content={note.content}
                  surahName={note.surahName}
                  ayahNumber={note.ayahNumber}
                  pageId={note.pageId}
                  color={note.color}
                  createdAt={note.createdAt}
                  onViewContext={handleViewContext}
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
              Refresh Notes
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
