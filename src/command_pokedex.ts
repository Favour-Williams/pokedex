import type { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
  const keys = Object.keys(state.pokedex);

  if (keys.length === 0) {
    console.log("Your Pokedex is empty. Catch some Pokémon first!");
    return;
  }

  console.log("Your Pokedex:");
  for (const name of keys) {
    console.log(` - ${name}`);
  }
}
