import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "@/lib/utils"

// docs/design.md 6-3 Input
// 기본: 회색 바탕, 테두리 없음 / 초점: 검정 1px / 비활성: 회색 글자 / 오류(aria-invalid): 검정 2px
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-input border-0 bg-background px-4 text-body text-foreground outline-none transition-shadow placeholder:text-muted-foreground focus-visible:shadow-[inset_0_0_0_1px_var(--foreground)] disabled:cursor-not-allowed disabled:text-muted-foreground aria-invalid:shadow-[inset_0_0_0_2px_var(--foreground)]",
        className
      )}
      {...props}
    />
  )
}

export { Input }
