"use client";

// 끝전 기준 고르기 (Figma Chip). 고른 것은 검정(selected), 안 고른 것은 outline.

import { Button } from "@/components/ui/button";
import type { Rounding } from "@/app/_lib/settle";

const OPTIONS: { value: Rounding; label: string }[] = [
  { value: "up", label: "100원 올림" },
  { value: "down", label: "100원 내림" },
];

export const roundingLabel = (r: Rounding) => (r === "up" ? "100원 단위 올림" : "100원 단위 내림");

export function RoundingPick({
  value,
  onChange,
}: {
  value: Rounding;
  onChange: (v: Rounding) => void;
}) {
  return (
    <section className="flex flex-col gap-2">
      <p className="text-sm text-muted-foreground">끝전 기준</p>
      <div className="flex gap-2">
        {OPTIONS.map((o) => (
          <Button
            key={o.value}
            size="lg"
            className="px-4"
            variant={o.value === value ? "selected" : "outline"}
            aria-pressed={o.value === value}
            onClick={() => onChange(o.value)}
          >
            {o.label}
          </Button>
        ))}
      </div>
    </section>
  );
}
