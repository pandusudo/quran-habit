export interface Note {
  id: number;
  content: string;
  ayahId: number;
  pageId: number;
  color?: string;
}

export interface AudioData {
  url: string;
  segments: number[][];
}

export interface AyahCardProps {
  verseNumber: number;
  textUthmani: string;
  translation: string;
  juzNumber: number;
  ayahId: number;
  pageId: number;
  note?: Note;
  chapterName: string;
  onNoteUpdate?: () => void;
  audio?: AudioData;
}
