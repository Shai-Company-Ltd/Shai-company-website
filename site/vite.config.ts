import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import { legalPagesPlugin } from "./legal-plugin";

const here = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(here, "..");

export default defineConfig({
  plugins: [legalPagesPlugin(repoRoot)],
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    fs: { allow: [repoRoot, here] },
  },
  preview: {
    host: "127.0.0.1",
    port: 4173,
  },
});
