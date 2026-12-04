import chokidar from "chokidar";
import { green, yellow } from "colorette";

import { Logger } from "./logger";

export class Watcher {
  public static watch(paths: string[], cwd: string, fn: () => void) {
    Logger.log(
      green("[scaf] watching ") +
        yellow(paths.join(", ")) +
        green(" for changes")
    );
    fn();
    Logger.log(green("[scaf] waiting for changes..."));

    chokidar.watch(paths, { cwd }).on("change", () => {
      Logger.log(green("[scaf] changes detected, restarting..."));
      fn();
      Logger.log(green("[scaf] waiting for changes..."));
    });
  }
}
