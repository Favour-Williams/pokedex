import type { State } from "./state.js";
// Parses input into lowercase words and strips whitespaces
export function cleanInput(text: string): string[] {
  return text.trim().toLowerCase().split(/\s+/).filter(word => word.length > 0);
}

export function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", (line: string) => {
    const words = cleanInput(line);

    if (words.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = words[0];

    if (commandName in state.commands) {
      try {
        state.commands[commandName].callback(state);
      } catch (error) {
        console.error(`Error executing command: ${error}`);
      }
    } else {
      console.log("Unknown command");
    }

    state.rl.prompt();
  });
}