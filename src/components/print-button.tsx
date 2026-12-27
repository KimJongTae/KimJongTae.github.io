"use client";

import { PrinterIcon } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm text-body transition-colors hover:bg-muted hover:text-foreground print:hidden"
    >
      <PrinterIcon className="size-4" aria-hidden="true" />
      인쇄 · PDF 저장
    </button>
  );
}
