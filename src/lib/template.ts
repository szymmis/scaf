import fs from "fs";
import path from "path";
import toml from "smol-toml";
import { TEMPLATE_DIR } from "./scaffolder";
import { Logger } from "./logger";
import { z } from "zod";

const TemplateConfigSchema = z.object({
  run: z.string(),
  test: z.string(),
  "ignored-paths": z.array(z.string()).optional(),
});

export class Template {
  lang: string;
  runCommand: string;
  testCommand: string;
  private ignoredPaths?: string[];

  private constructor(
    lang: string,
    runCommand: string,
    testCommand: string,
    ignoredPaths?: string[]
  ) {
    this.lang = lang;
    this.runCommand = runCommand;
    this.testCommand = testCommand;
    this.ignoredPaths = ignoredPaths;
  }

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
