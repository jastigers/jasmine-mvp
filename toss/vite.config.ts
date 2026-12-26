import aitDevtools from "@apps-in-toss/devtools/unplugin";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path from "node:path";
import { defineConfig } from "vite";

const here = (p: string) => path.resolve(import.meta.dirname, p);

// 화면은 웹(../app)과 같은 파일을 쓰고, 아래 세 가지만 토스용으로 바꿔 끼운다.
export default defineConfig({
  plugins: [aitDevtools.vite(), react(), tailwindcss()],
  resolve: {
    alias: [
      { find: "@/app/_lib/platform", replacement: here("src/platform.ts") },
      { find: "next/link", replacement: here("src/Link.tsx") },
      { find: "next/navigation", replacement: here("src/navigation.ts") },
      { find: /^@\//, replacement: here("..") + "/" },
    ],
    dedupe: ["react", "react-dom"],
  },
  server: { fs: { allow: [here("..")] } },
});
