"use client";

// 파란 패널 목록 (Figma Round Row). docs/design.md "패널 목록" 규칙을 따른다.
// 시안 A·B가 같이 쓴다. 토큰: bg-panel, text-panel-foreground, text-panel-muted, border-panel-line

import type { ReactNode } from "react";

export function Panel({
  left,
  right,
  children,
}: {
  left: ReactNode;
  right: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-md bg-panel px-4 pt-3 pb-1 text-panel-foreground">
      <div className="flex items-center justify-between pb-3 text-xs text-panel-muted">
        <span>{left}</span>
        <span>{right}</span>
      </div>
      <ul>{children}</ul>
    </section>
  );
}

/** 번호 칸 너비. 펼친 줄 설명도 이만큼 들여 쓴다 */
const INDEX_W = "w-14";

export function PanelRow({
  index,
  title,
  amount,
  open,
  onToggle,
  children,
}: {
  index: number;
  title: ReactNode;
  amount: ReactNode;
  open: boolean;
  onToggle: () => void;
  children?: ReactNode;
}) {
  return (
    <li className="border-t border-panel-line">
      <button
        type="button"
        aria-expanded={open}
        onClick={onToggle}
        className="flex w-full items-baseline gap-0 py-3 text-left"
      >
        <span className={`${INDEX_W} shrink-0 font-mono text-3xl tabular-nums`}>
          {String(index).padStart(2, "0")}.
        </span>
        <span className="min-w-0 flex-1 truncate text-xl font-bold">{title}</span>
        <span className="pl-2 font-mono text-xl font-bold tabular-nums">{amount}</span>
      </button>
      {open && children && (
        <div className="flex pb-4">
          <span className={`${INDEX_W} shrink-0`} aria-hidden />
          <div className="flex min-w-0 flex-1 flex-col gap-2 text-sm text-panel-muted">{children}</div>
        </div>
      )}
    </li>
  );
}

export function PanelFoot({ children }: { children: ReactNode }) {
  return <li className="border-t border-panel-line py-3 text-sm text-panel-muted">{children}</li>;
}
