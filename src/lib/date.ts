import type { Period } from "@/lib/types";

export const formatPeriod = ({ start, end }: Period) =>
  `${start} – ${end ?? "현재"}`;
