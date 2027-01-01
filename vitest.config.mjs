import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    globalSetup: "./tests/global-setup.js",
    include: ["tests/**/*.test.js"],
    // Falha o teste que termina sem executar nenhum expect.
    expect: { requireAssertions: true },
  },
});
