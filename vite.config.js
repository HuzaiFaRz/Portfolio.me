import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import glsl from "vite-plugin-glsl";

export default defineConfig({
  // ... your existing config (plugins, etc.)
  plugins: [glsl(), tailwindcss()],
  assetsInclude: ["**/*.glb"],
});

