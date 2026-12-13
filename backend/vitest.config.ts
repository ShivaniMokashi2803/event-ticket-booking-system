
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/**/*.test.ts"],
    setupFiles: ["./tests/setup.ts"],
    clearMocks: true,
    testTimeout: 15000,
    hookTimeout: 20000,
    fileParallelism: false,
  },
});
