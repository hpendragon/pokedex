import type { State } from "./state.js";

export async function commandPokedex(state: State): Promise<void> {
  const caughtPokemon = Object.keys(state.pokedex);

  if (caughtPokemon.length === 0) {
    console.log("You haven't caught any Pokemon yet!");
    return;
  }

  console.log("Your Pokedex:");
  for (const pokemonName of caughtPokemon) {
    console.log(` - ${pokemonName}`);
  }
}
