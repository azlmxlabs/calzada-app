import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

/**
 * Configuration of the unit tests.
 *
 * The component behaviour is checked in a DOM that behaves like the browser, and the
 * coverage is measured on the landing module only, because that is the module that
 * carries the rules of this feature.
 */
export default defineConfig({
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url))
    }
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/unit/setup.ts"],
    include: ["tests/unit/**/*.test.ts", "tests/unit/**/*.test.tsx"],
    coverage: {
      provider: "v8",
      reporter: ["text", "lcov"],
      include: ["src/features/landing/**"]
    }
  }
});
