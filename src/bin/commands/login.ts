import { createInterface } from "readline";

import { green, red } from "colorette";

import { TokenManager } from "../../lib/token";

export default async function login() {
  const token = await TokenManager.getToken();

  if (token) {
    console.log(green("You are already logged in."));
  }

  const rl = createInterface({ input: process.stdin, output: process.stdout });
  rl.question("Please enter your session token:\n", async (token) => {
    if (!token.trim()) {
      console.log(red("Token cannot be an empty string."));
      process.exit(1);
    }

    await TokenManager.saveToken(token.trim());
    console.log(
      green(token ? "Token updated successfully." : "Token saved successfully.")
    );

    rl.close();
  });
}
