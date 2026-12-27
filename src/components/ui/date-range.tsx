import { formatPeriod } from "@/lib/date";
import type { Period } from "@/lib/types";

export function DateRange({ start, end }: Period) {
  return (
    <span className="shrink-0 whitespace-nowrap text-[13px] tabular-nums text-muted-foreground print:text-[9.5px]">
      {formatPeriod({ start, end })}
    </span>
  );
}
