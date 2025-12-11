import { Card } from "@/components/ui/card";
import { SurahCardProps } from "@/interfaces/components/ui/quran/surah-card-interfaces";
import Link from "next/link";

export function SurahCard({
  number,
  name,
  englishName,
  numberOfAyahs,
  pageNumber,
}: SurahCardProps) {
  return (
    <Link href={`/dashboard/quran/${pageNumber}`}>
      <Card className="group relative overflow-hidden border-border bg-card hover:shadow-lg hover:scale-[1.01] transition-all duration-300 ease-out cursor-pointer">
        <div className="p-5">
          <div className="flex items-center justify-between gap-4">
            {/* Left Section: Number and Names */}
            <div className="flex items-center gap-3.5 min-w-0 flex-1">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20">
                <span className="text-primary font-bold text-lg">{number}</span>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-foreground text-base mb-1 truncate">
                  {englishName}
                </h3>
                <p className="text-sm text-muted-foreground font-medium truncate">
                  {name}
                </p>
              </div>
            </div>

            {/* Right Section: Ayah Count */}
            <div className="flex-shrink-0 bg-muted/30 px-3 py-2 rounded-lg border border-border/50">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                {numberOfAyahs} Ayahs
              </p>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
