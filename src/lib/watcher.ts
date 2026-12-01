import chokidar from "chokidar";
import { Logger } from "./logger";
import { Colors } from "./colors";

export class Watcher {
  public static watch(paths: string[], cwd: string, fn: () => void) {
    Logger.log(
      Colors.green("[scaf] watching ") +
        Colors.yellow(paths.join(", ")) +
        Colors.green(" for changes")
    );
    fn();
    Logger.log(Colors.green("[scaf] waiting for changes..."));

    chokidar.watch(paths, { cwd }).on("change", () => {
      Logger.log(Colors.green("[scaf] changes detected, restarting..."));
      fn();
      Logger.log(Colors.green("[scaf] waiting for changes..."));
    });
  }
}
