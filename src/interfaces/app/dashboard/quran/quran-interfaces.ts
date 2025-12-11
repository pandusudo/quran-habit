export interface Translation {
  text: string;
}

export interface AudioSegment {
  url: string;
  segments: number[][];
}

export interface Ayah {
  id: number;
  verse_number: number;
  text_uthmani: string;
  juz_number: number;
  page_number: number;
  chapter_name_simple: string;
  chapter_id: number;
  translations: Translation[];
  audio?: AudioSegment;
}

export interface VerseResponse {
  verses: Ayah[];
  totalPages?: number;
}

export interface Note {
  id: number;
  content: string;
  ayahId: number;
  pageId: number;
  color?: string;
}

export interface BookmarkResponse {
  id: number;
  title: string;
  surahName: string;
  pageId: number;
  userId: number;
  createdAt: string;
}

export interface Surah {
  id: number;
  name_arabic: string;
  name_simple: string;
  verses_count: number;
  pages: number[];
}

export interface ChaptersResponse {
  chapters: Surah[];
}
