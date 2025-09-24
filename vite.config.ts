import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  define: {
    // 環境変数の型定義を追加
    "process.env": {},
  },
  build: {
    // 本番ビルド時の設定
    rollupOptions: {
      output: {
        manualChunks: {
          firebase: ["firebase/app", "firebase/auth"],
        },
      },
    },
  },
});
