"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Search, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { QuranFilterProps } from "@/interfaces/components/ui/quran/quran-filter-interfaces";

const surahList = [
  { number: 1, name: "Al-Fatiha", arabicName: "الفاتحة", ayahs: 7 },
  { number: 2, name: "Al-Baqarah", arabicName: "البقرة", ayahs: 286 },
  { number: 3, name: "Ali 'Imran", arabicName: "آل عمران", ayahs: 200 },
  { number: 4, name: "An-Nisa", arabicName: "النساء", ayahs: 176 },
  { number: 5, name: "Al-Ma'idah", arabicName: "المائدة", ayahs: 120 },
  { number: 6, name: "Al-An'am", arabicName: "الأنعام", ayahs: 165 },
  { number: 7, name: "Al-A'raf", arabicName: "الأعراف", ayahs: 206 },
  { number: 8, name: "Al-Anfal", arabicName: "الأنفال", ayahs: 75 },
  { number: 9, name: "At-Tawbah", arabicName: "التوبة", ayahs: 129 },
  { number: 10, name: "Yunus", arabicName: "يونس", ayahs: 109 },
  { number: 11, name: "Hud", arabicName: "هود", ayahs: 123 },
  { number: 12, name: "Yusuf", arabicName: "يوسف", ayahs: 111 },
  { number: 13, name: "Ar-Ra'd", arabicName: "الرعد", ayahs: 43 },
  { number: 14, name: "Ibrahim", arabicName: "ابراهيم", ayahs: 52 },
  { number: 15, name: "Al-Hijr", arabicName: "الحجر", ayahs: 99 },
  { number: 16, name: "An-Nahl", arabicName: "النحل", ayahs: 128 },
  { number: 17, name: "Al-Isra", arabicName: "الإسراء", ayahs: 111 },
  { number: 18, name: "Al-Kahf", arabicName: "الكهف", ayahs: 110 },
  { number: 19, name: "Maryam", arabicName: "مريم", ayahs: 98 },
  { number: 20, name: "Taha", arabicName: "طه", ayahs: 135 },
];

export function QuranFilter({ onFilterChange }: QuranFilterProps) {
  const [filterType, setFilterType] = useState<"surah" | "page">("surah");
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedValue, setSelectedValue] = useState<number | null>(null);

  const handleFilterTypeChange = (type: "surah" | "page") => {
    setFilterType(type);
    setSelectedValue(null);
    setSearchQuery("");
    setShowDropdown(false);
    onFilterChange({ type, value: null, searchQuery: "" });
  };

  const handleSelectValue = (value: number) => {
    setSelectedValue(value);
    setShowDropdown(false);
    onFilterChange({ type: filterType, value, searchQuery });
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    onFilterChange({
      type: filterType,
      value: selectedValue,
      searchQuery: query,
    });
  };

  const filteredSurahs = surahList.filter(
    (surah) =>
      surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      surah.arabicName.includes(searchQuery) ||
      surah.number.toString().includes(searchQuery)
  );

  const getDisplayText = () => {
    if (selectedValue === null) {
      return `Select ${filterType === "surah" ? "Surah" : "Page"}`;
    }

    if (filterType === "surah") {
      const surah = surahList.find((s) => s.number === selectedValue);
      return surah ? `${surah.number}. ${surah.name}` : "Select Surah";
    }

    return `Page ${selectedValue}`;
  };

  return (
    <Card className="p-4">
      <div className="space-y-4">
        {/* Filter Type Tabs */}
        <div className="flex gap-2">
          <Button
            variant={filterType === "surah" ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterTypeChange("surah")}
            className={
              filterType === "surah" ? "bg-primary hover:bg-primary/90" : ""
            }
          >
            Surah
          </Button>
          <Button
            variant={filterType === "page" ? "default" : "outline"}
            size="sm"
            onClick={() => handleFilterTypeChange("page")}
            className={
              filterType === "page" ? "bg-primary hover:bg-primary/90" : ""
            }
          >
            Page
          </Button>
        </div>

        {/* Search Input (only for Surah) */}
        {filterType === "surah" && (
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search surah by name or number..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-9"
            />
          </div>
        )}

        {/* Dropdown Selector */}
        <div className="relative">
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <span>{getDisplayText()}</span>
            <ChevronDown className="h-4 w-4" />
          </Button>

          {showDropdown && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-card border rounded-md shadow-lg max-h-[300px] overflow-y-auto z-10">
              {filterType === "surah" ? (
                <div className="p-2">
                  {filteredSurahs.length > 0 ? (
                    filteredSurahs.map((surah) => (
                      <button
                        key={surah.number}
                        onClick={() => handleSelectValue(surah.number)}
                        className="w-full text-left px-3 py-2 hover:bg-accent rounded-md flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary font-medium text-sm">
                            {surah.number}
                          </div>
                          <div>
                            <div className="font-medium text-sm">
                              {surah.name}
                            </div>
                            <div className="text-xs text-muted-foreground">
                              {surah.ayahs} ayahs
                            </div>
                          </div>
                        </div>
                        <div className="text-lg text-muted-foreground">
                          {surah.arabicName}
                        </div>
                      </button>
                    ))
                  ) : (
                    <div className="px-3 py-4 text-center text-sm text-muted-foreground">
                      No surahs found
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-2 grid grid-cols-5 gap-2">
                  {Array.from({ length: 604 }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => handleSelectValue(page)}
                      className="p-2 hover:bg-accent rounded-md text-center text-sm"
                    >
                      {page}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Clear Filter Button */}
        {selectedValue !== null && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setSelectedValue(null);
              setSearchQuery("");
              onFilterChange({
                type: filterType,
                value: null,
                searchQuery: "",
              });
            }}
            className="w-full"
          >
            Clear Filter
          </Button>
        )}
      </div>
    </Card>
  );
}
