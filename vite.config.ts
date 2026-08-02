// @lovable.dev/vite-tanstack-config already includes tanstackStart, viteReact,
// tailwindcss, tsConfigPaths, nitro (build-only), componentTagger (dev-only),
// VITE_* env injection, @ path alias, React/TanStack dedupe, error loggers,
// and sandbox detection. Do NOT add those plugins manually.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    server: { entry: "server" },
  },
  // Target Vercel outside the Lovable sandbox. Inside the sandbox the config
  // package forces the Cloudflare preset, so local previews keep working.
  // Nitro's `vercel` preset writes to `.vercel/output/`, which Vercel auto-detects.
  nitro: {
    preset: "vercel",
  },
});
