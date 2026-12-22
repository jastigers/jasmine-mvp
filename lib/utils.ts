import { createCn } from "cn/config"

// docs/design.md 3-1의 이름 붙은 글자 크기·모서리·글꼴을 알려 준다.
// 알려 주지 않으면 text-body를 "글자 색"으로 착각해서 text-primary-foreground(흰 글자)를 지워 버린다.
export const cn = createCn({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "title", "body", "label", "caption"] }],
      "font-family": [{ font: ["num"] }],
      rounded: [{ rounded: ["input", "card", "sheet"] }],
      "rounded-t": [{ "rounded-t": ["input", "card", "sheet"] }],
    },
  },
})
