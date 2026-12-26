"use client";

// docs/design.md 6-4 Sheet: 아래에서 올라오는 창. @base-ui Dialog로 만든다.
// 바깥을 누르거나 ✕, Esc로 닫힌다. 열려 있는 동안 뒤 화면은 눌리지 않는다.

import { Dialog } from "@base-ui/react/dialog";
import type { ReactNode } from "react";
import { useBackToClose } from "@/app/_lib/platform";

export default function Sheet({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  useBackToClose(open, onClose);
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-foreground/40 transition-opacity duration-200 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[92dvh] w-full max-w-md flex-col gap-6 overflow-y-auto rounded-t-sheet bg-card px-6 pt-2 pb-[calc(2rem+var(--safe-bottom,0px))] text-card-foreground outline-none transition-transform duration-300 ease-out data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full motion-reduce:transition-none">
          <div className="mx-auto h-1 w-10 shrink-0 rounded-full bg-border" aria-hidden />
          <div className="flex items-center justify-between gap-4">
            <Dialog.Title className="text-title font-bold">{title}</Dialog.Title>
            <Dialog.Close
              className="-mr-3 flex size-11 items-center justify-center rounded-card text-title outline-none focus-visible:outline-2 focus-visible:outline-foreground active:bg-muted"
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
