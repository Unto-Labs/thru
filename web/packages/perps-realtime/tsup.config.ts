import { defineConfig } from "tsup";

export default defineConfig({
  entry: { index: "src/index.ts", "client/index": "src/client/index.ts" },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  outDir: "dist",
  target: "es2022",
  outExtension({ format }) {
    return { js: format === "esm" ? ".mjs" : ".cjs" };
  },
});
