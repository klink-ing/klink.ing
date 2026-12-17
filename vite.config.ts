import { defineConfig } from "vite-plus";

export default defineConfig({
  // .astro files are formatted by prettier-plugin-astro (see the check script).
  fmt: { ignorePatterns: ["**/*.astro"] },
  staged: {
    "*": "vp check --fix",
  },
});
