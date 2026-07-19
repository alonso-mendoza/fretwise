import { defineConfig } from "vite";

export default defineConfig({
  base: "/fretwise/",
  build: {
    rollupOptions: {
      input: ["index.html", "404.html"],
    },
  },
  test: {
    environment: "node",
    include: ["tests/**/*.test.js"],
  },
});
