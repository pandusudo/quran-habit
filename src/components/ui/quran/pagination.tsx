"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PaginationProps } from "@/interfaces/components/ui/quran/pagination-interfaces";

export function Pagination({
  currentPage,
  totalPages,
  onPreviousPage,
  onNextPage,
}: PaginationProps) {
  return (
    <div className="flex items-center justify-between mt-6">
      <Button
        variant="outline"
        onClick={onPreviousPage}
        disabled={currentPage === 1}
      >
        <ChevronLeft className="w-4 h-4 mr-1" />
        Previous
      </Button>

      <div className="text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Page <span className="font-semibold">{currentPage}</span> of{" "}
          <span className="font-semibold">{totalPages}</span>
        </p>
      </div>

      <Button
        variant="outline"
        onClick={onNextPage}
        disabled={currentPage === totalPages}
      >
        Next
        <ChevronRight className="w-4 h-4 ml-1" />
      </Button>
    </div>
  );
}
