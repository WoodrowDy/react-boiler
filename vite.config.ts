/// <reference types="vitest/config" />
import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    // src/routes/ 의 파일을 읽어 src/routeTree.gen.ts 를 만든다. react() 보다 앞에 둔다.
    tanstackRouter({
      target: "react",
      autoCodeSplitting: true, // 페이지마다 JS 를 나눠서, 들어갈 때 받는다
      quoteStyle: "double", // 생성 파일도 Prettier 설정과 같은 모양으로
      semicolons: true,
    }),
    react(),
    tailwindcss(),
  ],
  resolve: {
    // 경로 별칭: @/ = src/ (tsconfig.json, tsconfig.app.json 의 paths 와 같이 고친다)
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  // env 파일은 nest-boiler 와 같이 envs/ 에 모은다. --mode <이름> 이 envs/.env.<이름> 을 읽는다.
  // 로컬 모드 이름이 local 이 아니라 localhost 인 이유는 docs/decisions.md 4번.
  envDir: "envs",
  server: {
    port: 3000,
  },
  test: {
    environment: "jsdom",
  },
});
