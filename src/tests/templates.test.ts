import toml from "smol-toml";
import os from "os";
import path from "path";
import fs from "fs/promises";
import { afterAll, describe, it, expect, vi } from "vite-plus/test";
import init from "../bin/commands/init";
import advance from "../bin/commands/advance";
import { Cache } from "../lib/cache";
import { Parsers } from "../bin/parsers";
import { Template } from "../lib/template";

describe.each(await fs.readdir(path.join(import.meta.dirname, "../../templates")))(
  "Test '%s' template",
  (lang: string) => {
    let cwd: string;

    afterAll(async () => {
      vi.restoreAllMocks();
      await fs.rm(cwd, { recursive: true, force: true });
    });

    it("can init template", async () => {
      cwd = await fs.mkdtemp(os.tmpdir() + path.sep);
      vi.spyOn(console, "log").mockImplementation(() => {});
      vi.spyOn(process, "cwd").mockReturnValue(cwd);

      await fs.cp(
        path.join(import.meta.dirname, "env/.cache"),
        path.join(cwd, ".cache"),
        { recursive: true }
      );

      await init({ day: 1, year: 2021 }, { lang, open: false });
    });

    it("copies all files", async () => {
      const expectedFiles = [
        ".gitignore",
        "input.txt",
        ...(await fs.readdir(`templates/${lang}`)).filter(
          (f) =>
            f !== "_gitignore" &&
            f !== ".template" &&
            Template.fromLangString(lang).isFileNotInIgnoredPaths(f)
        ),
      ];

      const output = await fs.readdir(path.join(cwd, "2021/01"));
      expect(output.sort()).toEqual(expectedFiles.sort());
    });

    it("creates .scafconfig", async () => {
      const output = await fs.readFile(path.join(cwd, ".scafconfig"), "utf-8");

      expect(toml.parse(output)).toEqual({
        2021: { dirname: "2021", tasks: { "01": { lang, dirname: "01" } } },
      });
    });

    it("can advance to part two", async () => {
      vi.spyOn(Cache, "loadTask")
        .mockImplementation(async () =>
          fs.readFile(path.join(cwd, ".cache/2021_01.html"), "utf-8")
        );

      await advance(Parsers.parseTask({ day: 1, year: 2021 }), { open: false });
    });

    it("removes all comments", async () => {
      const files = await fs.readdir(path.join(cwd, "2021/01"), {
        recursive: true,
      });

      for (const file of files) {
        if (path.extname(file)) {
          expect(
            await fs.readFile(path.join(cwd, "2021/01", file), "utf-8")
          ).not.toContain("**scaf**");
        }
      }
    });
  }
);
