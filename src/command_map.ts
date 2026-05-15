import type { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  try {
    const urlToFetch = state.nextLocationsURL ?? undefined;
    const data = await state.pokeAPI.fetchLocations(urlToFetch);

    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

    for (const loc of data.results) {
      console.log(loc.name);
    }
  } catch (error) {
    console.log("Network error: Could not reach PokeAPI.");
  }
}
