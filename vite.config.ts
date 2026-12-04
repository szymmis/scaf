import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: { index: "src/bin/index.ts" },
    format: "esm",
    platform: "node",
    fixedExtension: false,
    dts: false,
  },
  fmt: {
    printWidth: 80,
    trailingComma: "es5",
    sortImports: {},
    ignorePatterns: ["templates/**", "src/tests/env/**", "dist/**"],
  },
  lint: {
    options: { typeCheck: true, typeAware: true },
    ignorePatterns: ["templates/**", "src/tests/env/**", "dist/**"],
  },
  test: { include: ["src/**/*.test.ts"] },
});
