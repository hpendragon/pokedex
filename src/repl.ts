import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(word => word.length > 0);
}

export function startREPL(state: State): void {
  state.rl.prompt();

  state.rl.on("line", async (input: string) => {
    const words = cleanInput(input);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words.at(0)!;
    const command = state.commands[commandName];

    if (command) {
      try {
        const extraArgs = words.slice(1);
        await command.callback(state, ...extraArgs);
      } catch (error) {
        console.error(`Error executing command: ${error}`);
      }
    } else {
      console.log("Unknown command");
    }

    state.rl.prompt();
  });
}
