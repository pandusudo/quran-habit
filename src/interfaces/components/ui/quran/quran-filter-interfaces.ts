export interface QuranFilterProps {
  onFilterChange: (filter: QuranFilterOptions) => void;
}

export interface QuranFilterOptions {
  type: "surah" | "page";
  value: number | null;
  searchQuery?: string;
}
