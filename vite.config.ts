/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // env 파일은 nest-boiler 와 같이 envs/ 에 모은다. --mode <이름> 이 envs/.env.<이름> 을 읽는다.
  // 로컬 모드 이름이 local 이 아니라 localhost 인 이유는 README.md "환경" 참고.
  envDir: "envs",
  server: {
    port: 3000,
  },
  test: {
    environment: "jsdom",
  },
});
