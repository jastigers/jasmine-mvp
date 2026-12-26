import { defineConfig } from "@apps-in-toss/web-framework/config";

export default defineConfig({
  // 콘솔에 등록한 appName과 똑같아야 한다. 한 번 정하면 바꿀 수 없다.
  // 바꾸면 같이 바꿀 곳: src/platform.ts, ../app/api/toss/_cors.ts
  appName: "n-jungsan",
  permissions: [{ name: "clipboard", access: "write" }], // 대화방 글 복사
  webBundleDir: "dist",
});
