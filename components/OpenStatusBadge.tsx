"use client";

import { useEffect, useState } from "react";
import { Circle } from "lucide-react";
import { getOpenStatus } from "@/lib/hours";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function OpenStatusBadge({ className }: { className?: string }) {
  const { dict } = useI18n();
  const [status, setStatus] = useState<ReturnType<typeof getOpenStatus> | null>(null);

  useEffect(() => {
    const update = () => setStatus(getOpenStatus());
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  if (!status) return null;

  const label = status.isOpen ? dict.openStatus.openNow : dict.openStatus.closedNow;
  const changeLabel = status.changesAt
    ? (status.isOpen ? dict.openStatus.closesAt : dict.openStatus.opensAt).replace(
        "{time}",
        status.changesAt,
      )
    : null;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold",
        status.isOpen
          ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
          : "bg-ink/10 text-ink/70 dark:bg-ivory-100/10 dark:text-ivory-100/70",
        className,
      )}
    >
      <Circle
        className={cn("h-2 w-2", status.isOpen ? "fill-emerald-500 text-emerald-500" : "fill-ink/40 text-ink/40")}
      />
      {label}
      {changeLabel && <span className="font-normal opacity-80">· {changeLabel}</span>}
    </span>
  );
}
