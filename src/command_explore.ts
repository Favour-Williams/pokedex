import type { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a location area name.");
    return;
  }

  const locationName = args[0];

  try {
    console.log(`Exploring ${locationName}...`);
    const locationArea = await state.pokeAPI.fetchLocationArea(locationName);
    
    console.log("Found Pokemon:");
    for (const encounter of locationArea.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (error) {
    console.log("Error: Could not retrieve location area data.");
  }
}
