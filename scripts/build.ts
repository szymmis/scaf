import fs from "fs/promises";
import { Template } from "../src/lib/template";

await fs.rm("dist", { recursive: true, force: true });

const output = await Bun.build({
  entrypoints: ["src/bin/index.ts"],
  outdir: "dist",
  target: "node",
});

if (!output.success) {
  console.error(output.logs);
  process.exit(1);
}

const text = await fs.readFile("dist/index.js", "utf-8");

await fs.writeFile(
  "dist/index.js",
  `#!/usr/bin/env node\n\n${text}`.replace(
    /var TEMPLATE_DIR = .*/,
    "const TEMPLATE_DIR = path.join(import.meta.dirname, 'templates')"
  ),
  "utf-8"
);

for (const lang of await fs.readdir("templates")) {
  const template = Template.fromLangString(lang);

  await fs.cp(`templates/${lang}`, `dist/templates/${lang}`, {
    recursive: true,
    filter: (source) => template.isFileNotInIgnoredPaths(source),
  });
}
