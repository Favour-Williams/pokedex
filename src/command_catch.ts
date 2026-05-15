import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name.");
    return;
  }

  const pokemonName = args[0].toLowerCase();
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.pokeAPI.fetchPokemon(pokemonName);
    
    // Higher base experience yields lower threshold target ratios
    const catchThreshold = 1 - (pokemon.base_experience / 400);
    const finalThreshold = Math.max(0.05, Math.min(0.95, catchThreshold));
    const roll = Math.random();

    if (roll < finalThreshold) {
      console.log(`${pokemon.name} was caught!`);
      state.pokedex[pokemon.name] = pokemon;
    } else {
      console.log(`${pokemon.name} escaped!`);
    }
  } catch (error) {
    console.log(`Error: Could not find or reach Pokemon '${pokemonName}'.`);
  }
}
