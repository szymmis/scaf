import { gray, green, red } from "colorette";

export class Logger {
  static info(msg: string) {
    console.log(`${gray("info: " + msg)}`);
  }

  static log(msg: string) {
    console.log(`${msg}`);
  }

  static success(msg: string) {
    console.log(`${green(msg)}`);
  }

  static panic(msg: string, hint?: string): never {
    console.log(
      `${red("err: " + msg)}\n${hint ? `${gray("Hint:")} ${hint}` : ""}`
    );
    process.exit(1);
  }
}
