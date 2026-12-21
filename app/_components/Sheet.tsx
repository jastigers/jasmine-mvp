"use client";

// 아래에서 올라오는 창 (Figma 흐름 v2의 모달). @base-ui Dialog로 만든다.
// 바깥을 누르거나 ✕, Esc로 닫힌다. 열려 있는 동안 뒤 화면은 눌리지 않는다.

import { Dialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";

export default function Sheet({
  open,
  onClose,
  label,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  label: string; // 제목 위 작은 고정폭 글자 (예: "01  NEW")
  title: string;
  children: ReactNode;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-foreground/40 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-md flex-col gap-4 overflow-y-auto rounded-t-3xl bg-card px-5 pt-3 pb-8 text-card-foreground outline-none transition-transform duration-300 ease-out data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full">
          <div className="mx-auto h-1 w-10 shrink-0 rounded-full bg-border" aria-hidden />
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="font-mono text-xs text-muted-foreground">{label}</span>
              <Dialog.Title className="text-xl font-bold">{title}</Dialog.Title>
            </div>
            <Dialog.Close
              className="-mr-2 rounded-lg px-2 py-1 text-xl leading-none text-foreground hover:bg-muted"
              aria-label="닫기"
            >
              ✕
            </Dialog.Close>
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

/** 칩: 선택 = 검정, 안 선택 = 테두리 (docs/design.md) */
export function Chip({
  on,
  children,
  onClick,
  label,
}: {
  on: boolean;
  children: ReactNode;
  onClick?: () => void;
  label?: string; // 화면 읽기 프로그램용 설명
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={on}
      className={
        on
          ? "rounded-full bg-foreground px-3.5 py-1.5 text-sm font-medium text-background"
          : "rounded-full border border-border bg-background px-3.5 py-1.5 text-sm font-medium text-foreground"
      }
    >
      {children}
    </button>
  );
}

/** 입력칸 위 이름표 */
export function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  );
}

export const inputClass = "h-11 rounded-lg bg-background px-3.5 text-base";
export const bigButton = "h-12 w-full rounded-full text-base";
