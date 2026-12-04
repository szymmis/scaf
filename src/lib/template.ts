import fs from "fs";
import path from "path";

import toml from "smol-toml";
import { z } from "zod";

import { Logger } from "./logger";
import { TEMPLATE_DIR } from "./scaffolder";

const TemplateConfigSchema = z.object({
  run: z.string(),
  test: z.string(),
  "watch-paths": z.object({
    run: z.array(z.string()),
    test: z.array(z.string()),
  }),
  "ignored-paths": z.array(z.string()).optional(),
});

export class Template {
  private constructor(
    public lang: string,
    public runCommand: string,
    public testCommand: string,
    public runWatchPaths: string[],
    public testWatchPaths: string[],
    private ignoredPaths?: string[]
  ) {}

  static fromLangString(lang: string): Template {
    try {
      const data = fs.readFileSync(
        path.join(TEMPLATE_DIR, lang, ".template"),
        "utf8"
      );
      const config = TemplateConfigSchema.parse(toml.parse(data));
      return new Template(
        lang,
        config.run,
        config.test,
        config["watch-paths"].run,
        config["watch-paths"].test,
        config["ignored-paths"]
      );
    } catch (e) {
      if (e instanceof Error) {
        if (e.message.includes("No such file or directory")) {
          Logger.panic(
            `Template ${lang} does not have .template file`,
            "Looks like the template is broken, report it."
          );
        }
      }
      throw e;
    }
  }

  public getIgnoredPaths() {
    return this.ignoredPaths ?? [];
  }

  public isFileNotInIgnoredPaths(filename: string) {
    return !this.getIgnoredPaths().some(
      (entry) => path.basename(filename) === path.basename(entry)
    );
  }
}
