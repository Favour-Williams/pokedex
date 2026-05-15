import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private readonly cache: Cache;

  constructor() {
    this.cache = new Cache();
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ?? `${PokeAPI.baseURL}/location-area`;
    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) return cached;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch locations: ${response.statusText}`);
    const locations = (await response.json()) as ShallowLocations;
    this.cache.add(url, locations);
    return locations;
  }

  async fetchLocationArea(locationName: string): Promise<LocationArea> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<LocationArea>(url);
    if (cached) return cached;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch location area: ${response.statusText}`);
    const locationArea = (await response.json()) as LocationArea;
    this.cache.add(url, locationArea);
    return locationArea;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.cache.get<Pokemon>(url);
    if (cached) return cached;

    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch pokemon: ${response.statusText}`);
    const pokemon = (await response.json()) as Pokemon;
    this.cache.add(url, pokemon);
    return pokemon;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location/${locationName}`;
    const cached = this.cache.get<Location>(url);
    if (cached) {
      return cached;
    }
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch location: ${response.statusText}`);
    }
    const location = (await response.json()) as Location;
    this.cache.add(url, location);
    return location;
  }


}
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: Array<{ name: string; url: string }>;
};

export type LocationArea = {
  id: number;
  name: string;
  game_index: number;
  pokemon_encounters: Array<{ pokemon: { name: string; url: string } }>;
};

export type Pokemon = {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  weight: number;
  sprites: {
    front_default: string | null;
  };
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
  types: Array<{
    slot: number;
    type: {
      name: string;
    };
  }>;
};


export type Location = {
  id: number;
  name: string;
  game_index: number;
  location: {
    name: string;
    url: string;
  };
};