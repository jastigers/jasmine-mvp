"use client";

// docs/design.md 6. 컴포넌트 중 작은 것들
// Chip · Field · ReceiptSection · LineItem · EmptyState · Notice

import type { ReactNode } from "react";
import { num } from "../_lib/format";

/** 6-2 Chip (사람): 온 사람 = 검정 + ✓, 안 온 사람 = 테두리 + "+". 기호로도 구별한다. */
export function Chip({
  on,
  children,
  onClick,
  label,
  disabled,
  mark = true,
}: {
  on: boolean;
  children: ReactNode;
  onClick?: () => void;
  label?: string; // 화면 읽기 프로그램용 설명
  disabled?: boolean;
  mark?: boolean; // ✓ / + 기호를 붙일지
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={on}
      disabled={disabled}
      className={`inline-flex h-11 items-center gap-1 rounded-full px-4 text-label font-medium outline-none transition-transform duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:scale-[0.98] disabled:active:scale-100 motion-reduce:active:scale-100 ${
        on
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground shadow-[inset_0_0_0_1px_var(--border)]"
      }`}
    >
      {mark && <span aria-hidden>{on ? "✓" : "+"}</span>}
      {children}
    </button>
  );
}

/** 6-3 Input 위 이름표 + 칸 + (있으면) 오류 문장 */
export function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-caption text-muted-foreground">{label}</span>
      {children}
      {error && <span className="text-label text-foreground">{error}</span>}
    </label>
  );
}

/** 6-8 ReceiptSection: 묶음 제목 + 굵은 선 + 줄들 */
export function ReceiptSection({
  title,
  aside,
  children,
}: {
  title: string;
  aside?: ReactNode; // 제목 오른쪽 작은 글자
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col">
      <div className="flex items-baseline justify-between border-b-2 border-foreground pb-2">
        <h2 className="text-label font-bold">{title}</h2>
        {aside && <span className="text-label text-muted-foreground">{aside}</span>}
      </div>
      {children}
    </section>
  );
}

/** 6-9 LineItem: 왼쪽 항목 / 오른쪽 금액. 금액은 항상 오른쪽 끝에 맞춘다. */
export function LineItem({
  label,
  note,
  amount,
  sign,
}: {
  label: ReactNode;
  note?: ReactNode; // 아래 근거 한 줄
  amount: number;
  sign?: "-" | "+";
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2">
      <div className="flex min-w-0 flex-col">
        <span className="text-body">{label}</span>
        {note && <span className="text-label text-muted-foreground">{note}</span>}
      </div>
      <span className="shrink-0 font-num text-body">
        {sign}
        {num(amount)}
      </span>
    </div>
  );
}

/** LineItem total: 위에 선, 큰 금액 */
export function TotalLine({ label, amount }: { label: string; amount: number }) {
  return (
    <div className="mt-2 flex items-end justify-between gap-4 border-t border-border pt-4">
      <span className="text-label text-muted-foreground">{label}</span>
      <span className="text-display font-bold">
        <span className="font-num font-semibold">{num(amount)}</span>원
      </span>
    </div>
  );
}

/** 6-11 EmptyState: 점선 테두리 + 흐린 글자 + (있으면) 버튼 하나 */
export function EmptyState({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-card border border-dashed border-muted-foreground/40 p-6 text-center">
      <p className="text-label text-muted-foreground">{children}</p>
      {action}
    </div>
  );
}

/** 6-10 Notice: 화면 아래 검정 띠, 2초 뒤 사라진다. id가 바뀌면 다시 뜬다 (같은 문장도). */
export function Notice({ message, id }: { message: string; id: number }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-24 z-50 mx-auto flex w-full max-w-md justify-center px-4"
    >
      {message && (
        <p key={id} className="notice rounded-card bg-primary px-4 py-3 text-label text-primary-foreground">
          {message}
        </p>
      )}
    </div>
  );
}
