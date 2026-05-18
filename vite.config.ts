import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  base: "/slot-machine",
  server: {
    port: 8080,
    open: true,
  },
});
