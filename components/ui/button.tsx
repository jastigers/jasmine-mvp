import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// docs/design.md 6-1 Button. 상태는 "상태 한눈에 보기" 표를 따른다.
// - 눌림: 살짝 작아짐(98%) + 바탕이 바뀜
// - 비활성: 회색 바탕 + 회색 글자(대비 4.7), 투명하게 만들지 않는다
// - 키보드 초점: 검정 2px 바깥 테두리
const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-card font-medium whitespace-nowrap transition-[background-color,transform] duration-100 outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground active:scale-[0.98] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:bg-muted disabled:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // 화면당 1개: 정산 추가, 정산하기, 계좌 복사, 저장
        default: "bg-primary text-primary-foreground active:bg-primary-pressed",
        // 두 번째 행동, 카드 안 작은 행동
        secondary: "bg-muted text-foreground active:bg-border",
        // 되돌리기 어려운 행동을 덜 눈에 띄게 (이 정산 지우기)
        text: "bg-transparent text-muted-foreground underline underline-offset-4 active:text-foreground disabled:bg-transparent",
      },
      size: {
        default: "h-12 px-6 text-body",
        small: "h-10 px-4 text-label",
        text: "h-11 px-2 text-label",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size: size ?? (variant === "text" ? "text" : "default"), className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
