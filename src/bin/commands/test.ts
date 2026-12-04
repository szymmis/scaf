import { spawnSync } from "child_process";

import { ConfigParser } from "../../lib/config";
import { MissingTaskError } from "../../lib/errors";
import { Scaffolder } from "../../lib/scaffolder";
import { Task } from "../../lib/task";
import { Watcher } from "../../lib/watcher";

export default async function test(
  t: { day: number; year: number },
  { watch }: { watch: boolean }
) {
  const config = ConfigParser.parse();
  const task =
    config.getTaskByPath(process.cwd()) ?? config.getTask(t.day, t.year);

  if (!task) throw new MissingTaskError(t.day, t.year);

  await Scaffolder.createTaskInput(task);

  if (watch) {
    Watcher.watch(task.template.testWatchPaths, task.getPath(), () =>
      testTask(task)
    );
  } else {
    testTask(task);
  }
}

function testTask(task: Task) {
  spawnSync(task.template.testCommand, {
    stdio: "inherit",
    shell: true,
    cwd: task.getPath(),
  });
}
