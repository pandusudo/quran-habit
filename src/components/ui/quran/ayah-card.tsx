"use client";

import { useState } from "react";
import { Plus, Edit, Play, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/use-api";
import { useAudio } from "@/contexts/audio-context";
import { AyahCardProps } from "@/interfaces/components/ui/quran/ayah-card-interfaces";

export function AyahCard({
  verseNumber,
  textUthmani,
  translation,
  juzNumber,
  ayahId,
  pageId,
  note,
  chapterName,
  onNoteUpdate,
  audio,
}: AyahCardProps) {
  const [showNoteInput, setShowNoteInput] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null);

  const { execute: saveNote } = useApi("/notes", { skip: true });
  const { playAudio, pauseAudio, isPlaying: isAudioPlaying } = useAudio();

  const audioId = `ayah-${ayahId}`;
  const isPlaying = isAudioPlaying(audioId);

  const handleAddNote = async () => {
    if (noteContent.trim()) {
      setIsSaving(true);
      try {
        if (isEditing && editingNoteId) {
          await saveNote({
            endpoint: `/notes/${editingNoteId}`,
            method: "PUT",
            body: {
              content: noteContent,
            },
          });
        } else {
          await saveNote({
            method: "POST",
            body: {
              surahName: chapterName,
              ayahNumber: verseNumber,
              content: noteContent,
              pageId: pageId,
              ayahId: ayahId,
            },
          });
        }

        setNoteContent("");
        setShowNoteInput(false);
        setIsEditing(false);
        setEditingNoteId(null);
        onNoteUpdate?.();
      } catch (error) {
        console.error("Error saving note:", error);
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && e.ctrlKey) {
      handleAddNote();
    }
  };

  const handleEditNote = (noteId: number, content: string) => {
    setIsEditing(true);
    setEditingNoteId(noteId);
    setNoteContent(content);
    setShowNoteInput(true);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingNoteId(null);
    setShowNoteInput(false);
    setNoteContent("");
  };

  const togglePlay = () => {
    if (!audio) return;

    if (isPlaying) {
      pauseAudio(audioId);
    } else {
      playAudio(audioId, audio.url);
    }
  };

  return (
    <div className="group border-b pb-4 last:border-b-0 relative">
      <div className="flex gap-4">
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary font-medium text-sm">
          {verseNumber}
        </div>
        <div className="flex-1">
          <p className="text-2xl leading-relaxed text-foreground text-right mb-2">
            {textUthmani}
          </p>
          <p className="text-sm text-right text-foreground/80">{translation}</p>
          <p className="text-xs text-right text-muted-foreground mb-3">
            Ayah {verseNumber} • Juz {juzNumber}
          </p>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2">
            {audio && (
              <Button
                size="sm"
                variant="ghost"
                onClick={togglePlay}
                className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 h-8 w-8 p-0"
                title={isPlaying ? "Pause" : "Play Recitation"}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4 text-primary" />
                ) : (
                  <Play className="w-4 h-4 text-primary" />
                )}
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                if (note) {
                  handleEditNote(note.id, note.content);
                } else {
                  setShowNoteInput(!showNoteInput);
                }
              }}
              className="h-8 w-8 p-0"
              title={note ? "Edit note" : "Add note"}
            >
              {note ? (
                <Edit className="w-4 h-4" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
            </Button>
          </div>

          {/* Note Input */}
          {showNoteInput && (
            <div className="mt-3 space-y-2">
              <textarea
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Add a note for this ayah (Ctrl+Enter to save)..."
                className="w-full p-2 text-sm border rounded-md bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                rows={3}
                disabled={isSaving}
              />
              <div className="flex gap-2 justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={handleCancelEdit}
                  disabled={isSaving}
                >
                  Cancel
                </Button>
                <Button
                  size="sm"
                  onClick={handleAddNote}
                  disabled={isSaving || !noteContent.trim()}
                >
                  {isSaving
                    ? "Saving..."
                    : isEditing
                    ? "Update Note"
                    : "Save Note"}
                </Button>
              </div>
            </div>
          )}

          {/* Existing Notes */}
          {note && !isEditing && (
            <div className="mt-3 space-y-2">
              <div key={note.id} className="p-3 rounded-md bg-muted/50 border">
                <p className="text-sm text-foreground">{note.content}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
