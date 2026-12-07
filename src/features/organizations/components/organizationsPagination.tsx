
import { ChevronLeft, ChevronRight } from "lucide-react";

interface OrganizationsPaginationProps {
  page: number;
  totalPages: number;
  totalCount: number;
  pageSize: number;
  loading: boolean;
  onPageChange: (page: number) => void;
}

export default function OrganizationsPagination({
  page,
  totalPages,
  totalCount,
  pageSize,
  loading,
  onPageChange,
}: OrganizationsPaginationProps) {
  const firstItem =
    totalCount === 0 ? 0 : (page - 1) * pageSize + 1;

  const lastItem = Math.min(page * pageSize, totalCount);

  return (
    <div className="flex flex-col gap-3 border-t border-border px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-[11px] text-muted">
        نمایش{" "}
        <span className="font-bold text-foreground">
          {firstItem.toLocaleString("fa-IR")}
        </span>{" "}
        تا{" "}
        <span className="font-bold text-foreground">
          {lastItem.toLocaleString("fa-IR")}
        </span>{" "}
        از{" "}
        <span className="font-bold text-foreground">
          {totalCount.toLocaleString("fa-IR")}
        </span>{" "}
        سازمان
      </p>

      <div className="flex items-center gap-1 self-end sm:self-auto">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || loading}
          aria-label="صفحه قبل"
          className="grid size-8 place-items-center rounded-lg border border-border text-muted transition hover:bg-background disabled:opacity-30"
        >
          <ChevronRight size={16} />
        </button>

        <span className="min-w-24 text-center text-xs text-foreground">
          صفحه {page.toLocaleString("fa-IR")} از{" "}
          {totalPages.toLocaleString("fa-IR")}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || loading}
          aria-label="صفحه بعد"
          className="grid size-8 place-items-center rounded-lg border border-border text-muted transition hover:bg-background disabled:opacity-30"
        >
          <ChevronLeft size={16} />
        </button>
      </div>
    </div>
  );
}
