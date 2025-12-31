import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]): Promise<void> {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name");
    return;
  }

  const pokemonName = args.at(0)!;
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  // Check if already caught
  if (state.pokedex[pokemonName]) {
    console.log(`You already have ${pokemonName} in your Pokedex!`);
    return;
  }

  // Fetch Pokemon data
  const pokemon = await state.pokeapi.fetchPokemon(pokemonName);

  // Calculate catch chance based on base experience
  const catchChance = Math.max(0.1, 0.5 - (pokemon.base_experience / 1000));
  const randomValue = Math.random();

  if (randomValue < catchChance) {
    state.pokedex[pokemonName] = pokemon;
    console.log(`${pokemonName} was caught!`);
    console.log("You may now inspect it with the inspect command.");
  } else {
    console.log(`${pokemonName} escaped!`);
  }
}
